import { os } from '@orpc/server'
import { ResendFailedIPNRequestSchema, ResendFailedIPNSchema } from '../components'

export const postResendFailedIPN = os
  .route({
    method: 'POST',
    path: '/resendFailedIPN',
    tags: ['Subscription/IPN Requests'],
    summary: 'resendFailedIPN',
    description: 'Returns all subscriptions/IPNs created with an account.',
  })
  .input(ResendFailedIPNRequestSchema)
  .output(ResendFailedIPNSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
