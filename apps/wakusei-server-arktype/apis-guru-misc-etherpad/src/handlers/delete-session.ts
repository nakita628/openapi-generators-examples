import { os } from '@orpc/server'
import { type } from 'arktype'

export const getDeleteSession = os
  .route({
    method: 'GET',
    path: '/deleteSession',
    tags: ['session'],
    summary: 'deletes a session',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'sessionID?': type('string') }))
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeleteSession = os
  .route({
    method: 'POST',
    path: '/deleteSession',
    tags: ['session'],
    summary: 'deletes a session',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'sessionID?': type('string') }))
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
