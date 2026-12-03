import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { InstanceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionStopInstancesRouter = t.router({
  getActionStopInstances: t.procedure
    .input(
      v.object({
        InstanceId: v.array(v.intersect([InstanceIdSchema, v.any()])),
        Hibernate: v.optional(v.boolean()),
        DryRun: v.optional(v.boolean()),
        Force: v.optional(v.boolean()),
        Action: v.literal('StopInstances'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStopInstances: t.procedure
    .input(v.object({ Action: v.literal('StopInstances'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
