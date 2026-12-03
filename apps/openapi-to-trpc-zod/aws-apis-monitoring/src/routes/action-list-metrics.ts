import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DimensionFilterSchema } from '../components'

const t = initTRPC.create()

export const ActionListMetricsRouter = t.router({
  getActionListMetrics: t.procedure
    .input(
      z.object({
        Namespace: z
          .string()
          .regex(/[^:].*/)
          .min(1)
          .max(255)
          .exactOptional(),
        MetricName: z.string().min(1).max(255).exactOptional(),
        Dimensions: z.array(DimensionFilterSchema).max(10).exactOptional(),
        NextToken: z.string().exactOptional(),
        RecentlyActive: z.literal('PT3H').exactOptional(),
        IncludeLinkedAccounts: z.boolean().exactOptional(),
        OwningAccount: z.string().min(1).max(255).exactOptional(),
        Action: z.literal('ListMetrics'),
        Version: z.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListMetrics: t.procedure
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        Action: z.literal('ListMetrics'),
        Version: z.literal('2010-08-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
