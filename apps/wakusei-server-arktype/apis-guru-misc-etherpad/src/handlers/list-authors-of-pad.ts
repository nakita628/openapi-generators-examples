import { os } from '@orpc/server'
import { type } from 'arktype'

export const getListAuthorsOfPad = os
  .route({
    method: 'GET',
    path: '/listAuthorsOfPad',
    tags: ['pad'],
    summary: 'returns an array of authors who contributed to this pad',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'padID?': type('string') }))
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({ 'authorIDs?': 'string[]' }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postListAuthorsOfPad = os
  .route({
    method: 'POST',
    path: '/listAuthorsOfPad',
    tags: ['pad'],
    summary: 'returns an array of authors who contributed to this pad',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'padID?': type('string') }))
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({ 'authorIDs?': 'string[]' }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
