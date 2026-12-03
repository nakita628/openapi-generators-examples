import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ArnSchema, ListMetricAttributionMetricsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeListMetricAttributionMetricsRouter = t.router({
  postXAmzTargetAmazonPersonalizeListMetricAttributionMetrics: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          metricAttributionArn: v.intersect([
            ArnSchema,
            v.pipe(
              v.any(),
              v.description(
                'The Amazon Resource Name (ARN) of the metric attribution to retrieve attributes for.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListMetricAttributionMetricsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
