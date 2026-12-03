import { os } from '@orpc/server'
import * as z from 'zod'
import { AWSRegionNameSchema, ActionOwnerSchema, ListActionTypesOutputSchema } from '../components'

export const postXAmzTargetCodePipeline20150709ListActionTypes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.ListActionTypes',
    description: 'Gets a summary of all CodePipeline action types associated with your account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      nextToken: z.string().exactOptional(),
      actionOwnerFilter: z
        .intersection(
          ActionOwnerSchema,
          z
            .any()
            .meta({
              description:
                'Filters the list of action types to those created by a specified entity.',
            }),
        )
        .exactOptional(),
      regionFilter: z
        .intersection(
          AWSRegionNameSchema,
          z.any().meta({ description: 'The Region to filter on for the list of action types.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListActionTypesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
