import { os } from '@orpc/server'
import * as v from 'valibot'
import { UserSchema } from '../components'

export const getMe = os
  .route({
    method: 'GET',
    path: '/me',
    tags: ['Account'],
    summary: 'Get current user',
    description: 'Get current logged user, as `User` object',
    successDescription: 'Success',
  })
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMe = os
  .route({
    method: 'POST',
    path: '/me',
    tags: ['Account'],
    summary: 'Update current user',
    description: 'Update current user informations',
    successDescription: 'Success',
  })
  .input(
    v.object({
      civility: v.optional(v.string()),
      firstname: v.optional(v.string()),
      lastname: v.optional(v.string()),
      password: v.optional(v.string()),
      email: v.optional(v.pipe(v.string(), v.email())),
      image: v.optional(v.file()),
      metadata: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.any()),
            ),
          ),
        ),
      ),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
