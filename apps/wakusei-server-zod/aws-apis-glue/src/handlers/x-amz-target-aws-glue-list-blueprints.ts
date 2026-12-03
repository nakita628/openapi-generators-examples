import { os } from '@orpc/server'
import * as z from 'zod'
import { ListBlueprintsResponseSchema, TagsMapSchema } from '../components'

export const postXAmzTargetAWSGlueListBlueprints = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.ListBlueprints',
    description: 'Lists all the blueprint names in an account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Tags: z
        .intersection(
          TagsMapSchema,
          z.any().meta({ description: 'Filters the list by an Amazon Web Services resource tag.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListBlueprintsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
