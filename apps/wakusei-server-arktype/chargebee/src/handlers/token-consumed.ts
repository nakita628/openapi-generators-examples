import { os } from '@orpc/server'
import { TokenConsumedEventSchema } from '../components'

export const postTokenConsumed = os
  .route({
    method: 'POST',
    path: '/token_consumed',
    summary: 'Triggered when a nonce is consumed.',
    description: 'Triggered when a nonce is consumed.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(TokenConsumedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
