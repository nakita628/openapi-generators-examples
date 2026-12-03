import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetAuthorName = os
  .route({
    method: 'GET',
    path: '/getAuthorName',
    tags: ['author'],
    summary: 'Returns the Author Name of the author',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'authorID?': type('string') }))
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({
        'info?': type({
          'colorId?': 'string',
          'id?': 'string',
          'name?': 'string',
          'timestamp?': 'number.integer',
        }),
      }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGetAuthorName = os
  .route({
    method: 'POST',
    path: '/getAuthorName',
    tags: ['author'],
    summary: 'Returns the Author Name of the author',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'authorID?': type('string') }))
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({
        'info?': type({
          'colorId?': 'string',
          'id?': 'string',
          'name?': 'string',
          'timestamp?': 'number.integer',
        }),
      }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
