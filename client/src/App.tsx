import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { AppProvider, useApp } from "./context/AppContext";
import FilterForm from "./components/FilterForm";
import UserTable from "./components/UserTable";
import UserModal from "./components/UserModal";
import { User } from "./types/User";
import { getUsers, addUser, updateUser, deleteUser } from "./api/users";

const Title = styled.h1`
  font-size: 32px;
  font-weight: 700;
  text-align: center;
  color: #2c3e50;
  margin-bottom: 25px;
  position: relative;
  letter-spacing: 1px;

  &::after {
    content: "";
    display: block;
    width: 60px;
    height: 4px;
    background: #3498db;
    margin: 10px auto 0;
    border-radius: 2px;
  }
`; 
const AddButton = styled.button`
  background-color: #2ecc71;
  color: white;
  font-size: 16px;
  font-weight: 600;
  padding: 10px 18px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  margin-bottom: 15px;
  transition: all 0.2s ease-in-out;
  box-shadow: 0 3px 6px rgba(0, 0, 0, 0.15);

  &:hover {
    background-color: #27ae60;
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
  }
`;

const Container = styled.div`
  max-width: 1000px;
  margin: auto;
  padding: 20px;
`;

const Dashboard = () => {
  const { users, setUsers, filters } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  // Fetch users from API
  const fetchUsers = async () => {
    const data = await getUsers(filters);
    setUsers(data);
  };

  useEffect(() => {
    fetchUsers();
  }, [filters]); // re-fetch when filters change

  const handleAdd = () => {
    setEditingUser(null);
    setIsModalOpen(true);
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      await deleteUser(id);
      fetchUsers();
    }
  };

  const handleSave = async (userData: Partial<User>) => {
    if (editingUser) {
      await updateUser(editingUser.id, userData);
    } else {
      await addUser(userData as any);
    }
    fetchUsers();
  };

  return (
    <Container>
      <Title>User Dashboard</Title>
      <AddButton onClick={handleAdd}>+ Add New</AddButton>
      <FilterForm />
      <UserTable onEdit={handleEdit} onDelete={handleDelete} />
      <UserModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        editingUser={editingUser}
        onSave={handleSave}
      />
    </Container>
  );
};

const App = () => (
  <AppProvider>
    <Dashboard />
  </AppProvider>
);

export default App;
