import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CrawlerNameListSchema, GetCrawlerMetricsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetCrawlerMetricsRouter = t.router({
  postXAmzTargetAWSGlueGetCrawlerMetrics: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CrawlerNameList: z
          .intersection(
            CrawlerNameListSchema,
            z
              .any()
              .meta({
                description: 'A list of the names of crawlers about which to retrieve metrics.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetCrawlerMetricsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
