import { os } from '@orpc/server'
import { type } from 'arktype'
import { FeatureObjectSchema } from '../components'

export const postFeatureUpdated = os
  .route({
    method: 'POST',
    path: '/feature_updated',
    summary: 'A feature has been updated',
    description: 'A feature has been updated',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'feature.updated'",
      object_type: "'feature'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      feature: FeatureObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
