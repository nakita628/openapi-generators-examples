import { os } from '@orpc/server'
import { type } from 'arktype'
import { GoTrueSecuritySchema } from '../components'

export const postResend = os
  .route({
    method: 'POST',
    path: '/resend',
    tags: ['auth'],
    summary: 'Resends a one-time password (OTP) through email or SMS.',
    description:
      'Allows a user to resend an existing signup, sms, email_change or phone_change OTP.\n',
    successDescription:
      'A One-Time Password was sent to the email or phone. To obfuscate whether such an address or number already exists in the system this response is sent in both cases.',
  })
  .input(
    type({
      'email?': type('string.email').describe(
        'Applicable only if `type` is with regards to an email address.\n',
      ),
      'phone?': type('string').describe(
        'Applicable only if `type` is with regards to an phone number.\n',
      ),
      'type?': "'signup' | 'email_change' | 'sms' | 'phone_change'",
      'gotrue_meta_security?': GoTrueSecuritySchema,
    }),
  )
  .output(
    type({
      'message_id?': type('string').describe(
        'Unique ID of the message as reported by the SMS sending provider. Useful for tracking deliverability problems.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
