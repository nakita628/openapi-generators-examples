import { os } from '@orpc/server'
import { ConfigSchema } from '../components'

export const getRootConfig = os
  .route({
    method: 'GET',
    path: '/root/config/',
    tags: ['root'],
    description: 'Retrieve public configuration options',
  })
  .output(ConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
