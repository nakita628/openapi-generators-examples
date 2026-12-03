import { os } from '@orpc/server'
import * as v from 'valibot'

export const getProductChildItemFindJson = os
  .route({
    method: 'GET',
    path: '/product.child_item.find.json',
    tags: ['product'],
    description:
      'Search product child item (bundled item or configurable product variant) in store catalog.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      find_value: v.string(),
      find_where: v.optional(v.optional(v.string(), 'name')),
      find_params: v.optional(v.optional(v.string(), 'whole_words')),
      store_id: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ children: v.any() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
