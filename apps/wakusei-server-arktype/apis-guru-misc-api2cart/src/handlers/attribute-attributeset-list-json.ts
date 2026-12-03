import { os } from '@orpc/server'
import { type } from 'arktype'
import { StoreAttributeGroupSchema } from '../components'

export const getAttributeAttributesetListJson = os
  .route({
    method: 'GET',
    path: '/attribute.attributeset.list.json',
    tags: ['attribute'],
    description: 'Get attribute_set list',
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
      'params?': type('string'),
      'exclude?': type('string'),
      'response_fields?': type('string'),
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
