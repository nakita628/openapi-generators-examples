import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      result: z.object({ store_key: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
