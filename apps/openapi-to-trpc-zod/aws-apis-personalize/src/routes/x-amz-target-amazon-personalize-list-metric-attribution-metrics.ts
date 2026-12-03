import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ArnSchema, ListMetricAttributionMetricsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeListMetricAttributionMetricsRouter = t.router({
  postXAmzTargetAmazonPersonalizeListMetricAttributionMetrics: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        metricAttributionArn: z
          .intersection(
            ArnSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Resource Name (ARN) of the metric attribution to retrieve attributes for.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListMetricAttributionMetricsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
