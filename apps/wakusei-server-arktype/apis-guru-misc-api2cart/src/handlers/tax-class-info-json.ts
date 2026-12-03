import { os } from '@orpc/server'
import { type } from 'arktype'
import { TaxClassSchema } from '../components'

export const getTaxClassInfoJson = os
  .route({
    method: 'GET',
    path: '/tax.class.info.json',
    tags: ['tax'],
    description: 'Get info about tax',
    successDescription: 'successful operation',
  })
  .input(
    type({
      tax_class_id: type('string'),
      'store_id?': type('string'),
      'lang_id?': type('string'),
      'params?': type('string'),
      'response_fields?': type('string'),
      'exclude?': type('string'),
    }),
  )
  .output(
    type({
      'result?': TaxClassSchema,
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
