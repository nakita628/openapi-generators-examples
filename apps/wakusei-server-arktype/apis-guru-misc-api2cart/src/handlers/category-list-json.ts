import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_cursor?': type('string'),
      'parent_id?': type('string'),
      'params?': type('string'),
      'response_fields?': type('string'),
      'exclude?': type('string'),
      'store_id?': type('string'),
      'lang_id?': type('string'),
      'created_from?': type('string'),
      'created_to?': type('string'),
      'modified_from?': type('string'),
      'modified_to?': type('string'),
      'avail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(ModelResponseCategoryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
