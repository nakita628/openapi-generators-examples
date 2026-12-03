import { os } from '@orpc/server'
import * as z from 'zod'
import { PasswordSchema, UserSchema } from '../components'

export const getProfile = os
  .route({
    method: 'GET',
    path: '/profile/',
    tags: ['Users'],
    summary: 'User data',
    successDescription: 'User object',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      length: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      ordering: z
        .string()
        .meta({ examples: ['-changed'] })
        .exactOptional(),
      search: z.string().exactOptional(),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProfileChangePassword = os
  .route({
    method: 'POST',
    path: '/profile/change_password/',
    tags: ['Users'],
    summary: 'Change user password',
    description:
      'Our password policy requires a minimum password length of 10 chars with\nat least one symbol or number.\n',
    successDescription: 'Success',
  })
  .input(
    z.object({
      confpassword: z.intersection(
        z.any().meta({ description: 'New user password (confirmation)' }),
        PasswordSchema,
      ),
      current_password: z.intersection(
        z.any().meta({ description: 'Current user password' }),
        PasswordSchema,
      ),
      password: z.intersection(z.any().meta({ description: 'New user password' }), PasswordSchema),
    }),
  )
  .output(z.object({ message: z.string().meta({ description: 'Message' }).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
