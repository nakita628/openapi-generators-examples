import { os } from '@orpc/server'
import * as v from 'valibot'
import { ModelResponseCartScriptListSchema } from '../components'

export const getCartScriptListJson = os
  .route({
    method: 'GET',
    path: '/cart.script.list.json',
    tags: ['cart'],
    description: 'Get scripts installed to the storefront',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      page_cursor: v.optional(v.string()),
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
      created_from: v.optional(v.string()),
      created_to: v.optional(v.string()),
      modified_from: v.optional(v.string()),
      modified_to: v.optional(v.string()),
      script_ids: v.optional(v.string()),
      store_id: v.optional(v.string()),
      params: v.optional(v.optional(v.string(), 'id,name,description')),
      response_fields: v.optional(v.string()),
      exclude: v.optional(v.string()),
    }),
  )
  .output(ModelResponseCartScriptListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
