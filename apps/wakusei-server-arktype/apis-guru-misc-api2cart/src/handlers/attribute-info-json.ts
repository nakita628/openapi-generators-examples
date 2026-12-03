import { os } from '@orpc/server'
import { type } from 'arktype'
import { StoreAttributeSchema } from '../components'

export const getAttributeInfoJson = os
  .route({
    method: 'GET',
    path: '/attribute.info.json',
    tags: ['attribute'],
    description: 'Get attribute info',
    successDescription: 'successful operation',
  })
  .input(
    type({
      id: type('string'),
      'store_id?': type('string'),
      'lang_id?': type('string'),
      'params?': type('string'),
      'exclude?': type('string'),
      'response_fields?': type('string'),
    }),
  )
  .output(
    type({
      'result?': StoreAttributeSchema,
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
