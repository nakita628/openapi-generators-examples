import { os } from '@orpc/server'
import * as v from 'valibot'
import { BasketLiveShippingServiceSchema } from '../components'

export const getBasketLiveShippingServiceListJson = os
  .route({
    method: 'GET',
    path: '/basket.live_shipping_service.list.json',
    tags: ['basket'],
    description: 'Retrieve a list of live shipping rate services. (Beta)',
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
    }),
  )
  .output(
    v.partial(
      v.object({
        result: v.partial(
          v.object({ live_shipping_services: v.array(BasketLiveShippingServiceSchema) }),
        ),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
