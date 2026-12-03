import { os } from '@orpc/server'
import { ListFailedIPNsSchema } from '../components'

export const postListFailedIPNs = os
  .route({
    method: 'POST',
    path: '/listFailedIPNs',
    tags: ['Subscription/IPN Requests'],
    summary: 'listFailedIPNs',
    description: 'Returns all subscriptions/IPNs created with an account.',
  })
  .output(ListFailedIPNsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
