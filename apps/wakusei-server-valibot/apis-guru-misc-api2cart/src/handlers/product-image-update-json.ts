import { os } from '@orpc/server'
import * as v from 'valibot'

export const putProductImageUpdateJson = os
  .route({
    method: 'PUT',
    path: '/product.image.update.json',
    tags: ['product'],
    description: 'Update details of image',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      product_id: v.string(),
      image_name: v.optional(v.string()),
      type: v.optional(v.optional(v.string(), 'additional')),
      label: v.optional(v.string()),
      position: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      id: v.string(),
      store_id: v.optional(v.string()),
      lang_id: v.optional(v.string()),
      hidden: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ updated: v.string() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
