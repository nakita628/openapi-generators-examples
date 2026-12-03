import { os } from '@orpc/server'
import { SubscribeAddressRequestSchema, SubscribeAddressSchema } from '../components'

export const postSubscribeAddress = os
  .route({
    method: 'POST',
    path: '/subscribeAddress',
    tags: ['Subscription/IPN Requests'],
    summary: 'subscribeAddress',
    description:
      "Creates a new subscription/IPN for the given address (and contractaddress). You will receive a notification to the given url every time a deposit is received. Unsubscribe the address before sending tokens/ETH from it or you won't get reliable notifications anymore.\r\n",
  })
  .input(SubscribeAddressRequestSchema)
  .output(SubscribeAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
