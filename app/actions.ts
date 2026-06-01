'use server'

import { db } from '@/config/db'
import { usersTable } from '@/config/schema'
import { desc } from 'drizzle-orm'

export async function getUsers() {
  try {
    const users = await db.select().from(usersTable).orderBy(desc(usersTable.id));
    return { success: true, users };
  } catch (error: any) {
    console.error('Error fetching users:', error);
    return { success: false, error: error.message || 'Failed to fetch users' };
  }
}

export async function addUser(name: string, email: string) {
  try {
    if (!name || !email) {
      return { success: false, error: 'Name and email are required' };
    }
    const result = await db.insert(usersTable).values({ name, email }).returning();
    return { success: true, user: result[0] };
  } catch (error: any) {
    console.error('Error adding user:', error);
    return { success: false, error: error.message || 'Failed to add user' };
  }
}
