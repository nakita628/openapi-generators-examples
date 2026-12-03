import { os } from '@orpc/server'
import { ListAddressesSchema } from '../components'

export const postListAddresses = os
  .route({
    method: 'POST',
    path: '/listAddresses',
    tags: ['Address Requests'],
    summary: 'listAddresses',
    description: 'Returns all ethereum addresses created with an account.',
  })
  .output(ListAddressesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
