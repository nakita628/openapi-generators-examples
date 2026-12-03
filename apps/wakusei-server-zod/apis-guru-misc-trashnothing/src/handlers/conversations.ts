import { os } from '@orpc/server'
import * as z from 'zod'
import { ConversationSchema, MessageSchema } from '../components'

export const getConversations = os
  .route({
    method: 'GET',
    path: '/conversations',
    tags: ['messages'],
    summary: 'List conversations',
    successDescription: 'The conversations and paging data.',
  })
  .input(
    z.object({
      category: z.string().default('inbox').exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(30),
        )
        .default(10)
        .exactOptional(),
      num_messages: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(30),
        )
        .default(10)
        .exactOptional(),
      include_num_unread: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      device_pixel_ratio: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      conversations: z.array(ConversationSchema).exactOptional(),
      num_unread: z
        .int()
        .meta({
          description:
            'If the include_num_unread parameter is set to 1, this will be set to the total number of conversations that have unread messages matching the query parameters of the request.  If the include_num_unread parameter is set to 0, this will be null.\n',
        })
        .exactOptional(),
      page: z.int().exactOptional(),
      per_page: z.int().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConversationsArchiveAll = os
  .route({
    method: 'PUT',
    path: '/conversations/archive-all',
    tags: ['messages'],
    summary: 'Archive all conversations',
    successDescription: 'Conversations archived.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConversationsMarkAllRead = os
  .route({
    method: 'PUT',
    path: '/conversations/mark-all-read',
    tags: ['messages'],
    summary: 'Mark all conversations as read',
    successDescription: 'Conversations marked as read.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsSearch = os
  .route({
    method: 'GET',
    path: '/conversations/search',
    tags: ['messages'],
    summary: 'Search conversations',
    description: 'Searches all conversations except blocked conversations.',
    successDescription: 'The conversations and paging data.',
  })
  .input(
    z.object({
      search: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(30),
        )
        .default(10)
        .exactOptional(),
      device_pixel_ratio: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(1)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      conversations: z.array(ConversationSchema).exactOptional(),
      page: z.int().exactOptional(),
      per_page: z.int().exactOptional(),
      search: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConversationsConversationId = os
  .route({
    method: 'DELETE',
    path: '/conversations/{conversation_id}',
    tags: ['messages'],
    summary: 'Delete conversation',
    successDescription: 'Conversation deleted.',
  })
  .input(z.object({ conversation_id: z.string(), message_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConversationsConversationIdArchive = os
  .route({
    method: 'PUT',
    path: '/conversations/{conversation_id}/archive',
    tags: ['messages'],
    summary: 'Archive conversation',
    successDescription: 'Conversation archived.',
  })
  .input(z.object({ conversation_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConversationsConversationIdBlock = os
  .route({
    method: 'PUT',
    path: '/conversations/{conversation_id}/block',
    tags: ['messages'],
    summary: 'Block conversation',
    successDescription: 'Conversation blocked.',
  })
  .input(z.object({ conversation_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConversationsConversationIdMarkRead = os
  .route({
    method: 'PUT',
    path: '/conversations/{conversation_id}/mark-read',
    tags: ['messages'],
    summary: 'Mark conversation as read',
    successDescription: 'Conversation marked as read.',
  })
  .input(z.object({ conversation_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConversationsConversationIdMessages = os
  .route({
    method: 'GET',
    path: '/conversations/{conversation_id}/messages',
    tags: ['messages'],
    summary: 'List conversation messages',
    successDescription:
      'The messages and page data.  The conversation data is optional and is only returned if the include_conversation parameter is set.\n',
  })
  .input(
    z.object({
      conversation_id: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(30),
        )
        .default(10)
        .exactOptional(),
      device_pixel_ratio: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .default(1)
        .exactOptional(),
      include_conversation: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      conversation: ConversationSchema.exactOptional(),
      messages: z.array(MessageSchema).exactOptional(),
      page: z.int().exactOptional(),
      per_page: z.int().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsConversationIdReply = os
  .route({
    method: 'POST',
    path: '/conversations/{conversation_id}/reply',
    tags: ['messages'],
    summary: 'Reply to conversation',
    successDescription: 'The new message sent to the conversation.',
  })
  .input(z.object({ conversation_id: z.string() }))
  .output(MessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConversationsConversationIdReport = os
  .route({
    method: 'POST',
    path: '/conversations/{conversation_id}/report',
    tags: ['messages'],
    summary: 'Report conversation',
    successDescription: 'Conversation reported.',
  })
  .input(z.object({ conversation_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConversationsConversationIdUnarchive = os
  .route({
    method: 'PUT',
    path: '/conversations/{conversation_id}/unarchive',
    tags: ['messages'],
    summary: 'Unarchive conversation',
    successDescription: 'Conversation unarchived.',
  })
  .input(z.object({ conversation_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConversationsConversationIdUnblock = os
  .route({
    method: 'PUT',
    path: '/conversations/{conversation_id}/unblock',
    tags: ['messages'],
    summary: 'Unblock conversation',
    successDescription: 'Conversation unblocked.',
  })
  .input(z.object({ conversation_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
