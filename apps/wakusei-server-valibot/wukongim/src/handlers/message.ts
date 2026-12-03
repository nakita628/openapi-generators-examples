import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  EventAppendRequestSchema,
  EventAppendResponseSchema,
  EventSyncRequestSchema,
  EventSyncResponseSchema,
  MessageResponseSchema,
  MessageSearchRequestSchema,
  MessageSendRequestSchema,
  MessageSendResponseSchema,
  MessageSyncAckRequestSchema,
  MessageSyncRequestSchema,
  SuccessResponseSchema,
} from '../components'

export const postMessageSend = os
  .route({
    method: 'POST',
    path: '/message/send',
    tags: ['Message'],
    summary: 'Send Message',
    description: 'Send a message to a channel',
    successDescription: 'Message sent successfully',
  })
  .input(MessageSendRequestSchema)
  .output(MessageSendResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessageSendbatch = os
  .route({
    method: 'POST',
    path: '/message/sendbatch',
    tags: ['Message'],
    summary: 'Send Batch Messages',
    description: 'Send multiple messages in batch',
    successDescription: 'Batch messages sent successfully',
  })
  .input(v.array(MessageSendRequestSchema))
  .output(v.array(MessageSendResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessageSync = os
  .route({
    method: 'POST',
    path: '/message/sync',
    tags: ['Message'],
    summary: 'Message Sync (Deprecated)',
    description: 'Message synchronization in write mode (will be deprecated)',
    deprecated: true,
    successDescription: 'Messages synchronized successfully',
  })
  .input(MessageSyncRequestSchema)
  .output(v.array(MessageResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessageSyncack = os
  .route({
    method: 'POST',
    path: '/message/syncack',
    tags: ['Message'],
    summary: 'Message Sync Acknowledgment (Deprecated)',
    description: 'Message synchronization acknowledgment in write mode (will be deprecated)',
    deprecated: true,
    successDescription: 'Sync acknowledgment processed successfully',
  })
  .input(MessageSyncAckRequestSchema)
  .output(SuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessage = os
  .route({
    method: 'POST',
    path: '/message',
    tags: ['Message'],
    summary: 'Search Single Message',
    description: 'Search for a single message',
    successDescription: 'Message found',
  })
  .input(MessageSearchRequestSchema)
  .output(MessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessageEvent = os
  .route({
    method: 'POST',
    path: '/message/event',
    tags: ['Message Event'],
    summary: 'Append Message Event',
    description:
      'Append an event on a message identified by `client_msg_no`. Message is the anchor entity; events are projections on top of that message.\n\n`event_key` identifies an event lane within the same message (defaults to `main`).\n\n**Routing:**\n- `stream.delta` is handled in memory cache for low latency.\n- All other event types are persisted through Raft.\n- Requests are automatically forwarded to the slot leader node.',
    successDescription: 'Event appended successfully',
  })
  .input(EventAppendRequestSchema)
  .output(
    v.partial(
      v.object({
        status: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [200] })),
        data: EventAppendResponseSchema,
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessageEventsync = os
  .route({
    method: 'POST',
    path: '/message/eventsync',
    tags: ['Message Event'],
    summary: 'Sync Message Events',
    description:
      'Retrieve projected event states for a specific message by `client_msg_no`, ordered by `msg_event_seq`. Supports cursor-based pagination via `from_msg_event_seq` and optional `event_key` filtering.\n\nRequests are automatically forwarded to the slot leader node.',
    successDescription: 'Events synced successfully',
  })
  .input(EventSyncRequestSchema)
  .output(
    v.partial(
      v.object({
        status: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [200] })),
        data: EventSyncResponseSchema,
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
