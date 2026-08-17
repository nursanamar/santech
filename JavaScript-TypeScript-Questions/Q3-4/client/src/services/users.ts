import { BASE_API_URL } from "@/config";
import type { User } from "@/types/user";

export async function getUsers(): Promise<User[]> {
    const response = await fetch(`${BASE_API_URL}/users`);
    if (!response.ok) {
        throw new Error('Failed to fetch users');
    }
    const data = await response.json();
    return data.users;
}

export default {
    getUsers,
};