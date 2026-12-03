import { os } from '@orpc/server'
import * as v from 'valibot'
import { EmailVerifyResponseSchema } from '../components'

export const getEmailVerify = os
  .route({
    method: 'GET',
    path: '/email-verify',
    tags: ['Security and Networking'],
    summary: 'Email Verify',
    description: 'SMTP based email address verification',
  })
  .input(
    v.object({
      email: v.string(),
      'fix-typos': v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(EmailVerifyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
