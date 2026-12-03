import { os } from '@orpc/server'
import { ServerInfoSchema } from '../components'

export const getServer = os
  .route({
    method: 'GET',
    path: '/server',
    tags: ['server'],
    summary: 'Describe the server',
    description:
      'Returns the public server description. No authentication required.\nCapability modules are listed by `GET /capabilities`.\n',
    successDescription: 'Server description.',
  })
  .output(ServerInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
