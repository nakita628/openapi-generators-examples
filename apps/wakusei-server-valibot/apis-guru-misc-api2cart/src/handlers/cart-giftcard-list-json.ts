import { os } from '@orpc/server'
import * as v from 'valibot'
import { ModelResponseCartGiftCardListSchema } from '../components'

export const getCartGiftcardListJson = os
  .route({
    method: 'GET',
    path: '/cart.giftcard.list.json',
    tags: ['cart'],
    description: 'Get gift cards list.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      page_cursor: v.optional(v.string()),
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
      store_id: v.optional(v.string()),
      params: v.optional(v.optional(v.string(), 'id,code,name')),
      response_fields: v.optional(v.string()),
      exclude: v.optional(v.string()),
    }),
  )
  .output(ModelResponseCartGiftCardListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
