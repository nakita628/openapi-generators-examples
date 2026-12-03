import { os } from '@orpc/server'
import * as v from 'valibot'
import { GoTrueSecuritySchema } from '../components'

export const postOtp = os
  .route({
    method: 'POST',
    path: '/otp',
    tags: ['auth'],
    summary: 'Authenticate a user by sending them a One-Time Password over email or SMS.',
    successDescription:
      'A One-Time Password was sent to the email or phone. To obfuscate whether such an address or number already exists in the system this response is sent in both cases.',
  })
  .input(
    v.partial(
      v.object({
        email: v.pipe(v.string(), v.email()),
        phone: v.string(),
        channel: v.picklist(['sms', 'whatsapp']),
        create_user: v.boolean(),
        data: v.object({}),
        code_challenge_method: v.picklist(['s256', 'plain']),
        code_challenge: v.string(),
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
