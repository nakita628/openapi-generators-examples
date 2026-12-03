import { os } from '@orpc/server'
import { FlagsSchema } from '../components'

export const getFlags = os
  .route({
    method: 'GET',
    path: '/flags',
    tags: ['Users'],
    summary: 'Return the feature flags for the currently authenticated user',
    successDescription: 'Feature flags for the currently authenticated user',
  })
  .output(FlagsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
