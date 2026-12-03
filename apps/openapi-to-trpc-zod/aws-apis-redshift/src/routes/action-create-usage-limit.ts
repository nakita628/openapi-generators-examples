import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateUsageLimitRouter = t.router({
  getActionCreateUsageLimit: t.procedure
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        FeatureType: z.enum(['spectrum', 'concurrency-scaling', 'cross-region-datasharing']),
        LimitType: z.enum(['time', 'data-scanned']),
        Amount: z.int(),
        Period: z.enum(['daily', 'weekly', 'monthly']).exactOptional(),
        BreachAction: z.enum(['log', 'emit-metric', 'disable']).exactOptional(),
        Tags: z.array(z.intersection(TagSchema, z.any())).exactOptional(),
        Action: z.literal('CreateUsageLimit'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateUsageLimit: t.procedure
    .input(z.object({ Action: z.literal('CreateUsageLimit'), Version: z.literal('2012-12-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
