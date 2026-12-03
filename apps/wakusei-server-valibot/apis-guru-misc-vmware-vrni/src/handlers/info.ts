import { os } from '@orpc/server'
import { VersionResponseSchema } from '../components'

export const getInfoVersion = os
  .route({
    method: 'GET',
    path: '/info/version',
    tags: ['Info'],
    summary: 'Show version info',
    description: 'Show version info',
  })
  .output(VersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
