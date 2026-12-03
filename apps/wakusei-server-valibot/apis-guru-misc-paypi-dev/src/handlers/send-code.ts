import { os } from '@orpc/server'
import * as v from 'valibot'

export const postSendCode = os
  .route({
    method: 'POST',
    path: '/sendCode',
    summary: 'Send verification code',
    description:
      "This request send's a code to the given email address, which should be returned to check it is correct.",
    successDescription: 'Success - Email sent',
  })
  .input(v.partial(v.object({ email: v.string() })))
  .output(v.object({ message: v.optional(v.boolean()), success: v.optional(v.boolean(), true) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
