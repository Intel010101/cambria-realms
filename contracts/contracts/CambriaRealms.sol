// SPDX-License-Identifier: MIT
pragma solidity ^0.8.25;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

/// @title Cambria Realms
/// @notice First-come, first-served ownership claims for the Cambria overworld
contract CambriaRealms is Ownable {
    /// -------------------------
    /// Constants & Storage
    /// -------------------------
    uint256 public constant CASTLE_SUPPLY = 1;
    uint256 public constant FARM_SUPPLY = 4;
    uint256 public constant HOUSE_SUPPLY = 8;
    uint256 public constant TOTAL_SUPPLY = CASTLE_SUPPLY + FARM_SUPPLY + HOUSE_SUPPLY;

    enum PlotType {
        Castle,
        Farm,
        House
    }

    mapping(uint256 => address) private _owners;
    mapping(address => bool) public registered;
    uint256 private _nextAssignableId;

    /// -------------------------
    /// Events & Errors
    /// -------------------------
    event RealmRegistered(address indexed player, uint256 indexed assetId, PlotType plotType);
    event AssetClaimed(address indexed player, uint256 indexed assetId, PlotType plotType);
    event AssetReleased(uint256 indexed assetId);

    error AlreadyRegistered();
    error AssetAlreadyClaimed(uint256 assetId);
    error InvalidAsset(uint256 assetId);
    error NoAssetsRemaining();

    constructor(address initialOwner) Ownable(initialOwner) {}

    /// -------------------------
    /// Public actions
    /// -------------------------

    /// @notice Register a wallet and automatically claim the next available asset.
    function register() external returns (uint256 assignedAssetId) {
        if (registered[msg.sender]) revert AlreadyRegistered();
        assignedAssetId = _assignNextAsset(msg.sender);
        registered[msg.sender] = true;
        emit RealmRegistered(msg.sender, assignedAssetId, _plotType(assignedAssetId));
    }

    /// @notice Claim a specific asset if it is still unassigned.
    function claimSpecific(uint256 assetId) external {
        _validateAssetId(assetId);
        if (_owners[assetId] != address(0)) revert AssetAlreadyClaimed(assetId);

        _owners[assetId] = msg.sender;
        if (!registered[msg.sender]) {
            registered[msg.sender] = true;
            emit RealmRegistered(msg.sender, assetId, _plotType(assetId));
        }
        emit AssetClaimed(msg.sender, assetId, _plotType(assetId));
    }

    /// @notice Query asset owner
    function ownerOf(uint256 assetId) external view returns (address) {
        _validateAssetId(assetId);
        return _owners[assetId];
    }

    /// @notice Return ownership list for UI batching
    function snapshotOwners() external view returns (address[TOTAL_SUPPLY] memory owners) {
        for (uint256 i = 0; i < TOTAL_SUPPLY; i++) {
            owners[i] = _owners[i];
        }
    }

    /// @notice Returns the plot type for an asset id
    function plotTypeOf(uint256 assetId) external pure returns (PlotType) {
        return _plotType(assetId);
    }

    /// -------------------------
    /// Admin
    /// -------------------------

    /// @notice Owner can release an asset (e.g., for testing or moderation).
    function release(uint256 assetId) external onlyOwner {
        _validateAssetId(assetId);
        _owners[assetId] = address(0);
        emit AssetReleased(assetId);
    }

    /// @notice Update the next assignable pointer (useful if assets were released).
    function setNextAssignable(uint256 nextId) external onlyOwner {
        if (nextId > TOTAL_SUPPLY) revert InvalidAsset(nextId);
        _nextAssignableId = nextId;
    }

    /// -------------------------
    /// Internal helpers
    /// -------------------------

    function _assignNextAsset(address player) internal returns (uint256 assetId) {
        if (_nextAssignableId >= TOTAL_SUPPLY) revert NoAssetsRemaining();
        assetId = _nextAssignableId;
        _owners[assetId] = player;
        _nextAssignableId++;
        emit AssetClaimed(player, assetId, _plotType(assetId));
    }

    function _plotType(uint256 assetId) internal pure returns (PlotType) {
        if (assetId < CASTLE_SUPPLY) return PlotType.Castle;
        if (assetId < CASTLE_SUPPLY + FARM_SUPPLY) return PlotType.Farm;
        return PlotType.House;
    }

    function _validateAssetId(uint256 assetId) internal pure {
        if (assetId >= TOTAL_SUPPLY) revert InvalidAsset(assetId);
    }
}
