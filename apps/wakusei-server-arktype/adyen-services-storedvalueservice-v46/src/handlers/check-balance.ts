import { os } from '@orpc/server'
import {
  StoredValueBalanceCheckRequestSchema,
  StoredValueBalanceCheckResponseSchema,
} from '../components'

export const postCheckBalance = os
  .route({
    method: 'POST',
    path: '/checkBalance',
    tags: ['General'],
    summary: 'Checks the balance.',
    description: 'Checks the balance of the provided payment method.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(StoredValueBalanceCheckRequestSchema)
  .output(StoredValueBalanceCheckResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
