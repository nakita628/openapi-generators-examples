import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetHTML = os
  .route({
    method: 'GET',
    path: '/getHTML',
    tags: ['pad'],
    summary: 'returns the text of a pad formatted as HTML',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'padID?': type('string'), 'rev?': type('string') }))
  .output(
    type({ 'code?': 'number.integer', 'data?': type({ 'html?': 'string' }), 'message?': 'string' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGetHTML = os
  .route({
    method: 'POST',
    path: '/getHTML',
    tags: ['pad'],
    summary: 'returns the text of a pad formatted as HTML',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'padID?': type('string'), 'rev?': type('string') }))
  .output(
    type({ 'code?': 'number.integer', 'data?': type({ 'html?': 'string' }), 'message?': 'string' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
