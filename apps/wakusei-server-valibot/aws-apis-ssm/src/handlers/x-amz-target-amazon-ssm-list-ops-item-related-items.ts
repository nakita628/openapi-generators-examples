import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      OpsItemId: v.optional(
        v.intersect([
          OpsItemIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the OpsItem for which you want to list all related-item resources.',
            ),
          ),
        ]),
      ),
      Filters: v.optional(
        v.intersect([
          OpsItemRelatedItemsFiltersSchema,
          v.pipe(
            v.any(),
            v.description(
              'One or more OpsItem filters. Use a filter to return a more specific list of results. ',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListOpsItemRelatedItemsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
