import { os } from '@orpc/server'
import * as z from 'zod'
import { MessageDecodedResponseSchema, MessageResponseSchema } from '../components'

export const getMessagesMessageId = os
  .route({
    method: 'GET',
    path: '/messages/{messageId}',
    tags: ['Transactions'],
    summary: 'Message by ID',
    successDescription: 'Message',
  })
  .input(z.object({ messageId: z.string() }))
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
  .input(z.object({ messageId: z.string() }))
  .output(MessageDecodedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
