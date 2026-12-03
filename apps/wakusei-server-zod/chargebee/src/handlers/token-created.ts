import { os } from '@orpc/server'
import { TokenCreatedEventSchema } from '../components'

export const postTokenCreated = os
  .route({
    method: 'POST',
    path: '/token_created',
    summary: 'Triggered when a nonce is created.',
    description: 'Triggered when a nonce is created.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(TokenCreatedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
