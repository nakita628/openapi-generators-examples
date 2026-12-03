import { os } from '@orpc/server'
import * as v from 'valibot'

export const getCartConfigJson = os
  .route({
    method: 'GET',
    path: '/cart.config.json',
    tags: ['cart'],
    description: 'Get list of cart configs',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      params: v.optional(v.optional(v.string(), 'store_name,store_url,db_prefix')),
      exclude: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: v.partial(
          v.object({ db_prefix: v.string(), store_name: v.string(), store_url: v.string() }),
        ),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
