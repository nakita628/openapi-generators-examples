import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page_cursor: z.string().exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      params: z.string().default('force_all').exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
      created_from: z.string().exactOptional(),
      created_to: z.string().exactOptional(),
      modified_from: z.string().exactOptional(),
      modified_to: z.string().exactOptional(),
      product_id: z.string().exactOptional(),
      product_ids: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
      lang_id: z.string().exactOptional(),
      currency_id: z.string().exactOptional(),
      avail_sale: z.stringbool().exactOptional(),
      report_request_id: z.string().exactOptional(),
      disable_report_cache: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(ModelResponseProductChildItemListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
