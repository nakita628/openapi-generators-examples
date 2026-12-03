import { os } from '@orpc/server'
import * as z from 'zod'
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
