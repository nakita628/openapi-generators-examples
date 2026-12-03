import { os } from '@orpc/server'
import { RevoltConfigSchema } from '../components'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    tags: ['Core'],
    summary: 'Query Node',
    description: 'Fetch the server configuration for this Revolt instance.',
  })
  .output(RevoltConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
