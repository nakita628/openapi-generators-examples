import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      email: type('string'),
      'fix-typos?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(EmailVerifyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
