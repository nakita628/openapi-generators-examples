import { os } from '@orpc/server'
import { StoredValueVoidRequestSchema, StoredValueVoidResponseSchema } from '../components'

export const postVoidTransaction = os
  .route({
    method: 'POST',
    path: '/voidTransaction',
    tags: ['General'],
    summary: 'Voids a transaction.',
    description: 'Voids the referenced stored value transaction.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(StoredValueVoidRequestSchema)
  .output(StoredValueVoidResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
