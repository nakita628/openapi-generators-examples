import { os } from '@orpc/server'
import { StoredValueLoadRequestSchema, StoredValueLoadResponseSchema } from '../components'

export const postLoad = os
  .route({
    method: 'POST',
    path: '/load',
    tags: ['General'],
    summary: 'Loads the payment method.',
    description: 'Loads the payment method with the specified funds.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(StoredValueLoadRequestSchema)
  .output(StoredValueLoadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
