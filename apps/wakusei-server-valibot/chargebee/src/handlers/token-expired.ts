import { os } from '@orpc/server'
import { TokenExpiredEventSchema } from '../components'

export const postTokenExpired = os
  .route({
    method: 'POST',
    path: '/token_expired',
    summary: 'Triggered when a nonce is expired.',
    description: 'Triggered when a nonce is expired.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(TokenExpiredEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
