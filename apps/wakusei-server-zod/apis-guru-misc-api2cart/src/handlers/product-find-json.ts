import { os } from '@orpc/server'
import * as z from 'zod'

export const getProductFindJson = os
  .route({
    method: 'GET',
    path: '/product.find.json',
    tags: ['product'],
    description: 'Search product in store catalog. "Apple" is specified here by default.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      find_value: z.string(),
      find_where: z.string().default('name').exactOptional(),
      find_params: z.string().default('whole_words').exactOptional(),
      find_what: z.string().default('product').exactOptional(),
      lang_id: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z
        .object({
          product: z
            .array(
              z.object({
                description: z.string().exactOptional(),
                id: z.string().exactOptional(),
                name: z.string().exactOptional(),
                price: z.number().exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
