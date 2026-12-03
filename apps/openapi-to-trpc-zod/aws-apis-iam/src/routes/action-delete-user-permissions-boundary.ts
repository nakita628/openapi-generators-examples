import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteUserPermissionsBoundaryRouter = t.router({
  getActionDeleteUserPermissionsBoundary: t.procedure
    .input(
      z.object({
        UserName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(64),
        Action: z.literal('DeleteUserPermissionsBoundary'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteUserPermissionsBoundary: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteUserPermissionsBoundary'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
