import { os } from '@orpc/server'
import { SMSVerifyResponseSchema } from '../components'

export const postSmsVerify = os
  .route({
    method: 'POST',
    path: '/sms-verify',
    tags: ['Telephony'],
    summary: 'SMS Verify',
    description: 'Send a unique security code to any mobile device via SMS',
  })
  .output(SMSVerifyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
