import { db } from "../db/database.js";

export async function getUserByUsernameRepository(username: string) {
  return db
    .selectFrom("users")
    .select(["id", "username", "email"])
    .where("username", "=", username)
    .executeTakeFirst();
}

export async function getUserByEmailRepository(email: string) {
  return db
    .selectFrom("users")
    .select(["id", "username", "email", "password_hash"])
    .where("email", "=", email)
    .executeTakeFirst();
}

export async function createUserRepository(
  id: string,
  username: string,
  email: string,
  password_hash: string
) {
  return db
    .insertInto("users")
    .values({
      id,
      username,
      email,
      password_hash,
    })
    .returning(["id", "username", "email", "created_at"])
    .executeTakeFirstOrThrow();
}

