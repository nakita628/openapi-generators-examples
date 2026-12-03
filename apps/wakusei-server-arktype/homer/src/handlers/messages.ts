import { os } from '@orpc/server'
import { type } from 'arktype'
import { MessageDecodedResponseSchema, MessageResponseSchema } from '../components'

export const getMessagesMessageId = os
  .route({
    method: 'GET',
    path: '/messages/{messageId}',
    tags: ['Transactions'],
    summary: 'Message by ID',
    successDescription: 'Message',
  })
  .input(type({ messageId: type('string') }))
  .output(MessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessagesMessageIdDecoded = os
  .route({
    method: 'GET',
    path: '/messages/{messageId}/decoded',
    tags: ['Transactions'],
    summary: 'Decoded message',
    successDescription: 'Decoded message',
  })
  .input(type({ messageId: type('string') }))
  .output(MessageDecodedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
