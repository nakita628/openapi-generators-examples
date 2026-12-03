import { os } from '@orpc/server'
import { ServerVersionSchema } from '../components'

export const getVersion = os
  .route({
    method: 'GET',
    path: '/version',
    tags: ['miscellaneous'],
    summary: 'Returns the version of the Gitea application',
    successDescription: 'ServerVersion',
  })
  .output(ServerVersionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
