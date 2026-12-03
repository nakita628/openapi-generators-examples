import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ListWorkforcesResponseSchema,
  ListWorkforcesSortByOptionsSchema,
  SortOrderSchema,
  WorkforceNameSchema,
} from '../components'

export const postXAmzTargetSageMakerListWorkforces = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListWorkforces',
    description:
      'Use this operation to list all private and vendor workforces in an Amazon Web Services Region. Note that you can only have one private workforce per Amazon Web Services Region.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      SortBy: z
        .intersection(
          ListWorkforcesSortByOptionsSchema,
          z
            .any()
            .meta({ description: 'Sort workforces using the workforce name or creation date.' }),
        )
        .exactOptional(),
      SortOrder: z
        .intersection(
          SortOrderSchema,
          z.any().meta({ description: 'Sort workforces in ascending or descending order.' }),
        )
        .exactOptional(),
      NameContains: z
        .intersection(
          WorkforceNameSchema,
          z
            .any()
            .meta({
              description:
                'A filter you can use to search for workforces using part of the workforce name.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListWorkforcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
