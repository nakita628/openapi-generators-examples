import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TrafficSourceIdentifierSchema } from '../components'

const t = initTRPC.create()

export const ActionDetachTrafficSourcesRouter = t.router({
  getActionDetachTrafficSources: t.procedure
    .input(
      z.object({
        AutoScalingGroupName: z.string().min(1).max(255),
        TrafficSources: z.array(TrafficSourceIdentifierSchema),
        Action: z.literal('DetachTrafficSources'),
        Version: z.literal('2011-01-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDetachTrafficSources: t.procedure
    .input(
      z.object({ Action: z.literal('DetachTrafficSources'), Version: z.literal('2011-01-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
