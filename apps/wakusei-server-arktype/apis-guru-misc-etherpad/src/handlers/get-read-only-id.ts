import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetReadOnlyID = os
  .route({
    method: 'GET',
    path: '/getReadOnlyID',
    tags: ['pad'],
    summary: 'returns the read only link of a pad',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'padID?': type('string') }))
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({ 'readOnlyID?': 'string' }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGetReadOnlyID = os
  .route({
    method: 'POST',
    path: '/getReadOnlyID',
    tags: ['pad'],
    summary: 'returns the read only link of a pad',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'padID?': type('string') }))
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({ 'readOnlyID?': 'string' }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
