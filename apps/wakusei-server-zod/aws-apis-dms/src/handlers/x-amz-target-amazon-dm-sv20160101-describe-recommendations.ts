import { os } from '@orpc/server'
import * as z from 'zod'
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
