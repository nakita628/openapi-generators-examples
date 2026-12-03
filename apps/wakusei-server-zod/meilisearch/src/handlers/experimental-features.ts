import { os } from '@orpc/server'
import { RuntimeTogglableFeaturesSchema } from '../components'

export const getExperimentalFeatures = os
  .route({
    method: 'GET',
    path: '/experimental-features',
    tags: ['Experimental features'],
    summary: 'Get all experimental features',
    description:
      'Get a list of all experimental features that can be activated via the /experimental-features route and whether or not they are currently activated.',
    successDescription: 'Experimental features are returned',
  })
  .output(RuntimeTogglableFeaturesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExperimentalFeatures = os
  .route({
    method: 'PATCH',
    path: '/experimental-features',
    tags: ['Experimental features'],
    summary: 'Configure experimental features',
    description: 'Activate or deactivate experimental features.',
    successDescription: 'Experimental features are returned',
  })
  .output(RuntimeTogglableFeaturesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
