import { os } from '@orpc/server'
import * as v from 'valibot'
import { ProductSchema } from '../components'

export const getProductInfoJson = os
  .route({
    method: 'GET',
    path: '/product.info.json',
    tags: ['product'],
    description: 'Get product info about product ID *** or specify other product ID.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      id: v.string(),
      params: v.optional(v.optional(v.string(), 'id,name,description,price,categories_ids')),
      response_fields: v.optional(v.string()),
      exclude: v.optional(v.string()),
      store_id: v.optional(v.string()),
      lang_id: v.optional(v.string()),
      currency_id: v.optional(v.string()),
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
  .output(
    v.partial(
      v.object({
        result: ProductSchema,
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
