import { os } from '@orpc/server'
import * as z from 'zod'
import { ModelResponseCategoryListSchema } from '../components'

export const getCategoryListJson = os
  .route({
    method: 'GET',
    path: '/category.list.json',
    tags: ['category'],
    description: 'Get list of categories from store.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      page_cursor: z.string().exactOptional(),
      parent_id: z.string().exactOptional(),
      params: z.string().default('id,parent_id,name,description').exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
      lang_id: z.string().exactOptional(),
      created_from: z.string().exactOptional(),
      created_to: z.string().exactOptional(),
      modified_from: z.string().exactOptional(),
      modified_to: z.string().exactOptional(),
      avail: z.stringbool().default(true).exactOptional(),
    }),
  )
  .output(ModelResponseCategoryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
