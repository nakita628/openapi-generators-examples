import { os } from '@orpc/server'
import { type } from 'arktype'
import { StoreAttributeGroupSchema } from '../components'

export const getAttributeGroupListJson = os
  .route({
    method: 'GET',
    path: '/attribute.group.list.json',
    tags: ['attribute'],
    description: 'Get attribute group list',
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
      'lang_id?': type('string'),
      'params?': type('string'),
      'exclude?': type('string'),
      'response_fields?': type('string'),
      'attribute_set_id?': type('string'),
    }),
  )
  .output(
    type({
      'result?': type(StoreAttributeGroupSchema).array(),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
