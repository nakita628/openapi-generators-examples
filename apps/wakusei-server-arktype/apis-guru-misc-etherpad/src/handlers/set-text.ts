import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSetText = os
  .route({
    method: 'GET',
    path: '/setText',
    tags: ['pad'],
    summary: 'sets the text of a pad',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'padID?': type('string'), 'text?': type('string') }))
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetText = os
  .route({
    method: 'POST',
    path: '/setText',
    tags: ['pad'],
    summary: 'sets the text of a pad',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'padID?': type('string'), 'text?': type('string') }))
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
