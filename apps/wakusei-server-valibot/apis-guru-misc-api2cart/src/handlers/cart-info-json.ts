import { os } from '@orpc/server'
import * as v from 'valibot'
import { CartSchema } from '../components'

export const getCartInfoJson = os
  .route({
    method: 'GET',
    path: '/cart.info.json',
    tags: ['cart'],
    description: 'Get cart information',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      params: v.optional(v.optional(v.string(), 'store_name,store_url,db_prefix')),
      response_fields: v.optional(v.string()),
      exclude: v.optional(v.string()),
      store_id: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: CartSchema,
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
