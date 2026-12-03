import { os } from '@orpc/server'
import * as z from 'zod'

export const getCategoryFindJson = os
  .route({
    method: 'GET',
    path: '/category.find.json',
    tags: ['category'],
    description: 'Search category in store. "Laptop" is specified here by default.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      find_value: z.string(),
      find_where: z.string().default('name').exactOptional(),
      find_params: z.string().default('whole_words').exactOptional(),
      store_id: z.string().exactOptional(),
      lang_id: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z
        .object({
          category: z
            .array(
              z.object({
                description: z.string().exactOptional(),
                id: z.string().exactOptional(),
                name: z.string().exactOptional(),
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
