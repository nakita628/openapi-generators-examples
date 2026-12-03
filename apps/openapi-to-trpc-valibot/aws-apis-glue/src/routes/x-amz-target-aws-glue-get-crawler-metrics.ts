import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CrawlerNameListSchema, GetCrawlerMetricsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetCrawlerMetricsRouter = t.router({
  postXAmzTargetAWSGlueGetCrawlerMetrics: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          CrawlerNameList: v.intersect([
            CrawlerNameListSchema,
            v.pipe(
              v.any(),
              v.description('A list of the names of crawlers about which to retrieve metrics.'),
            ),
          ]),
        }),
      ),
    )
    .output(GetCrawlerMetricsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
