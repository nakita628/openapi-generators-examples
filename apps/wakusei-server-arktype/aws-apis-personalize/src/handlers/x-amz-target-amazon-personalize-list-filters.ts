import { os } from '@orpc/server'
import { type } from 'arktype'
import { ArnSchema, ListFiltersResponseSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeListFilters = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.ListFilters',
    description: 'Lists all filters that belong to a given dataset group.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'datasetGroupArn?': type(ArnSchema).and(
        type('unknown').describe('The ARN of the dataset group that contains the filters.'),
      ),
    }),
  )
  .output(ListFiltersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
