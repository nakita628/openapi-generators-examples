import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      code: z.string().default('123456').exactOptional(),
      email: z.string().default('test@test.com').exactOptional(),
    }),
  )
  .output(z.object({ message: z.string().exactOptional(), success: z.boolean().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
