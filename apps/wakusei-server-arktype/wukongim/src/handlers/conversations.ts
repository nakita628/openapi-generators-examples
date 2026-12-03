import { os } from '@orpc/server'
import {
  ClearUnreadRequestSchema,
  DeleteConversationRequestSchema,
  SetUnreadRequestSchema,
  SuccessResponseSchema,
} from '../components'

export const postConversationsClearUnread = os
  .route({
    method: 'POST',
    path: '/conversations/clearUnread',
    tags: ['Conversation'],
    summary: 'Clear Conversation Unread',
    description: 'Advance the membership badge baseline to the latest committed ordinary message',
    successDescription: 'Unread count cleared successfully',
  })
  .input(ClearUnreadRequestSchema)
  .output(SuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsSetUnread = os
  .route({
    method: 'POST',
    path: '/conversations/setUnread',
    tags: ['Conversation'],
    summary: 'Set Conversation Unread',
    description:
      'Monotonically advance the membership badge baseline so unread is capped at the requested count',
    successDescription: 'Unread count set successfully',
  })
  .input(SetUnreadRequestSchema)
  .output(SuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsDelete = os
  .route({
    method: 'POST',
    path: '/conversations/delete',
    tags: ['Conversation'],
    summary: 'Delete Conversation',
    description: 'Hide currently visible history while preserving channel membership',
    successDescription: 'Conversation deleted successfully',
  })
  .input(DeleteConversationRequestSchema)
  .output(SuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsActivate = os
  .route({
    method: 'POST',
    path: '/conversations/activate',
    tags: ['Conversation'],
    summary: 'Activate Conversation',
    description: 'Prioritize a valid membership in future directory pages',
    successDescription: 'Conversation activated successfully',
  })
  .input(DeleteConversationRequestSchema)
  .output(SuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
