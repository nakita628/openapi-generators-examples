import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      login: type('string'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
    type({
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      user_token: type('string').describe('User verification token'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
