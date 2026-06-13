import { db } from "../db.ts";

export async function getUser(id: number) {
  const row = await db.query("SELECT id, email, name FROM users WHERE id = ?", [id]);
  return { id: row.id, email: row.email, name: row.name };
}

export async function listUserEmails() {
  const rows = await db.query("SELECT email FROM users");
  return rows.map((r) => r.email);
}
