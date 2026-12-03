import { os } from '@orpc/server'
import * as z from 'zod'

export const getCategoryCountJson = os
  .route({
    method: 'GET',
    path: '/category.count.json',
    tags: ['category'],
    description: 'Count categories in store.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      parent_id: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
      lang_id: z.string().exactOptional(),
      created_from: z.string().exactOptional(),
      created_to: z.string().exactOptional(),
      modified_from: z.string().exactOptional(),
      modified_to: z.string().exactOptional(),
      avail: z.stringbool().default(true).exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z.object({ categories_count: z.int().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
