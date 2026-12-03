import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeRecommendationLimitationsResponseSchema, FilterListSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101DescribeRecommendationLimitations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendationLimitations',
    description:
      'Returns a paginated list of limitations for recommendations of target Amazon Web Services engines.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxRecords: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Filters: v.optional(
        v.intersect([
          FilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Filters applied to the limitations described in the form of key-value pairs.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeRecommendationLimitationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
