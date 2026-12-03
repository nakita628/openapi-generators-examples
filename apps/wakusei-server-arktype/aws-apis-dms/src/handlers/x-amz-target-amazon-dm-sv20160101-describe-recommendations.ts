import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxRecords?': type('string'),
      'NextToken?': type('string'),
      'Filters?': type(FilterListSchema).and(
        type('unknown').describe(
          'Filters applied to the target engine recommendations described in the form of key-value pairs.',
        ),
      ),
    }),
  )
  .output(DescribeRecommendationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
