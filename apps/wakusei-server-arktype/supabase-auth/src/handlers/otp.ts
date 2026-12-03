import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'email?': 'string.email',
      'phone?': 'string',
      'channel?': "'sms' | 'whatsapp'",
      'create_user?': 'boolean',
      'data?': type({}),
      'code_challenge_method?': "'s256' | 'plain'",
      'code_challenge?': 'string',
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
