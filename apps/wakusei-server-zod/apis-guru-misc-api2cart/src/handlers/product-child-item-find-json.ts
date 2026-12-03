import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      find_value: z.string(),
      find_where: z.string().default('name').exactOptional(),
      find_params: z.string().default('whole_words').exactOptional(),
      store_id: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z.object({ children: z.any().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
