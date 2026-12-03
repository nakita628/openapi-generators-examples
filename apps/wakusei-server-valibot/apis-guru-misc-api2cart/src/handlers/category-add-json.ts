import { os } from '@orpc/server'
import * as v from 'valibot'

export const postCategoryAddJson = os
  .route({
    method: 'POST',
    path: '/category.add.json',
    tags: ['category'],
    description: 'Add new category in store',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      name: v.string(),
      parent_id: v.optional(v.string()),
      stores_ids: v.optional(v.optional(v.string(), '0')),
      store_id: v.optional(v.string()),
      lang_id: v.optional(v.string()),
      avail: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      sort_order: v.optional(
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
      created_time: v.optional(v.string()),
      modified_time: v.optional(v.string()),
      description: v.optional(v.string()),
      meta_title: v.optional(v.string()),
      meta_description: v.optional(v.string()),
      meta_keywords: v.optional(v.string()),
      seo_url: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ category_id: v.string() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
