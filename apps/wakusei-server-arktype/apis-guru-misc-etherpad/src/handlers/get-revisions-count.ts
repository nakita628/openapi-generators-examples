import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetRevisionsCount = os
  .route({
    method: 'GET',
    path: '/getRevisionsCount',
    tags: ['pad'],
    summary: 'returns the number of revisions of this pad',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'padID?': type('string') }))
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({ 'revisions?': 'number.integer' }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGetRevisionsCount = os
  .route({
    method: 'POST',
    path: '/getRevisionsCount',
    tags: ['pad'],
    summary: 'returns the number of revisions of this pad',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'padID?': type('string') }))
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({ 'revisions?': 'number.integer' }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
