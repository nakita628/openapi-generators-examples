import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionAssociateEnvironmentOperationsRoleRouter = t.router({
  getActionAssociateEnvironmentOperationsRole: t.procedure
    .input(
      z.object({
        EnvironmentName: z.string().min(4).max(40),
        OperationsRole: z.string().min(1).max(256),
        Action: z.literal('AssociateEnvironmentOperationsRole'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateEnvironmentOperationsRole: t.procedure
    .input(
      z.object({
        Action: z.literal('AssociateEnvironmentOperationsRole'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
