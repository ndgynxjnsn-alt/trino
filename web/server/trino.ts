import { Trino, BasicAuth } from "trino-client";

const trino = Trino.create({
  server: process.env.TRINO_URL ?? "http://localhost:8080",
  catalog: "memory",
  schema: "default",
  auth: new BasicAuth("trino"),
});

export async function queryTrino(sql: string): Promise<unknown[][]> {
  const iter = await trino.query(sql);
  const rows: unknown[][] = [];
  for await (const result of iter) {
    if (result.data) {
      rows.push(...result.data);
    }
  }
  return rows;
}
