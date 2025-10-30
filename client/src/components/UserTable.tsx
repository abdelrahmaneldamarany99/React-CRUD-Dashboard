import React, { useState, useMemo } from "react";
import styled from "styled-components";
import { useApp } from "../context/AppContext";
import { User } from "../types/User";

interface UserTableProps {
  onEdit: (user: User) => void;
  onDelete: (id: number) => void;
}

const TableContainer = styled.div`
  margin-top: 25px;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  overflow: hidden;
  border: 1px solid #eaeaea;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  text-align: center;

  th,
  td {
    padding: 14px 12px;
    border-bottom: 1px solid #eee;
    vertical-align: middle;
  }

  th {
    background-color: #f8f9fa;
    font-weight: 600;
    color: #2c3e50;
    cursor: pointer;
    user-select: none;
    transition: background-color 0.2s ease-in-out;
  }

  th:hover {
    background-color: #ecf0f1;
  }

  tr:hover td {
    background-color: #fafafa;
  }

  tbody tr:last-child td {
    border-bottom: none;
  }
`;

const SortIndicator = styled.span`
  margin-left: 5px;
  font-size: 12px;
  opacity: 0.7;
`;

const ActionButton = styled.button<{ variant?: "edit" | "delete" }>`
  padding: 6px 12px;
  border: none;
  border-radius: 6px;
  color: #fff;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  margin: 0 4px;

  background-color: ${({ variant }) =>
    variant === "delete" ? "#e74c3c" : "#3498db"};

  &:hover {
    background-color: ${({ variant }) =>
      variant === "delete" ? "#c0392b" : "#2980b9"};
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }
`;

const EmptyMessage = styled.p`
  text-align: center;
  color: #7f8c8d;
  padding: 25px 0;
  background: #fff;
  border-radius: 8px;
`;

const UserTable: React.FC<UserTableProps> = ({ onEdit, onDelete }) => {
  const { users, currentUserPrivilege, filters } = useApp();

  const [sortField, setSortField] = useState<"name" | "createdAt">("name");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  // Filtering logic
  const filteredUsers = users.filter((u) => {
    const nameMatch = u.name.toLowerCase().includes(filters.name.toLowerCase());
    const emailMatch = u.email.toLowerCase().includes(filters.email.toLowerCase());
    const statusMatch = filters.status ? u.status === filters.status : true;
    const privilegeMatch = filters.privilege ? u.privilege === filters.privilege : true;

    const createdAt = new Date(u.createdAt).getTime();
    const fromMatch = filters.from ? createdAt >= new Date(filters.from).getTime() : true;
    const toMatch = filters.to ? createdAt <= new Date(filters.to).getTime() : true;

    return nameMatch && emailMatch && statusMatch && privilegeMatch && fromMatch && toMatch;
  });

  // Sorting logic
  const sortedUsers = useMemo(() => {
    const sorted = [...filteredUsers].sort((a, b) => {
      let compare = 0;
      if (sortField === "name") {
        compare = a.name.localeCompare(b.name);
      } else if (sortField === "createdAt") {
        compare = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }
      return sortOrder === "asc" ? compare : -compare;
    });
    return sorted;
  }, [filteredUsers, sortField, sortOrder]);

  const handleSort = (field: "name" | "createdAt") => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  if (sortedUsers.length === 0) return <EmptyMessage>No users found.</EmptyMessage>;

  return (
    <TableContainer>
      <Table>
        <thead>
          <tr>
            <th onClick={() => handleSort("name")}>
              Name
              {sortField === "name" ? (
                <SortIndicator>{sortOrder === "asc" ? "▲" : "▼"}</SortIndicator>
              ) : (
                <SortIndicator>▲▼</SortIndicator>
              )}
            </th>
            <th>Email</th>
            <th>Status</th>
            <th>Privilege</th>
            <th onClick={() => handleSort("createdAt")}>
              Created Date
              {sortField === "createdAt" ? (
                <SortIndicator>{sortOrder === "asc" ? "▲" : "▼"}</SortIndicator>
              ) : (
                <SortIndicator>▲▼</SortIndicator>
              )}
            </th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {sortedUsers.map((user: User) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.status}</td>
              <td>{user.privilege}</td>
              <td>{new Date(user.createdAt).toLocaleDateString()}</td>
              <td>
                {(currentUserPrivilege === "admin" ||
                  currentUserPrivilege === "editor") && (
                  <ActionButton variant="edit" onClick={() => onEdit(user)}>
                    Edit
                  </ActionButton>
                )}
                {currentUserPrivilege === "admin" && (
                  <ActionButton variant="delete" onClick={() => onDelete(user.id)}>
                    Delete
                  </ActionButton>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </TableContainer>
  );
};

export default UserTable;
