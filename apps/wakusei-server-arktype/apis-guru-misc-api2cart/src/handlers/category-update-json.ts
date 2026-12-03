import { os } from '@orpc/server'
import { type } from 'arktype'

export const putCategoryUpdateJson = os
  .route({
    method: 'PUT',
    path: '/category.update.json',
    tags: ['category'],
    description: 'Update category in store',
    successDescription: 'successful operation',
  })
  .input(
    type({
      id: type('string'),
      'name?': type('string'),
      'parent_id?': type('string'),
      'stores_ids?': type('string'),
      'avail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_order?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'modified_time?': type('string'),
      'description?': type('string'),
      'meta_title?': type('string'),
      'meta_description?': type('string'),
      'meta_keywords?': type('string'),
      'seo_url?': type('string'),
      'lang_id?': type('string'),
      'store_id?': type('string'),
    }),
  )
  .output(
    type({
      'result?': type({ 'updated_items?': 'number.integer' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
