import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ merchant_id: v.pipe(v.string(), v.regex(/^\d+$/)) }))
  .output(MerchantStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
