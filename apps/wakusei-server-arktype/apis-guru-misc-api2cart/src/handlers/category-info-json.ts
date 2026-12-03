import { os } from '@orpc/server'
import { type } from 'arktype'
import { CategorySchema } from '../components'

export const getCategoryInfoJson = os
  .route({
    method: 'GET',
    path: '/category.info.json',
    tags: ['category'],
    description: 'Get category info about category ID*** or specify other category ID.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      id: type('string'),
      'params?': type('string'),
      'response_fields?': type('string'),
      'exclude?': type('string'),
      'store_id?': type('string'),
      'lang_id?': type('string'),
    }),
  )
  .output(
    type({
      'result?': CategorySchema,
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
