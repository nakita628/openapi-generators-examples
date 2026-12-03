import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteRolePolicyRouter = t.router({
  getActionDeleteRolePolicy: t.procedure
    .input(
      z.object({
        RoleName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(64),
        PolicyName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
        Action: z.literal('DeleteRolePolicy'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteRolePolicy: t.procedure
    .input(z.object({ Action: z.literal('DeleteRolePolicy'), Version: z.literal('2010-05-08') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
