import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeRecommendationsResponseSchema, FilterListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeRecommendationsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeRecommendations: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            FilterListSchema,
            z
              .any()
              .meta({
                description:
                  'Filters applied to the target engine recommendations described in the form of key-value pairs.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeRecommendationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
