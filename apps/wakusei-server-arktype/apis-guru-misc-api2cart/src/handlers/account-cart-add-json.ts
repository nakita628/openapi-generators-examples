import { os } from '@orpc/server'
import { type } from 'arktype'
import { AccountCartAddSchema } from '../components'

export const postAccountCartAddJson = os
  .route({
    method: 'POST',
    path: '/account.cart.add.json',
    tags: ['account'],
    description: 'Add store to the account',
    successDescription: 'successful operation',
  })
  .input(AccountCartAddSchema)
  .output(
    type({
      'result?': type({ 'store_key?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
