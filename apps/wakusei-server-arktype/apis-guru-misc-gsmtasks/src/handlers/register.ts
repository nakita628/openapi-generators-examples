import { os } from '@orpc/server'
import { type } from 'arktype'
import { RegistrationAccountSchema, RegistrationUserSchema } from '../components'

export const postRegister = os
  .route({ method: 'POST', path: '/register/', tags: ['register'], successStatus: 201 })
  .input(
    type({
      'format?': type("'json' | 'xlsx'"),
      account: RegistrationAccountSchema,
      token: type('string'),
      user: RegistrationUserSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
