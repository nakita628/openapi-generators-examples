import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListOpsItemRelatedItemsResponseSchema,
  OpsItemIdSchema,
  OpsItemRelatedItemsFiltersSchema,
} from '../components'

export const postXAmzTargetAmazonSSMListOpsItemRelatedItems = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.ListOpsItemRelatedItems',
    description:
      'Lists all related-item resources associated with a Systems Manager OpsCenter OpsItem. OpsCenter is a capability of Amazon Web Services Systems Manager.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'OpsItemId?': type(OpsItemIdSchema).and(
        type('unknown').describe(
          'The ID of the OpsItem for which you want to list all related-item resources.',
        ),
      ),
      'Filters?': type(OpsItemRelatedItemsFiltersSchema).and(
        type('unknown').describe(
          'One or more OpsItem filters. Use a filter to return a more specific list of results. ',
        ),
      ),
    }),
  )
  .output(ListOpsItemRelatedItemsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
