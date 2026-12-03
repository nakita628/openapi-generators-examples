import { os } from '@orpc/server'
import * as z from 'zod'

export const postCategoryImageAddJson = os
  .route({
    method: 'POST',
    path: '/category.image.add.json',
    tags: ['category'],
    description: 'Add image to category',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      category_id: z.string(),
      image_name: z.string(),
      url: z.string(),
      label: z.string().exactOptional(),
      mime: z.string().exactOptional(),
      type: z.enum(['base', 'thumbnail']),
      position: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      store_id: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z.object({ image_path: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
