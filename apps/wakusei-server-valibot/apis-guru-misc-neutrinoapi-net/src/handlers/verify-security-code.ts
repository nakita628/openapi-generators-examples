import { os } from '@orpc/server'
import * as v from 'valibot'
import { VerifySecurityCodeResponseSchema } from '../components'

export const getVerifySecurityCode = os
  .route({
    method: 'GET',
    path: '/verify-security-code',
    tags: ['Telephony'],
    summary: 'Verify Security Code',
    description: 'Check if a security code sent via SMS Verify or Phone Verify is valid',
  })
  .input(v.object({ 'security-code': v.string(), 'limit-by': v.optional(v.string()) }))
  .output(VerifySecurityCodeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
