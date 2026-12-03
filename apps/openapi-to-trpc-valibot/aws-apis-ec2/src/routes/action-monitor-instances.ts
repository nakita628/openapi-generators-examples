import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { InstanceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionMonitorInstancesRouter = t.router({
  getActionMonitorInstances: t.procedure
    .input(
      v.object({
        InstanceId: v.array(v.intersect([InstanceIdSchema, v.any()])),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('MonitorInstances'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionMonitorInstances: t.procedure
    .input(v.object({ Action: v.literal('MonitorInstances'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
