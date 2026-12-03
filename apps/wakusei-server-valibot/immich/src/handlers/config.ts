import { os } from '@orpc/server'
import { UserConfigDtoSchema } from '../components'

export const getConfig = os
  .route({
    method: 'GET',
    path: '/config',
    tags: ['Config (user)'],
    summary: 'Get the configuration with user visibility',
    description:
      'Retrieve the system configuration properties that are visible to logged in users.',
  })
  .output(UserConfigDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConfigDefaults = os
  .route({
    method: 'GET',
    path: '/config/defaults',
    tags: ['Config (user)'],
    summary: 'Get the default configuration with user visibility',
    description:
      'Retrieve the default value of the configuration properties that are visible to logged in users.',
  })
  .output(UserConfigDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
