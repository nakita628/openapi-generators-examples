import { os } from '@orpc/server'
import { PublicConfigDtoSchema } from '../components'

export const getPublicConfig = os
  .route({
    method: 'GET',
    path: '/public/config',
    tags: ['Config (public)'],
    summary: 'Get the public configuration',
    description: 'Retrieve the system configuration properties that are visible to everyone.',
  })
  .output(PublicConfigDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicConfigDefaults = os
  .route({
    method: 'GET',
    path: '/public/config/defaults',
    tags: ['Config (public)'],
    summary: 'Get the public configuration defaults',
    description:
      'Retrieve the default value of the configuration properties that are visible to everyone.',
  })
  .output(PublicConfigDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
