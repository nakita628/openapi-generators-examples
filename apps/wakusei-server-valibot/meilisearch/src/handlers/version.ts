import { os } from '@orpc/server'
import { VersionResponseSchema } from '../components'

export const getVersion = os
  .route({
    method: 'GET',
    path: '/version',
    tags: ['Version'],
    summary: 'Get version',
    description: 'Current version of Meilisearch.',
    successDescription: 'Instance is healthy',
  })
  .output(VersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
