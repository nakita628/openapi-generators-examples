import { os } from '@orpc/server'
import * as v from 'valibot'

export const postVerifyEmail = os
  .route({
    method: 'POST',
    path: '/verify-email',
    tags: ['UserVerificationTokens'],
    summary: 'Create an email verification request',
    description: 'Creates an email verification request',
    successStatus: 201,
    successDescription: 'created',
  })
  .input(
    v.object({
      login: v.string(),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVerifyEmail = os
  .route({
    method: 'PUT',
    path: '/verify-email',
    tags: ['UserVerificationTokens'],
    summary: 'Verify a user using an email verification token',
    description: 'Consumes an email verification token and verifies the user associated with it.',
    successDescription: 'ok',
  })
  .input(
    v.object({
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      user_token: v.pipe(
        v.string(),
        v.description('User verification token'),
        v.metadata({ writeOnly: true }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
