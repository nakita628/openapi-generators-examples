import { os } from '@orpc/server'
import * as z from 'zod'

export const postSendCode = os
  .route({
    method: 'POST',
    path: '/sendCode',
    summary: 'Send verification code',
    description:
      "This request send's a code to the given email address, which should be returned to check it is correct.",
    successDescription: 'Success - Email sent',
  })
  .input(z.object({ email: z.string().exactOptional() }))
  .output(
    z.object({
      message: z.boolean().exactOptional(),
      success: z.boolean().default(true).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
