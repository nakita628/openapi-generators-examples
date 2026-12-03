import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDeregisterDBProxyTargetsRouter = t.router({
  getActionDeregisterDBProxyTargets: t.procedure
    .input(
      v.object({
        DBProxyName: v.string(),
        TargetGroupName: v.optional(v.string()),
        DBInstanceIdentifiers: v.optional(v.array(StringSchema)),
        DBClusterIdentifiers: v.optional(v.array(StringSchema)),
        Action: v.literal('DeregisterDBProxyTargets'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeregisterDBProxyTargets: t.procedure
    .input(
      v.object({ Action: v.literal('DeregisterDBProxyTargets'), Version: v.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
