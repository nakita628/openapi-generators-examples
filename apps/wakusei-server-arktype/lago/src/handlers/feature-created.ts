import { os } from '@orpc/server'
import { type } from 'arktype'
import { FeatureObjectSchema } from '../components'

export const postFeatureCreated = os
  .route({
    method: 'POST',
    path: '/feature_created',
    summary: 'A new feature has been created',
    description: 'A new feature has been created',
    successDescription: 'Return a 200 status to indicate that the data was received successfully',
  })
  .input(
    type({
      webhook_type: "'feature.created'",
      object_type: "'feature'",
      organization_id: type('string.uuid').describe(
        'Unique identifier of the organization, created by Lago.',
      ),
      feature: FeatureObjectSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
