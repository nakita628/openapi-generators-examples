import { os } from '@orpc/server'
import { DeleteAddressRequestSchema, DeleteAddressSchema } from '../components'

export const postDeleteAddress = os
  .route({
    method: 'POST',
    path: '/deleteAddress',
    tags: ['Address Requests'],
    summary: 'deleteAddress',
    description: 'Deletes an existing ethereum address. Be careful when using this function.',
  })
  .input(DeleteAddressRequestSchema)
  .output(DeleteAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
