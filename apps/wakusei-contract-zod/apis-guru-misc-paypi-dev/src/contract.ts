import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  postCheckCode: oc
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
    .output(
      z.object({ message: z.string().exactOptional(), success: z.boolean().exactOptional() }),
    ),
  postSendCode: oc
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
    ),
}
