import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.partial(v.object({ data: OutboundMessagePayloadSchema })))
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
  .output(v.partial(v.object({ data: OutboundMessagePayloadSchema })))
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
  .output(v.partial(v.object({ data: OutboundMessagePayloadSchema })))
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
  .output(v.partial(v.object({ data: OutboundMessagePayloadSchema })))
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: OutboundMessagePayloadSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
