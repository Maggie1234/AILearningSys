// NOTE: Run `npx prisma generate` after database setup to generate the client
// import { PrismaClient } from "@prisma/client";

// Placeholder until prisma generate is run
type PrismaClient = any;

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// Will be properly initialized after `npx prisma generate`
export const prisma = globalForPrisma.prisma ?? null;

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
