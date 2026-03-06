import { initTRPC } from "@trpc/server";
import { z } from "zod";
import { queryTrino } from "./trino.js";

const t = initTRPC.create();

const EmployeeOverview = z.object({
  employee_id: z.number(),
  employee_name: z.string(),
  hire_date: z.string(),
  department_name: z.string(),
  department_location: z.string(),
  project_name: z.string().nullable(),
  project_budget: z.number().nullable(),
  project_status: z.string().nullable(),
});

export type EmployeeOverview = z.infer<typeof EmployeeOverview>;

export const appRouter = t.router({
  employeeOverview: t.procedure.query(async () => {
    const rows = await queryTrino(
      "SELECT * FROM memory.default.employee_overview"
    );
    return rows.map((row) =>
      EmployeeOverview.parse({
        employee_id: row[0],
        employee_name: row[1],
        hire_date: row[2],
        department_name: row[3],
        department_location: row[4],
        project_name: row[5],
        project_budget: row[6],
        project_status: row[7],
      })
    );
  }),

  query: t.procedure
    .input(z.object({ sql: z.string().min(1) }))
    .mutation(async ({ input }) => {
      const rows = await queryTrino(input.sql);
      return { rows };
    }),

  catalogs: t.procedure.query(async () => {
    const rows = await queryTrino("SHOW CATALOGS");
    return rows.map((r) => r[0] as string);
  }),
});

export type AppRouter = typeof appRouter;
