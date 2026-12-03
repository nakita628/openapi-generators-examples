import { os } from '@orpc/server'
import * as z from 'zod'
import { ArnSchema, ListFiltersResponseSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeListFilters = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.ListFilters',
    description: 'Lists all filters that belong to a given dataset group.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      datasetGroupArn: z
        .intersection(
          ArnSchema,
          z.any().meta({ description: 'The ARN of the dataset group that contains the filters.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListFiltersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
