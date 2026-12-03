import { os } from '@orpc/server'
import { ClearAddressRequestSchema, ClearAddressSchema } from '../components'

export const postClearAddress = os
  .route({
    method: 'POST',
    path: '/clearAddress',
    tags: ['Transaction Requests'],
    summary: 'clearAddress',
    description:
      'Sends all available ethereum funds of an address to a specified receiver address.',
  })
  .input(ClearAddressRequestSchema)
  .output(ClearAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
