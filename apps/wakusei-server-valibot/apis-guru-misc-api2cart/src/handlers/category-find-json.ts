import { os } from '@orpc/server'
import * as v from 'valibot'

export const getCategoryFindJson = os
  .route({
    method: 'GET',
    path: '/category.find.json',
    tags: ['category'],
    description: 'Search category in store. "Laptop" is specified here by default.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      find_value: v.string(),
      find_where: v.optional(v.optional(v.string(), 'name')),
      find_params: v.optional(v.optional(v.string(), 'whole_words')),
      store_id: v.optional(v.string()),
      lang_id: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: v.partial(
          v.object({
            category: v.array(
              v.partial(v.object({ description: v.string(), id: v.string(), name: v.string() })),
            ),
          }),
        ),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
