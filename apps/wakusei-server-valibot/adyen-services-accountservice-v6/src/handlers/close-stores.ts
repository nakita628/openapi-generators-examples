import { os } from '@orpc/server'
import { CloseStoresRequestSchema, GenericResponseSchema } from '../components'

export const postCloseStores = os
  .route({
    method: 'POST',
    path: '/closeStores',
    tags: ['Account holders'],
    summary: 'Close stores',
    description: 'Closes stores associated with an account holder.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(CloseStoresRequestSchema)
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
