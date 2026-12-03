import { os } from '@orpc/server'
import { type } from 'arktype'

export const postPasswordResetConfirm = os
  .route({
    method: 'POST',
    path: '/password_reset_confirm/',
    tags: ['password_reset_confirm'],
    successStatus: 201,
  })
  .input(
    type({
      'format?': type("'json' | 'xlsx'"),
      new_password1: type('string'),
      new_password2: type('string'),
      token: type('string'),
      uidb64: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
