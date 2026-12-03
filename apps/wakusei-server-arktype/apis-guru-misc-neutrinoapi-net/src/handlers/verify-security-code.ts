import { os } from '@orpc/server'
import { type } from 'arktype'
import { VerifySecurityCodeResponseSchema } from '../components'

export const getVerifySecurityCode = os
  .route({
    method: 'GET',
    path: '/verify-security-code',
    tags: ['Telephony'],
    summary: 'Verify Security Code',
    description: 'Check if a security code sent via SMS Verify or Phone Verify is valid',
  })
  .input(type({ 'security-code': type('string'), 'limit-by?': type('string') }))
  .output(VerifySecurityCodeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
