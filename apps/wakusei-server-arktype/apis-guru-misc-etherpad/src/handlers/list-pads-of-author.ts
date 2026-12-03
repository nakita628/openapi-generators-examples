import { os } from '@orpc/server'
import { type } from 'arktype'

export const getListPadsOfAuthor = os
  .route({
    method: 'GET',
    path: '/listPadsOfAuthor',
    tags: ['author'],
    summary: 'returns an array of all pads this author contributed to',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'authorID?': type('string') }))
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({ 'padIDs?': 'string[]' }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postListPadsOfAuthor = os
  .route({
    method: 'POST',
    path: '/listPadsOfAuthor',
    tags: ['author'],
    summary: 'returns an array of all pads this author contributed to',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'authorID?': type('string') }))
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({ 'padIDs?': 'string[]' }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
