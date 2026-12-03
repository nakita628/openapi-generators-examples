import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetChatHistory = os
  .route({
    method: 'GET',
    path: '/getChatHistory',
    tags: ['pad'],
    summary: 'returns the chat history',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'padID?': type('string'), 'start?': type('string'), 'end?': type('string') }))
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({
        'messages?': type(
          type({
            'text?': 'string',
            'time?': 'number.integer',
            'userId?': 'string',
            'userName?': 'string',
          }),
        ).array(),
      }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGetChatHistory = os
  .route({
    method: 'POST',
    path: '/getChatHistory',
    tags: ['pad'],
    summary: 'returns the chat history',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'padID?': type('string'), 'start?': type('string'), 'end?': type('string') }))
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({
        'messages?': type(
          type({
            'text?': 'string',
            'time?': 'number.integer',
            'userId?': 'string',
            'userName?': 'string',
          }),
        ).array(),
      }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
