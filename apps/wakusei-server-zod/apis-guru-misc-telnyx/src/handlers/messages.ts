import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateLongCodeMessageRequestSchema,
  CreateMessageRequestSchema,
  CreateNumberPoolMessageRequestSchema,
  CreateShortCodeMessageRequestSchema,
  OutboundMessagePayloadSchema,
} from '../components'

export const postMessages = os
  .route({
    method: 'POST',
    path: '/messages',
    tags: ['Messages'],
    summary: 'Send a message',
    description:
      'Send a message with a Phone Number, Alphanumeric Sender ID, Short Code or Number Pool.\n\nThis endpoint allows you to send a message with any messaging resource.\nCurrent messaging resources include: long-code, short-code, number-pool, and\nalphanumeric-sender-id.\n',
    successDescription: 'Successful response with details about a message.',
  })
  .input(CreateMessageRequestSchema)
  .output(z.object({ data: OutboundMessagePayloadSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagesLongCode = os
  .route({
    method: 'POST',
    path: '/messages/long_code',
    tags: ['Messages'],
    summary: 'Send a long code message',
    successDescription: 'Successful response with details about a message.',
  })
  .input(CreateLongCodeMessageRequestSchema)
  .output(z.object({ data: OutboundMessagePayloadSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagesNumberPool = os
  .route({
    method: 'POST',
    path: '/messages/number_pool',
    tags: ['Messages'],
    summary: 'Send a message using number pool',
    successDescription: 'Successful response with details about a message.',
  })
  .input(CreateNumberPoolMessageRequestSchema)
  .output(z.object({ data: OutboundMessagePayloadSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagesShortCode = os
  .route({
    method: 'POST',
    path: '/messages/short_code',
    tags: ['Messages'],
    summary: 'Send a short code message',
    successDescription: 'Successful response with details about a message.',
  })
  .input(CreateShortCodeMessageRequestSchema)
  .output(z.object({ data: OutboundMessagePayloadSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessagesId = os
  .route({
    method: 'GET',
    path: '/messages/{id}',
    tags: ['Messages'],
    summary: 'Retrieve a message',
    description:
      'Note: This API endpoint can only retrieve messages that are no older than 10 days since their creation. If you require messages older than this, please generate an [MDR report.](https://developers.telnyx.com/docs/api/v1/reports/MDR-Reports)',
    successDescription: 'Successful response with details about a message.',
  })
  .input(z.object({ id: z.uuid() }))
  .output(z.object({ data: OutboundMessagePayloadSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
