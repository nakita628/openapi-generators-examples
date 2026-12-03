import { os } from '@orpc/server'
import * as z from 'zod'

export const getProductCountJson = os
  .route({
    method: 'GET',
    path: '/product.count.json',
    tags: ['product'],
    description: 'Count products in store.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      category_id: z.string().exactOptional(),
      created_from: z.string().exactOptional(),
      created_to: z.string().exactOptional(),
      modified_from: z.string().exactOptional(),
      modified_to: z.string().exactOptional(),
      avail_view: z.stringbool().exactOptional(),
      avail_sale: z.stringbool().exactOptional(),
      store_id: z.string().exactOptional(),
      lang_id: z.string().exactOptional(),
      product_ids: z.string().exactOptional(),
      report_request_id: z.string().exactOptional(),
      disable_report_cache: z.stringbool().default(false).exactOptional(),
      brand_name: z.string().exactOptional(),
      product_attributes: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      status: z.string().exactOptional(),
      type: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z.object({ products_count: z.int().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
