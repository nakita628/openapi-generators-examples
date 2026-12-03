import { os } from '@orpc/server'
import { AuthorizationVoidedEventSchema } from '../components'

export const postAuthorizationVoided = os
  .route({
    method: 'POST',
    path: '/authorization_voided',
    summary:
      'Triggered when a authorization transaction is voided. Authorization can be voided either manually or when blocked funds are released by the gateway after a certain period of time.',
    description:
      'Triggered when a authorization transaction is voided. Authorization can be voided either manually or when blocked funds are released by the gateway after a certain period of time.\n',
    successDescription: 'Webhook received successfully',
  })
  .input(AuthorizationVoidedEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
