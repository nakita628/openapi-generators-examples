import { os } from '@orpc/server'
import { UnsubscribeAddressRequestSchema, UnsubscribeAddressSchema } from '../components'

export const postUnsubscribeAddress = os
  .route({
    method: 'POST',
    path: '/unsubscribeAddress',
    tags: ['Subscription/IPN Requests'],
    summary: 'unsubscribeAddress',
    description:
      'Deletes an existing subscription/IPN for the given address (and contractaddress).',
  })
  .input(UnsubscribeAddressRequestSchema)
  .output(UnsubscribeAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
