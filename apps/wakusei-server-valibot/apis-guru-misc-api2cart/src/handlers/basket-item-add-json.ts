import { os } from '@orpc/server'
import * as v from 'valibot'

export const postBasketItemAddJson = os
  .route({
    method: 'POST',
    path: '/basket.item.add.json',
    tags: ['basket'],
    description: 'Add item to basket',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      customer_id: v.string(),
      product_id: v.string(),
      variant_id: v.optional(v.string()),
      quantity: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      store_id: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ added: v.boolean() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
