import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ConversationListRequestSchema,
  ConversationListResponseSchema,
  LegacyConversationSyncItemSchema,
  LegacyConversationSyncRequestSchema,
} from '../components'

export const postConversationList = os
  .route({
    method: 'POST',
    path: '/conversation/list',
    tags: ['Conversation'],
    summary: 'List Membership-Backed Conversations',
    description:
      'Reads Leader-persisted messages without runtime activation. Failed SENDs may appear. Any read error fails the page; retry the original cursor.',
    successDescription: 'Membership candidates scanned and conversations constructed',
  })
  .input(ConversationListRequestSchema)
  .output(ConversationListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationSync = os
  .route({
    method: 'POST',
    path: '/conversation/sync',
    tags: ['Conversation'],
    summary: 'Sync Conversations (Legacy)',
    description:
      'Legacy heads and recents read current-Leader persisted storage without runtime activation. Failed SENDs may appear. Any read failure aborts the request; retry the original request. Legacy fields, filters and cursor rules remain unchanged. List and sync share 16 active requests and a five-second deadline. Sync allows up to 1,000 candidates, 200 Channels per batch, 10,000 requested recent messages and 32 MiB of base/stream payloads; exhausted budgets fail without partial data.',
    successDescription: 'Legacy conversation synchronization result',
  })
  .input(LegacyConversationSyncRequestSchema)
  .output(type(LegacyConversationSyncItemSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
