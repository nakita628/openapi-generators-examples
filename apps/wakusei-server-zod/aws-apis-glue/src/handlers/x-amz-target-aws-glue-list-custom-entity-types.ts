import { os } from '@orpc/server'
import * as z from 'zod'
import { ListCustomEntityTypesResponseSchema, TagsMapSchema } from '../components'

export const postXAmzTargetAWSGlueListCustomEntityTypes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.ListCustomEntityTypes',
    description: 'Lists all the custom patterns that have been created.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Tags: z
        .intersection(
          TagsMapSchema,
          z.any().meta({ description: 'A list of key-value pair tags.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListCustomEntityTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
