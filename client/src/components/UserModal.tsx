import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { User } from "../types/User";

interface UserModalProps {
  isOpen: boolean;
  onClose: () => void;
  editingUser?: User | null;
  onSave: (userData: Partial<User>) => void;
}

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
  backdrop-filter: blur(2px);
`;

const ModalContainer = styled.div`
  background: #ffffff;
  padding: 30px;
  border-radius: 12px;
  width: 420px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
  animation: fadeIn 0.25s ease-out;

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(-15px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  h2 {
    text-align: center;
    color: #2c3e50;
    margin-bottom: 20px;
  }
`;

const Field = styled.div`
  margin-bottom: 18px;
`;

const Label = styled.label`
  display: block;
  font-weight: 600;
  margin-bottom: 6px;
  color: #34495e;
`;

const Input = styled.input`
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 14px;
  transition: all 0.2s ease-in-out;

  &:focus {
    border-color: #3498db;
    box-shadow: 0 0 5px rgba(52, 152, 219, 0.3);
    outline: none;
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 14px;
  transition: all 0.2s ease-in-out;

  &:focus {
    border-color: #3498db;
    box-shadow: 0 0 5px rgba(52, 152, 219, 0.3);
    outline: none;
  }
`;

const ButtonRow = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 15px;
`;

const Button = styled.button<{ variant?: "primary" | "secondary" }>`
  padding: 10px 18px;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  color: ${({ variant }) => (variant === "primary" ? "#fff" : "#2c3e50")};
  background-color: ${({ variant }) =>
    variant === "primary" ? "#3498db" : "#ecf0f1"};

  &:hover {
    background-color: ${({ variant }) =>
      variant === "primary" ? "#2980b9" : "#d5d8dc"};
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(0);
  }
`;

const ErrorMsg = styled.p`
  color: #e74c3c;
  font-size: 0.9rem;
  margin-top: -5px;
  margin-bottom: 10px;
  text-align: left;
`;

const UserModal: React.FC<UserModalProps> = ({
  isOpen,
  onClose,
  editingUser,
  onSave,
}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"active" | "inactive" | "pending">(
    "active"
  );
  const [privilege, setPrivilege] = useState<"admin" | "editor" | "viewer">(
    "viewer"
  );
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingUser) {
      setName(editingUser.name);
      setEmail(editingUser.email);
      setStatus(editingUser.status);
      setPrivilege(editingUser.privilege);
    } else {
      setName("");
      setEmail("");
      setStatus("active");
      setPrivilege("viewer");
    }
    setError("");
  }, [editingUser]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      setError("Name is required.");
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Invalid email format.");
      return;
    }

    const userData = { name, email, status, privilege };
    await onSave(userData);
    onClose();
  };

  return (
    <Overlay>
      <ModalContainer>
        <h2>{editingUser ? "Edit User" : "Add New User"}</h2>
        <form onSubmit={handleSubmit}>
          <Field>
            <Label>Name</Label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter name"
            />
          </Field>

          <Field>
            <Label>Email</Label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email"
            />
          </Field>

          <Field>
            <Label>Status</Label>
            <Select
              value={status}
              onChange={(e) => setStatus(e.target.value as any)}
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="pending">Pending</option>
            </Select>
          </Field>

          <Field>
            <Label>Privilege</Label>
            <Select
              value={privilege}
              onChange={(e) => setPrivilege(e.target.value as any)}
            >
              <option value="admin">Admin</option>
              <option value="editor">Editor</option>
              <option value="viewer">Viewer</option>
            </Select>
          </Field>

          {error && <ErrorMsg>{error}</ErrorMsg>}

          <ButtonRow>
            <Button type="button" onClick={onClose} variant="secondary">
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Save
            </Button>
          </ButtonRow>
        </form>
      </ModalContainer>
    </Overlay>
  );
};

export default UserModal;
