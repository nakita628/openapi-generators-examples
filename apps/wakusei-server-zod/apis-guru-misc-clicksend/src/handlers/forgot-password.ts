import { os } from '@orpc/server'
import * as z from 'zod'

export const putForgotPassword = os
  .route({
    method: 'PUT',
    path: '/forgot-password',
    tags: ['Forgot Account'],
    summary: 'Forgot Password',
  })
  .input(
    z
      .object({ username: z.string().meta({ description: 'Your username.' }) })
      .meta({ examples: [{ username: '0F6pKiiuca' }] }),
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
    z
      .object({
        activation_token: z.string().meta({ description: 'Your email activation token.' }),
        password: z.string().meta({ description: 'Your new password.' }),
        subaccount_id: z.number().meta({ description: 'Your subaccount id.' }),
      })
      .meta({
        examples: [
          {
            activation_token: '9C648BAD-EB7F-4E7E-96BC-B433140C4F1F',
            password: '0F6pKiiuca',
            subaccount_id: 54,
          },
        ],
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
