import { os } from '@orpc/server'
import { type } from 'arktype'

export const postPasswordChange = os
  .route({
    method: 'POST',
    path: '/password_change/',
    tags: ['password_change'],
    successStatus: 201,
  })
  .input(
    type({
      'format?': type("'json' | 'xlsx'"),
      new_password1: type('string'),
      new_password2: type('string'),
      old_password: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
