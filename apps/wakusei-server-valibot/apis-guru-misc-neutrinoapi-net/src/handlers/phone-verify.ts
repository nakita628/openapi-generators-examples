import { os } from '@orpc/server'
import { PhoneVerifyResponseSchema } from '../components'

export const postPhoneVerify = os
  .route({
    method: 'POST',
    path: '/phone-verify',
    tags: ['Telephony'],
    summary: 'Phone Verify',
    description:
      'Make an automated call to any valid phone number and playback a unique security code',
  })
  .output(PhoneVerifyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
