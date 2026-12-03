import { os } from '@orpc/server'
import { type } from 'arktype'

export const postSubscriptionsDelete = os
  .route({
    method: 'POST',
    path: '/subscriptions.delete',
    tags: ['Subscriptions'],
    summary: 'Delete a subscription',
    description:
      "Unsubscribe the authenticated user from a document or collection by the subscription's identifier.",
  })
  .input(type({ id: type('string.uuid').describe('Unique identifier for the subscription.') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
