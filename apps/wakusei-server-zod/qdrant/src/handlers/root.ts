import { os } from '@orpc/server'
import { VersionInfoSchema } from '../components'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    tags: ['Service'],
    summary: 'Returns information about the running Qdrant instance',
    description: 'Returns information about the running Qdrant instance like version and commit id',
    successDescription: 'Qdrant server version information',
  })
  .output(VersionInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
