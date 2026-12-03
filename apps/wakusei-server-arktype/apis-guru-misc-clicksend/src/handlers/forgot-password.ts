import { os } from '@orpc/server'
import { type } from 'arktype'

export const putForgotPassword = os
  .route({
    method: 'PUT',
    path: '/forgot-password',
    tags: ['Forgot Account'],
    summary: 'Forgot Password',
  })
  .input(type({ username: type('string').describe('Your username.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putForgotPasswordVerify = os
  .route({
    method: 'PUT',
    path: '/forgot-password/verify',
    tags: ['Forgot Account'],
    summary: 'Verify Forgot Password',
  })
  .input(
    type({
      activation_token: type('string').describe('Your email activation token.'),
      password: type('string').describe('Your new password.'),
      subaccount_id: type('number').describe('Your subaccount id.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
