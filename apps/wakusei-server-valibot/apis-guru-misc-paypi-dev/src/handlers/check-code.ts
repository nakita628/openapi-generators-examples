import { os } from '@orpc/server'
import * as v from 'valibot'

export const postCheckCode = os
  .route({
    method: 'POST',
    path: '/checkCode',
    summary: 'Check verification code',
    description:
      "Checks the user's emailed code is valid. \nIf this returns success=true, you can safely assume the user you are interacting with is the owner of that email address.\n",
    successDescription:
      'If success is true, the user has given the correct code. If not the code is incorrect. \\\nCheck the message for more information\n',
  })
  .input(
    v.object({
      code: v.optional(v.string(), '123456'),
      email: v.optional(v.string(), 'test@test.com'),
    }),
  )
  .output(v.partial(v.object({ message: v.string(), success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
