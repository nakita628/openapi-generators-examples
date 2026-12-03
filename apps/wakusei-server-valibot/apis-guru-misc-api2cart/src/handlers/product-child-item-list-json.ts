import { os } from '@orpc/server'
import * as v from 'valibot'
import { ModelResponseProductChildItemListSchema } from '../components'

export const getProductChildItemListJson = os
  .route({
    method: 'GET',
    path: '/product.child_item.list.json',
    tags: ['product'],
    description: 'Get child items list of specific product(s).',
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
      params: v.optional(v.optional(v.string(), 'force_all')),
      response_fields: v.optional(v.string()),
      exclude: v.optional(v.string()),
      created_from: v.optional(v.string()),
      created_to: v.optional(v.string()),
      modified_from: v.optional(v.string()),
      modified_to: v.optional(v.string()),
      product_id: v.optional(v.string()),
      product_ids: v.optional(v.string()),
      store_id: v.optional(v.string()),
      lang_id: v.optional(v.string()),
      currency_id: v.optional(v.string()),
      avail_sale: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      report_request_id: v.optional(v.string()),
      disable_report_cache: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(ModelResponseProductChildItemListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
