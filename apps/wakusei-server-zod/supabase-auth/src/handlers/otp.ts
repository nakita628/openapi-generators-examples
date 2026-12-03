import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      email: z.email().exactOptional(),
      phone: z.string().exactOptional(),
      channel: z.enum(['sms', 'whatsapp']).exactOptional(),
      create_user: z.boolean().exactOptional(),
      data: z.object({}).exactOptional(),
      code_challenge_method: z.enum(['s256', 'plain']).exactOptional(),
      code_challenge: z.string().exactOptional(),
      gotrue_meta_security: GoTrueSecuritySchema.exactOptional(),
    }),
  )
  .output(
    z.object({
      message_id: z
        .string()
        .meta({
          description:
            'Unique ID of the message as reported by the SMS sending provider. Useful for tracking deliverability problems.',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
