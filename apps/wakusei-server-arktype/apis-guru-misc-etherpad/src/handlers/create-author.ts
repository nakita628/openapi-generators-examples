import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCreateAuthor = os
  .route({
    method: 'GET',
    path: '/createAuthor',
    tags: ['author'],
    summary: 'creates a new author',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'name?': type('string') }))
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({ 'authorID?': 'string' }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreateAuthor = os
  .route({
    method: 'POST',
    path: '/createAuthor',
    tags: ['author'],
    summary: 'creates a new author',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'name?': type('string') }))
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({ 'authorID?': 'string' }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
