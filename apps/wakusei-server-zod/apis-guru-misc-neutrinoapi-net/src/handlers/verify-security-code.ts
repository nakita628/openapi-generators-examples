import { os } from '@orpc/server'
import * as z from 'zod'
import { VerifySecurityCodeResponseSchema } from '../components'

export const getVerifySecurityCode = os
  .route({
    method: 'GET',
    path: '/verify-security-code',
    tags: ['Telephony'],
    summary: 'Verify Security Code',
    description: 'Check if a security code sent via SMS Verify or Phone Verify is valid',
  })
  .input(z.object({ 'security-code': z.string(), 'limit-by': z.string().exactOptional() }))
  .output(VerifySecurityCodeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
