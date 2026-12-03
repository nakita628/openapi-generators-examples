import { os } from '@orpc/server'
import * as z from 'zod'
import { FeatureObjectSchema } from '../components'

export const postFeatureDeleted = os
  .route({
    method: 'POST',
    path: '/feature_deleted',
    summary: 'A feature has been deleted',
    description: 'A feature has been deleted',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    z.object({
      webhook_type: z.literal('feature.deleted'),
      object_type: z.literal('feature'),
      organization_id: z
        .uuid()
        .meta({
          description: 'Unique identifier of the organization, created by Lago.',
          examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'],
        }),
      feature: FeatureObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
