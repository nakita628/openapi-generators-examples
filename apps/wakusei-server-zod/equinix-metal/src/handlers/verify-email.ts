import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      login: z.string(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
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
    z.object({
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      user_token: z.string().meta({ description: 'User verification token', writeOnly: true }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
