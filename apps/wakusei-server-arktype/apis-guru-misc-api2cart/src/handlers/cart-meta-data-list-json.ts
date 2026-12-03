import { os } from '@orpc/server'
import { type } from 'arktype'
import { ModelResponseCartMetaDataListSchema } from '../components'

export const getCartMetaDataListJson = os
  .route({
    method: 'GET',
    path: '/cart.meta_data.list.json',
    tags: ['cart'],
    description: 'Get entity meta data',
    successDescription: 'successful operation',
  })
  .input(
    type({
      entity_id: type('string'),
      'entity?': type('string'),
      'store_id?': type('string'),
      'key?': type('string'),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_cursor?': type('string'),
      'params?': type('string'),
      'response_fields?': type('string'),
      'exclude?': type('string'),
    }),
  )
  .output(ModelResponseCartMetaDataListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
