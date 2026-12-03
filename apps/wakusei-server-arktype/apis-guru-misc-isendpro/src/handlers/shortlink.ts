import { os } from '@orpc/server'
import { ShortlinkRequestSchema, ShortlinkResponseSchema } from '../components'

export const postShortlink = os
  .route({
    method: 'POST',
    path: '/shortlink',
    tags: ['add shortlink'],
    summary: 'add a shortlink',
    description: 'add a shortlink',
    successDescription: 'Reponse OK',
  })
  .input(ShortlinkRequestSchema)
  .output(ShortlinkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
