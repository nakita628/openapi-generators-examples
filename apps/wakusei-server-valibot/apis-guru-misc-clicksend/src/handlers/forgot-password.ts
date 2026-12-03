import { os } from '@orpc/server'
import * as v from 'valibot'

export const putForgotPassword = os
  .route({
    method: 'PUT',
    path: '/forgot-password',
    tags: ['Forgot Account'],
    summary: 'Forgot Password',
  })
  .input(
    v.pipe(
      v.object({ username: v.pipe(v.string(), v.description('Your username.')) }),
      v.metadata({ examples: [{ username: '0F6pKiiuca' }] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putForgotPasswordVerify = os
  .route({
    method: 'PUT',
    path: '/forgot-password/verify',
    tags: ['Forgot Account'],
    summary: 'Verify Forgot Password',
  })
  .input(
    v.pipe(
      v.object({
        activation_token: v.pipe(v.string(), v.description('Your email activation token.')),
        password: v.pipe(v.string(), v.description('Your new password.')),
        subaccount_id: v.pipe(v.number(), v.description('Your subaccount id.')),
      }),
      v.metadata({
        examples: [
          {
            activation_token: '9C648BAD-EB7F-4E7E-96BC-B433140C4F1F',
            password: '0F6pKiiuca',
            subaccount_id: 54,
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
