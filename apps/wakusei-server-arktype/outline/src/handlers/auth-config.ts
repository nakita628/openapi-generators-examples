import { os } from '@orpc/server'
import { type } from 'arktype'

export const postAuthConfig = os
  .route({
    method: 'POST',
    path: '/auth.config',
    tags: ['Auth'],
    summary: 'Retrieve auth config',
    description: 'Retrieve authentication options',
  })
  .output(
    type({
      'data?': type({
        'name?': 'string',
        'hostname?': 'string',
        'services?': type(
          type({ 'id?': 'string', 'name?': 'string', 'authUrl?': 'string' }),
        ).array(),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
