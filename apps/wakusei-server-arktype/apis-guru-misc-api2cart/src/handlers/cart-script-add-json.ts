import { os } from '@orpc/server'
import { type } from 'arktype'

export const postCartScriptAddJson = os
  .route({
    method: 'POST',
    path: '/cart.script.add.json',
    tags: ['cart'],
    description: 'Add new script to the storefront',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'name?': type('string'),
      'description?': type('string'),
      'html?': type('string'),
      'src?': type('string'),
      'load_method?': type('string'),
      'scope?': type('string'),
      'store_id?': type('string'),
    }),
  )
  .output(
    type({
      'result?': type({ 'script_id?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
