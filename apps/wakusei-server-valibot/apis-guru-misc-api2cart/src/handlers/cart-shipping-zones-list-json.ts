import { os } from '@orpc/server'
import * as v from 'valibot'
import { CartShippingZoneSchema } from '../components'

export const getCartShippingZonesListJson = os
  .route({
    method: 'GET',
    path: '/cart.shipping_zones.list.json',
    tags: ['cart'],
    description: 'Get list of shipping zones',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      store_id: v.optional(v.string()),
      start: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      params: v.optional(v.optional(v.string(), 'id,name,enabled')),
      response_fields: v.optional(v.string()),
      exclude: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: CartShippingZoneSchema,
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
