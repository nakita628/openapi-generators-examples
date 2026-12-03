import { os } from '@orpc/server'
import * as v from 'valibot'
import { EmailTokenSchema, PasswordSchema } from '../components'

export const postSetpassword = os
  .route({
    method: 'POST',
    path: '/setpassword/',
    tags: ['Password Reset'],
    summary: 'Reset password after asking for a reset (with the token sent by email).\n',
    successDescription: 'Success',
  })
  .input(
    v.object({
      confpassword: v.intersect([
        v.pipe(v.any(), v.description('New user password (confirmation)')),
        PasswordSchema,
      ]),
      password: v.intersect([v.pipe(v.any(), v.description('New user password')), PasswordSchema]),
      token: EmailTokenSchema,
    }),
  )
  .output(v.partial(v.object({ message: v.pipe(v.string(), v.description('Message')) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
