import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('Applicable only if `type` is with regards to an email address.\n'),
        ),
        phone: v.pipe(
          v.string(),
          v.description('Applicable only if `type` is with regards to an phone number.\n'),
        ),
        type: v.picklist(['signup', 'email_change', 'sms', 'phone_change']),
        gotrue_meta_security: GoTrueSecuritySchema,
      }),
    ),
  )
  .output(
    v.partial(
      v.object({
        message_id: v.pipe(
          v.string(),
          v.description(
            'Unique ID of the message as reported by the SMS sending provider. Useful for tracking deliverability problems.',
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
