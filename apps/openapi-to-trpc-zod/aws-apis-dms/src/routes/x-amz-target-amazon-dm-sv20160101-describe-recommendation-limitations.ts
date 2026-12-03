import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeRecommendationLimitationsResponseSchema, FilterListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeRecommendationLimitationsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeRecommendationLimitations: t.procedure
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
                  'Filters applied to the limitations described in the form of key-value pairs.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeRecommendationLimitationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
