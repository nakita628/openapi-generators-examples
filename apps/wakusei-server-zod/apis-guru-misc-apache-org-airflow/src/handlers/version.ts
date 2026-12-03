import { os } from '@orpc/server'
import { VersionInfoSchema } from '../components'

export const getVersion = os
  .route({
    method: 'GET',
    path: '/version',
    tags: ['Monitoring'],
    summary: 'Get version information',
    successDescription: 'Success.',
  })
  .output(VersionInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
