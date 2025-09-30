import { connection } from "./connection.js";

const getUserTable = () => connection.table("user");

export async function getUser(username) {
  const user = await getUserTable().first().where({ username });
  return user;
}
