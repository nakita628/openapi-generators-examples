import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      start: v.optional(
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
      count: v.optional(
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
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      page_cursor: v.optional(v.string()),
      parent_id: v.optional(v.string()),
      params: v.optional(v.optional(v.string(), 'id,parent_id,name,description')),
      response_fields: v.optional(v.string()),
      exclude: v.optional(v.string()),
      store_id: v.optional(v.string()),
      lang_id: v.optional(v.string()),
      created_from: v.optional(v.string()),
      created_to: v.optional(v.string()),
      modified_from: v.optional(v.string()),
      modified_to: v.optional(v.string()),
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
    }),
  )
  .output(ModelResponseCategoryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
