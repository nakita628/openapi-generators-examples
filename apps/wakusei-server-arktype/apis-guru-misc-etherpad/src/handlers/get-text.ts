import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetText = os
  .route({
    method: 'GET',
    path: '/getText',
    tags: ['pad'],
    summary: 'returns the text of a pad',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'padID?': type('string'), 'rev?': type('string') }))
  .output(
    type({ 'code?': 'number.integer', 'data?': type({ 'text?': 'string' }), 'message?': 'string' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGetText = os
  .route({
    method: 'POST',
    path: '/getText',
    tags: ['pad'],
    summary: 'returns the text of a pad',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'padID?': type('string'), 'rev?': type('string') }))
  .output(
    type({ 'code?': 'number.integer', 'data?': type({ 'text?': 'string' }), 'message?': 'string' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
