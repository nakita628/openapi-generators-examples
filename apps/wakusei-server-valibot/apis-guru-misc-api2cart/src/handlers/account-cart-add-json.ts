import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        result: v.partial(v.object({ store_key: v.string() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
