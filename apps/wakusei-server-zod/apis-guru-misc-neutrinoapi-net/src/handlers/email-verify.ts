import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({ email: z.string(), 'fix-typos': z.stringbool().default(false).exactOptional() }),
  )
  .output(EmailVerifyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
