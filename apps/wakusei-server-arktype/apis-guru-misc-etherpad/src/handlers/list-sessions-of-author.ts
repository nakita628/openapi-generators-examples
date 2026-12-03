import { os } from '@orpc/server'
import { type } from 'arktype'

export const getListSessionsOfAuthor = os
  .route({
    method: 'GET',
    path: '/listSessionsOfAuthor',
    tags: ['author'],
    summary: 'returns all sessions of an author',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'authorID?': type('string') }))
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

export const postListSessionsOfAuthor = os
  .route({
    method: 'POST',
    path: '/listSessionsOfAuthor',
    tags: ['author'],
    summary: 'returns all sessions of an author',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'authorID?': type('string') }))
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
