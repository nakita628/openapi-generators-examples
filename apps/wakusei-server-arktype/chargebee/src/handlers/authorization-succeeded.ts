import { os } from '@orpc/server'
import { AuthorizationSucceededEventSchema } from '../components'

export const postAuthorizationSucceeded = os
  .route({
    method: 'POST',
    path: '/authorization_succeeded',
    summary: 'Triggered when a authorization transaction is created.',
    description: 'Triggered when a authorization transaction is created.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(AuthorizationSucceededEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
