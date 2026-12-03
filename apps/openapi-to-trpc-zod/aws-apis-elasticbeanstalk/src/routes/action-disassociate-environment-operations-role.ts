import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDisassociateEnvironmentOperationsRoleRouter = t.router({
  getActionDisassociateEnvironmentOperationsRole: t.procedure
    .input(
      z.object({
        EnvironmentName: z.string().min(4).max(40),
        Action: z.literal('DisassociateEnvironmentOperationsRole'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateEnvironmentOperationsRole: t.procedure
    .input(
      z.object({
        Action: z.literal('DisassociateEnvironmentOperationsRole'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
