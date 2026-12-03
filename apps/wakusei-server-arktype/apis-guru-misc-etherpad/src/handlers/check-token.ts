import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCheckToken = os
  .route({
    method: 'GET',
    path: '/checkToken',
    tags: ['pad'],
    summary: 'returns ok when the current api token is valid',
    successDescription: 'ok (code 0)',
  })
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCheckToken = os
  .route({
    method: 'POST',
    path: '/checkToken',
    tags: ['pad'],
    summary: 'returns ok when the current api token is valid',
    successDescription: 'ok (code 0)',
  })
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
