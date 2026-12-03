import { os } from '@orpc/server'
import { type } from 'arktype'

export const getAppendChatMessage = os
  .route({
    method: 'GET',
    path: '/appendChatMessage',
    tags: ['pad'],
    summary: 'appends a chat message',
    successDescription: 'ok (code 0)',
  })
  .input(
    type({
      'padID?': type('string'),
      'text?': type('string'),
      'authorID?': type('string'),
      'time?': type('string'),
    }),
  )
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppendChatMessage = os
  .route({
    method: 'POST',
    path: '/appendChatMessage',
    tags: ['pad'],
    summary: 'appends a chat message',
    successDescription: 'ok (code 0)',
  })
  .input(
    type({
      'padID?': type('string'),
      'text?': type('string'),
      'authorID?': type('string'),
      'time?': type('string'),
    }),
  )
  .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
