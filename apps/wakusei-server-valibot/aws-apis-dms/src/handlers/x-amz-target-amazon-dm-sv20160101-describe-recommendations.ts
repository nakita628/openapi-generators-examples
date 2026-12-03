import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeRecommendationsResponseSchema, FilterListSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101DescribeRecommendations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendations',
    description:
      'Returns a paginated list of target engine recommendations for your source databases.',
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
              'Filters applied to the target engine recommendations described in the form of key-value pairs.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeRecommendationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
