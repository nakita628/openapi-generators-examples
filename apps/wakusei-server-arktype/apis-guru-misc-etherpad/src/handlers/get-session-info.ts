import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetSessionInfo = os
  .route({
    method: 'GET',
    path: '/getSessionInfo',
    tags: ['session'],
    summary: 'returns informations about a session',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'sessionID?': type('string') }))
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({
        'info?': type({
          'authorID?': 'string',
          'groupID?': 'string',
          'id?': 'string',
          'validUntil?': 'number.integer',
        }),
      }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGetSessionInfo = os
  .route({
    method: 'POST',
    path: '/getSessionInfo',
    tags: ['session'],
    summary: 'returns informations about a session',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'sessionID?': type('string') }))
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({
        'info?': type({
          'authorID?': 'string',
          'groupID?': 'string',
          'id?': 'string',
          'validUntil?': 'number.integer',
        }),
      }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
