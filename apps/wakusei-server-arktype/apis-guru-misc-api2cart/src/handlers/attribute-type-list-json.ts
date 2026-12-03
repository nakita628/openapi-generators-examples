import { os } from '@orpc/server'
import { type } from 'arktype'

export const getAttributeTypeListJson = os
  .route({
    method: 'GET',
    path: '/attribute.type.list.json',
    tags: ['attribute'],
    description: 'Get list of supported attributes types',
    successDescription: 'successful operation',
  })
  .output(
    type({
      'result?': type({ 'attribute_type?': 'string[]' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
