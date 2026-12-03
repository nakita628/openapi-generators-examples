import { os } from '@orpc/server'
import { type } from 'arktype'

export const getProductCountJson = os
  .route({
    method: 'GET',
    path: '/product.count.json',
    tags: ['product'],
    description: 'Count products in store.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'category_id?': type('string'),
      'created_from?': type('string'),
      'created_to?': type('string'),
      'modified_from?': type('string'),
      'modified_to?': type('string'),
      'avail_view?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'avail_sale?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'store_id?': type('string'),
      'lang_id?': type('string'),
      'product_ids?': type('string'),
      'report_request_id?': type('string'),
      'disable_report_cache?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'brand_name?': type('string'),
      'product_attributes?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'status?': type('string'),
      'type?': type('string'),
    }),
  )
  .output(
    type({
      'result?': type({ 'products_count?': 'number.integer' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
