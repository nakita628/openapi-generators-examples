import { os } from '@orpc/server'
import * as v from 'valibot'
import { ArnSchema, ListFiltersResponseSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeListFilters = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.ListFilters',
    description: 'Lists all filters that belong to a given dataset group.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      datasetGroupArn: v.optional(
        v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The ARN of the dataset group that contains the filters.')),
        ]),
      ),
    }),
  )
  .output(ListFiltersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
