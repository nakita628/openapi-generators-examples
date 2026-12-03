import { os } from '@orpc/server'
import { TokenSchema } from '../components'

export const postAnything = os
  .route({
    method: 'POST',
    path: '/anything',
    summary: 'Demo handling of formData',
    successDescription: 'Valid Token',
  })
  .output(TokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
