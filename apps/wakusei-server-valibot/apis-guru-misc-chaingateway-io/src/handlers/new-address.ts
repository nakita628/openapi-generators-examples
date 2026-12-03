import { os } from '@orpc/server'
import { NewAddressRequestSchema, NewAddressSchema } from '../components'

export const postNewAddress = os
  .route({
    method: 'POST',
    path: '/newAddress',
    tags: ['Address Requests'],
    summary: 'newAddress',
    description:
      "Generates a new ethereum addresses you can use to send or receive funds. Do not lose the password! We can't restore access to an address if you lose it.",
  })
  .input(NewAddressRequestSchema)
  .output(NewAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
