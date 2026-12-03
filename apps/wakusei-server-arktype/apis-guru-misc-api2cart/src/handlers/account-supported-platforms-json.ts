import { os } from '@orpc/server'
import { type } from 'arktype'

export const getAccountSupportedPlatformsJson = os
  .route({
    method: 'GET',
    path: '/account.supported_platforms.json',
    tags: ['account'],
    description: 'Get list of supported platforms',
    successDescription: 'successful operation',
  })
  .output(
    type({
      'result?': type({
        'supported_platforms?': type(
          type({
            'cart_id?': 'string',
            'cart_method?': 'string',
            'cart_name?': 'string',
            'cart_versions?': 'string',
            'params?': type({
              'additional?': type(type({ 'description?': 'string', 'name?': 'string' })).array(),
              'required?': type(
                type(type({ 'description?': 'string', 'name?': 'string' })).array(),
              ).array(),
            }),
          }),
        ).array(),
      }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
