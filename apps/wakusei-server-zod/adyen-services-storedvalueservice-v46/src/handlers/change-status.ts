import { os } from '@orpc/server'
import {
  StoredValueStatusChangeRequestSchema,
  StoredValueStatusChangeResponseSchema,
} from '../components'

export const postChangeStatus = os
  .route({
    method: 'POST',
    path: '/changeStatus',
    tags: ['General'],
    summary: 'Changes the status of the payment method.',
    description: 'Changes the status of the provided payment method to the specified status.',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(StoredValueStatusChangeRequestSchema)
  .output(StoredValueStatusChangeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
