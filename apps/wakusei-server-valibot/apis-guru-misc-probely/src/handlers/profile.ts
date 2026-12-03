import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      length: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      ordering: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-changed'] }))),
      search: v.optional(v.string()),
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
    v.object({
      confpassword: v.intersect([
        v.pipe(v.any(), v.description('New user password (confirmation)')),
        PasswordSchema,
      ]),
      current_password: v.intersect([
        v.pipe(v.any(), v.description('Current user password')),
        PasswordSchema,
      ]),
      password: v.intersect([v.pipe(v.any(), v.description('New user password')), PasswordSchema]),
    }),
  )
  .output(v.partial(v.object({ message: v.pipe(v.string(), v.description('Message')) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
