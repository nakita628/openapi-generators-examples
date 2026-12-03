import { os } from '@orpc/server'
import { type } from 'arktype'

export const getProductFieldsJson = os
  .route({
    method: 'GET',
    path: '/product.fields.json',
    tags: ['product'],
    description: 'Retrieve all available fields for product item in store.',
    successDescription: 'successful operation',
  })
  .output(
    type({ 'result?': type({}), 'return_code?': 'number.integer', 'return_message?': 'string' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
