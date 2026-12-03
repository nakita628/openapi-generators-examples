import { os } from '@orpc/server'
import { type } from 'arktype'
import { MerchantStatusResponseSchema } from '../components'

export const getMerchantMerchantIdStatus = os
  .route({
    method: 'GET',
    path: '/merchant/{merchant_id}/status',
    tags: ['merchant_status'],
    summary: 'Get merchant status',
    description: 'Get the approval status of a merchant, including any pending reasons.',
    successDescription: 'The request has succeeded.',
  })
  .input(type({ merchant_id: type('string').and(/^\d+$/) }))
  .output(MerchantStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
