export type UserRole = 'admin' | 'reader';

export interface AppUser {
  id: number;
  name: string;
  role: UserRole;
}
