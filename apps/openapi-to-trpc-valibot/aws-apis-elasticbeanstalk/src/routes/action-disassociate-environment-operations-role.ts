import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDisassociateEnvironmentOperationsRoleRouter = t.router({
  getActionDisassociateEnvironmentOperationsRole: t.procedure
    .input(
      v.object({
        EnvironmentName: v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40)),
        Action: v.literal('DisassociateEnvironmentOperationsRole'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateEnvironmentOperationsRole: t.procedure
    .input(
      v.object({
        Action: v.literal('DisassociateEnvironmentOperationsRole'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
