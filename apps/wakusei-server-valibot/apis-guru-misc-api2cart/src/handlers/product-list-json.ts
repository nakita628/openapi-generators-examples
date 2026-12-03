import { os } from '@orpc/server'
import * as v from 'valibot'
import { ModelResponseProductListSchema } from '../components'

export const getProductListJson = os
  .route({
    method: 'GET',
    path: '/product.list.json',
    tags: ['product'],
    description: 'Get list of products from your store. Returns 10 products by default.',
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
      params: v.optional(v.optional(v.string(), 'id,name,description,price,categories_ids')),
      response_fields: v.optional(v.string()),
      exclude: v.optional(v.string()),
      category_id: v.optional(v.string()),
      created_from: v.optional(v.string()),
      created_to: v.optional(v.string()),
      modified_from: v.optional(v.string()),
      modified_to: v.optional(v.string()),
      avail_view: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      avail_sale: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      store_id: v.optional(v.string()),
      lang_id: v.optional(v.string()),
      currency_id: v.optional(v.string()),
      product_ids: v.optional(v.string()),
      since_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      sort_by: v.optional(v.optional(v.string(), 'id')),
      sort_direction: v.optional(v.optional(v.string(), 'asc')),
      sku: v.optional(v.string()),
      disable_cache: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      brand_name: v.optional(v.string()),
      product_attributes: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      status: v.optional(v.string()),
      type: v.optional(v.string()),
    }),
  )
  .output(ModelResponseProductListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
