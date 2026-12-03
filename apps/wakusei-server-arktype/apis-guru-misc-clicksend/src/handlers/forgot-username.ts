import { os } from '@orpc/server'
import { type } from 'arktype'

export const putForgotUsername = os
  .route({
    method: 'PUT',
    path: '/forgot-username',
    tags: ['Forgot Account'],
    summary: 'Forgot Username',
  })
  .input(
    type({
      'country?': type('string').describe(
        'Your country. Used to format phone number. This is required if phone_number is not in international-format.',
      ),
      'email?': type('string').describe(
        'Your email. This is required if phone_number is not present.',
      ),
      'phone_number?': type('number').describe(
        'Your phone number. This is required if email is not present.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
