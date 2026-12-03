import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      confpassword: type(type('unknown').describe('New user password (confirmation)')).and(
        PasswordSchema,
      ),
      password: type(type('unknown').describe('New user password')).and(PasswordSchema),
      token: EmailTokenSchema,
    }),
  )
  .output(type({ 'message?': type('string').describe('Message') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
