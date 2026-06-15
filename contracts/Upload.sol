// SPDX-License-Identifier: GPL-3.0
pragma solidity >=0.7.0 <0.9.0;

contract Upload {

    // ---------------- STRUCT ----------------
    struct Access {
        address user;
        bool access;
    }

    // ---------------- STORAGE ----------------
    mapping(address => string[]) private files;
    mapping(address => mapping(address => bool)) private accessControl;
    mapping(address => Access[]) private accessList;
    mapping(address => mapping(address => bool)) private seen;

    // ---------------- EVENTS (INDUSTRY FEATURE) ----------------
    event FileAdded(address indexed user, string url);
    event AccessGranted(address indexed owner, address indexed user);
    event AccessRemoved(address indexed owner, address indexed user);

    // ---------------- UPLOAD FILE ----------------
    function add(string memory url) external {
        files[msg.sender].push(url);

        emit FileAdded(msg.sender, url);
    }

    // ---------------- GRANT ACCESS ----------------
    function allow(address user) external {
        accessControl[msg.sender][user] = true;

        if (!seen[msg.sender][user]) {
            accessList[msg.sender].push(Access(user, true));
            seen[msg.sender][user] = true;
        } else {
            // update existing entry
            for (uint i = 0; i < accessList[msg.sender].length; i++) {
                if (accessList[msg.sender][i].user == user) {
                    accessList[msg.sender][i].access = true;
                }
            }
        }

        emit AccessGranted(msg.sender, user);
    }

    // ---------------- REVOKE ACCESS ----------------
    function disallow(address user) external {
        accessControl[msg.sender][user] = false;

        for (uint i = 0; i < accessList[msg.sender].length; i++) {
            if (accessList[msg.sender][i].user == user) {
                accessList[msg.sender][i].access = false;
            }
        }

        emit AccessRemoved(msg.sender, user);
    }

    // ---------------- VIEW FILES (NO REVERT SAFE) ----------------
    function display(address user) external view returns (string[] memory) {
        if (user != msg.sender && !accessControl[user][msg.sender]) {
            return new string[](0);
        }

        return files[user];
    }

    // ---------------- ACCESS LIST ----------------
    function shareAccess() external view returns (Access[] memory) {
        return accessList[msg.sender];
    }
}