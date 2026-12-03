import { os } from '@orpc/server'
import { type } from 'arktype'

export const postBatch = os
  .route({
    method: 'POST',
    path: '/batch',
    tags: ['Batch'],
    successDescription: 'Return a list of operation responses.',
  })
  .input(
    type({
      'defaults?': type({
        'body?': type({ '[string]': 'unknown' }),
        'headers?': type({ '[string]': 'unknown' }),
        'method?': "'GET' | 'HEAD' | 'DELETE' | 'TRACE' | 'POST' | 'PUT' | 'PATCH'",
        'path?': type('string').and(/^\//),
      }),
      requests: type(
        type({
          'body?': type({ '[string]': 'unknown' }),
          'headers?': type({ '[string]': 'unknown' }),
          'method?': "'GET' | 'HEAD' | 'DELETE' | 'TRACE' | 'POST' | 'PUT' | 'PATCH'",
          path: type('string').and(/^\//),
        }),
      ).array(),
    }),
  )
  .output(
    type({
      responses: type(
        type({
          'body?': type({ '[string]': 'unknown' }),
          'headers?': type({ '[string]': 'unknown' }),
          path: 'string',
          status: 'number.integer',
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
