import { os } from '@orpc/server'
import { type } from 'arktype'

export const getListSessionsOfGroup = os
  .route({
    method: 'GET',
    path: '/listSessionsOfGroup',
    tags: ['group'],
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'groupID?': type('string') }))
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({
        'sessions?': type(
          type({
            'authorID?': 'string',
            'groupID?': 'string',
            'id?': 'string',
            'validUntil?': 'number.integer',
          }),
        ).array(),
      }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postListSessionsOfGroup = os
  .route({
    method: 'POST',
    path: '/listSessionsOfGroup',
    tags: ['group'],
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'groupID?': type('string') }))
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({
        'sessions?': type(
          type({
            'authorID?': 'string',
            'groupID?': 'string',
            'id?': 'string',
            'validUntil?': 'number.integer',
          }),
        ).array(),
      }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
