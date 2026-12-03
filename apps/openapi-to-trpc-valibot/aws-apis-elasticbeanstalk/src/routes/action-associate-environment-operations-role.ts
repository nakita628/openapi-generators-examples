import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionAssociateEnvironmentOperationsRoleRouter = t.router({
  getActionAssociateEnvironmentOperationsRole: t.procedure
    .input(
      v.object({
        EnvironmentName: v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40)),
        OperationsRole: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        Action: v.literal('AssociateEnvironmentOperationsRole'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateEnvironmentOperationsRole: t.procedure
    .input(
      v.object({
        Action: v.literal('AssociateEnvironmentOperationsRole'),
        Version: v.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
