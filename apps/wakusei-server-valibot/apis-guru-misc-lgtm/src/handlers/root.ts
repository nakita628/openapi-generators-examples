import { os } from '@orpc/server'
import { VersionSchema } from '../components'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    tags: ['API root'],
    summary: 'Version information',
    description: 'Get the version information of this API.',
    successDescription: 'Success. Requested data returned.',
  })
  .output(VersionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
