import { os } from '@orpc/server'
import { type } from 'arktype'
import { UserSchema } from '../components'

export const getUserList = os
  .route({
    method: 'GET',
    path: '/user/list',
    summary: 'List users (admin only)',
    successDescription: 'User list (sensitive columns are never returned)',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 500'),
    }),
  )
  .output(type(UserSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
