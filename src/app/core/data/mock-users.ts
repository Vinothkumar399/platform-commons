import { User } from '../models/user.model';

export const MOCK_USERS: User[] = [
    { id: 1, email: 'admin1@test.com', passwordHash: btoa('admin123'), role: 'admin', name: 'Admin One' },
    { id: 2, email: 'admin2@test.com', passwordHash: btoa('admin456'), role: 'admin', name: 'Admin Two' },
    { id: 3, email: 'user1@test.com', passwordHash: btoa('user123'), role: 'user', name: 'User One' },
    { id: 4, email: 'user2@test.com', passwordHash: btoa('user456'), role: 'user', name: 'User Two' },
];