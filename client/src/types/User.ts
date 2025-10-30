export type UserStatus = "active" | "inactive" | "pending";
export type UserPrivilege = "admin" | "editor" | "viewer";

export interface User {
  id: number;
  name: string;
  email: string;
  status: UserStatus;
  privilege: UserPrivilege;
  createdAt: string;
}
