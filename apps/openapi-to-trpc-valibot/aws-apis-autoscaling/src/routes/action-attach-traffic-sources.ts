import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TrafficSourceIdentifierSchema } from '../components'

const t = initTRPC.create()

export const ActionAttachTrafficSourcesRouter = t.router({
  getActionAttachTrafficSources: t.procedure
    .input(
      v.object({
        AutoScalingGroupName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        TrafficSources: v.array(TrafficSourceIdentifierSchema),
        Action: v.literal('AttachTrafficSources'),
        Version: v.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAttachTrafficSources: t.procedure
    .input(
      v.object({ Action: v.literal('AttachTrafficSources'), Version: v.literal('2011-01-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
