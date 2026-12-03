import { os } from '@orpc/server'
import { MotdMotdSchema } from '../components'

export const getMotd = os
  .route({
    method: 'GET',
    path: '/motd',
    tags: ['motd'],
    summary: 'fetches the message of the day',
    description: '**Access policy**: restricted',
  })
  .output(MotdMotdSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
