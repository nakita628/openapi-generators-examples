import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGetChatHead = os
  .route({
    method: 'GET',
    path: '/getChatHead',
    tags: ['pad'],
    summary: 'returns the chatHead (chat-message) of the pad',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'padID?': type('string') }))
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({
        'chatHead?': type({
          'text?': 'string',
          'time?': 'number.integer',
          'userId?': 'string',
          'userName?': 'string',
        }),
      }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGetChatHead = os
  .route({
    method: 'POST',
    path: '/getChatHead',
    tags: ['pad'],
    summary: 'returns the chatHead (chat-message) of the pad',
    successDescription: 'ok (code 0)',
  })
  .input(type({ 'padID?': type('string') }))
  .output(
    type({
      'code?': 'number.integer',
      'data?': type({
        'chatHead?': type({
          'text?': 'string',
          'time?': 'number.integer',
          'userId?': 'string',
          'userName?': 'string',
        }),
      }),
      'message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
