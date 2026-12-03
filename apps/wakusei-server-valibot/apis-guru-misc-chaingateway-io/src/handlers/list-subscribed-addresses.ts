import { os } from '@orpc/server'
import { ListSubscribedAddressesSchema } from '../components'

export const postListSubscribedAddresses = os
  .route({
    method: 'POST',
    path: '/listSubscribedAddresses',
    tags: ['Subscription/IPN Requests'],
    summary: 'listSubscribedAddresses',
    description: 'Returns all subscriptions/IPNs created with an account.',
  })
  .output(ListSubscribedAddressesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
