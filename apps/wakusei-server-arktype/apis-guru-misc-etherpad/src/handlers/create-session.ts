import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCreateSession = os
  .route({
    method: 'GET',
    path: '/createSession',
    tags: ['session'],
    summary: 'creates a new session. validUntil is an unix timestamp in seconds',
    successDescription: 'ok (code 0)',
  })
  .input(
    type({
      'groupID?': type('string'),
      'authorID?': type('string'),
      'validUntil?': type('string'),
    }),
  )
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({ 'sessionID?': 'string' }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCreateSession = os
  .route({
    method: 'POST',
    path: '/createSession',
    tags: ['session'],
    summary: 'creates a new session. validUntil is an unix timestamp in seconds',
    successDescription: 'ok (code 0)',
  })
  .input(
    type({
      'groupID?': type('string'),
      'authorID?': type('string'),
      'validUntil?': type('string'),
    }),
  )
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({ 'sessionID?': 'string' }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
