import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionRegisterDBProxyTargetsRouter = t.router({
  getActionRegisterDBProxyTargets: t.procedure
    .input(
      v.object({
        DBProxyName: v.string(),
        TargetGroupName: v.optional(v.string()),
        DBInstanceIdentifiers: v.optional(v.array(StringSchema)),
        DBClusterIdentifiers: v.optional(v.array(StringSchema)),
        Action: v.literal('RegisterDBProxyTargets'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRegisterDBProxyTargets: t.procedure
    .input(
      v.object({ Action: v.literal('RegisterDBProxyTargets'), Version: v.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
