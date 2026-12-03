import { os } from '@orpc/server'
import * as v from 'valibot'
import { BasketSchema } from '../components'

export const getBasketInfoJson = os
  .route({
    method: 'GET',
    path: '/basket.info.json',
    tags: ['basket'],
    description: 'Retrieve basket information.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      id: v.string(),
      store_id: v.optional(v.string()),
      params: v.optional(v.optional(v.string(), 'force_all')),
      exclude: v.optional(v.string()),
      response_fields: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: BasketSchema,
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
