import { os } from '@orpc/server'
import * as z from 'zod'

export const putCategoryUpdateJson = os
  .route({
    method: 'PUT',
    path: '/category.update.json',
    tags: ['category'],
    description: 'Update category in store',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      id: z.string(),
      name: z.string().exactOptional(),
      parent_id: z.string().exactOptional(),
      stores_ids: z.string().default('0').exactOptional(),
      avail: z.stringbool().exactOptional(),
      sort_order: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      modified_time: z.string().exactOptional(),
      description: z.string().exactOptional(),
      meta_title: z.string().exactOptional(),
      meta_description: z.string().exactOptional(),
      meta_keywords: z.string().exactOptional(),
      seo_url: z.string().exactOptional(),
      lang_id: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z.object({ updated_items: z.int().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
