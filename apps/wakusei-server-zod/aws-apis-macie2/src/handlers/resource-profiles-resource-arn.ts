import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GetResourceProfileResponseSchema,
  UpdateResourceProfileResponseSchema,
} from '../components'

export const getResourceProfilesResourceArn = os
  .route({
    method: 'GET',
    path: '/resource-profiles#resourceArn',
    description:
      'Retrieves (queries) sensitive data discovery statistics and the sensitivity score for an S3 bucket.',
    successDescription: 'Success',
  })
  .input(z.object({ resourceArn: z.string() }))
  .output(GetResourceProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchResourceProfilesResourceArn = os
  .route({
    method: 'PATCH',
    path: '/resource-profiles#resourceArn',
    description: 'Updates the sensitivity score for an S3 bucket.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      resourceArn: z.string(),
      sensitivityScoreOverride: z
        .int()
        .meta({
          description:
            'The new sensitivity score for the bucket. Valid values are: 100, assign the maximum score and apply the <i>Sensitive</i> label to the bucket; and, null (empty), assign a score that Amazon Macie calculates automatically after you submit the request.',
        })
        .exactOptional(),
    }),
  )
  .output(UpdateResourceProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
