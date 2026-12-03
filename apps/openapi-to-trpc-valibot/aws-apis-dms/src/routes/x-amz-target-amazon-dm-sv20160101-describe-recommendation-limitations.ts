import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeRecommendationLimitationsResponseSchema, FilterListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeRecommendationLimitationsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeRecommendationLimitations: t.procedure
    .input(
      v.partial(
        v.object({
          MaxRecords: v.string(),
          NextToken: v.string(),
          Filters: v.intersect([
            FilterListSchema,
            v.pipe(
              v.any(),
              v.description(
                'Filters applied to the limitations described in the form of key-value pairs.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeRecommendationLimitationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
