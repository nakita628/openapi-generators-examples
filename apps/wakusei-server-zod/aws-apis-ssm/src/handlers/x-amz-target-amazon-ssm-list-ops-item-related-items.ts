import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      OpsItemId: z
        .intersection(
          OpsItemIdSchema,
          z
            .any()
            .meta({
              description:
                'The ID of the OpsItem for which you want to list all related-item resources.',
            }),
        )
        .exactOptional(),
      Filters: z
        .intersection(
          OpsItemRelatedItemsFiltersSchema,
          z
            .any()
            .meta({
              description:
                'One or more OpsItem filters. Use a filter to return a more specific list of results. ',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListOpsItemRelatedItemsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
