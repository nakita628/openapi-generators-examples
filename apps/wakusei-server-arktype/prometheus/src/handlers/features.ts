import { os } from '@orpc/server'
import { FeaturesOutputBodySchema } from '../components'

export const getFeatures = os
  .route({
    method: 'GET',
    path: '/features',
    tags: ['features'],
    summary: 'Get features',
    successDescription: 'Feature flags retrieved successfully.',
  })
  .output(FeaturesOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
