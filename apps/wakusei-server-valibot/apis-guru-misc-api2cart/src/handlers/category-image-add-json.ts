import { os } from '@orpc/server'
import * as v from 'valibot'

export const postCategoryImageAddJson = os
  .route({
    method: 'POST',
    path: '/category.image.add.json',
    tags: ['category'],
    description: 'Add image to category',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      category_id: v.string(),
      image_name: v.string(),
      url: v.string(),
      label: v.optional(v.string()),
      mime: v.optional(v.string()),
      type: v.picklist(['base', 'thumbnail']),
      position: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      store_id: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ image_path: v.string() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
