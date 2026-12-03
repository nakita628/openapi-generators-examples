import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxRecords?': type('string'),
      'NextToken?': type('string'),
      'Filters?': type(FilterListSchema).and(
        type('unknown').describe(
          'Filters applied to the limitations described in the form of key-value pairs.',
        ),
      ),
    }),
  )
  .output(DescribeRecommendationLimitationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
