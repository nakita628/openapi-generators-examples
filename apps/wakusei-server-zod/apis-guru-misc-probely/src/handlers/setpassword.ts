import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      confpassword: z.intersection(
        z.any().meta({ description: 'New user password (confirmation)' }),
        PasswordSchema,
      ),
      password: z.intersection(z.any().meta({ description: 'New user password' }), PasswordSchema),
      token: EmailTokenSchema,
    }),
  )
  .output(z.object({ message: z.string().meta({ description: 'Message' }).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
