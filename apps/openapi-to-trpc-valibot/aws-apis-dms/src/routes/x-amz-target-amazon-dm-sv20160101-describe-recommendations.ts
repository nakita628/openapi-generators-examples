import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeRecommendationsResponseSchema, FilterListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeRecommendationsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeRecommendations: t.procedure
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
                'Filters applied to the target engine recommendations described in the form of key-value pairs.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeRecommendationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
