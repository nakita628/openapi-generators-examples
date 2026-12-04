import { os } from '@orpc/server'
import { VersionInfoSchema } from '../components'

export const getVersion = os
  .route({
    method: 'GET',
    path: '/version',
    tags: ['maintenance'],
    summary: 'Get version details',
    description:
      'Returns version details such as the version number, build date, commit hash and enabled features',
    successDescription: 'successful operation',
  })
  .output(VersionInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
