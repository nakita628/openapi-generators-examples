import { os } from '@orpc/server'
import * as v from 'valibot'

export const getProductFindJson = os
  .route({
    method: 'GET',
    path: '/product.find.json',
    tags: ['product'],
    description: 'Search product in store catalog. "Apple" is specified here by default.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      find_value: v.string(),
      find_where: v.optional(v.optional(v.string(), 'name')),
      find_params: v.optional(v.optional(v.string(), 'whole_words')),
      find_what: v.optional(v.optional(v.string(), 'product')),
      lang_id: v.optional(v.string()),
      store_id: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: v.partial(
          v.object({
            product: v.array(
              v.partial(
                v.object({
                  description: v.string(),
                  id: v.string(),
                  name: v.string(),
                  price: v.number(),
                }),
              ),
            ),
          }),
        ),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
