import React from "react";
import styled from "styled-components";
import { useApp } from "../context/AppContext";

const Form = styled.form`
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  margin: 25px 0;
  padding: 20px;
  background: #f8f9fa;
  border: 1px solid #e0e0e0;
  border-radius: 10px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
`;

const Input = styled.input`
  padding: 10px 12px;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 14px;
  min-width: 180px;
  transition: all 0.2s ease-in-out;

  &:focus {
    outline: none;
    border-color: #3498db;
    box-shadow: 0 0 4px rgba(52, 152, 219, 0.3);
  }
`;

const Select = styled.select`
  padding: 10px 12px;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 14px;
  min-width: 180px;
  background: white;
  cursor: pointer;
  transition: border-color 0.2s ease-in-out;

  &:focus {
    outline: none;
    border-color: #3498db;
    box-shadow: 0 0 4px rgba(52, 152, 219, 0.3);
  }
`;

const DateGroup = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 160px;

  label {
    font-size: 13px;
    color: #555;
    margin-bottom: 4px;
    font-weight: 500;
  }
`;

const FilterForm = () => {
  const { filters, setFilters } = useApp();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <Form>
      <Input
        type="text"
        name="name"
        placeholder="Search name..."
        value={filters.name}
        onChange={handleChange}
      />
      <Input
        type="text"
        name="email"
        placeholder="Search email..."
        value={filters.email}
        onChange={handleChange}
      />
      <Select name="status" value={filters.status} onChange={handleChange}>
        <option value="">All Status</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
        <option value="pending">Pending</option>
      </Select>
      <Select name="privilege" value={filters.privilege} onChange={handleChange}>
        <option value="">All Privileges</option>
        <option value="admin">Admin</option>
        <option value="editor">Editor</option>
        <option value="viewer">Viewer</option>
      </Select>

      <DateGroup>
        <label htmlFor="from">From</label>
        <Input
          type="date"
          id="from"
          name="from"
          value={filters.from || ""}
          onChange={handleChange}
        />
      </DateGroup>

      <DateGroup>
        <label htmlFor="to">To</label>
        <Input
          type="date"
          id="to"
          name="to"
          value={filters.to || ""}
          onChange={handleChange}
        />
      </DateGroup>
    </Form>
  );
};

export default FilterForm;
