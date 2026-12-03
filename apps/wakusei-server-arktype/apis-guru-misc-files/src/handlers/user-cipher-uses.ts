import { os } from '@orpc/server'
import { type } from 'arktype'
import { UserCipherUseEntitySchema } from '../components'

export const getUserCipherUses = os
  .route({
    method: 'GET',
    path: '/user_cipher_uses',
    tags: ['user_cipher_uses'],
    summary: 'List User Cipher Uses',
    description: 'List User Cipher Uses',
    successDescription: 'A list of UserCipherUses objects.',
  })
  .input(
    type({
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(UserCipherUseEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
