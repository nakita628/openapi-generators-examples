import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      category: v.optional(v.optional(v.string(), 'inbox')),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 30 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(30),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      num_messages: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 30 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(30),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      include_num_unread: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      device_pixel_ratio: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        conversations: v.array(ConversationSchema),
        num_unread: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'If the include_num_unread parameter is set to 1, this will be set to the total number of conversations that have unread messages matching the query parameters of the request.  If the include_num_unread parameter is set to 0, this will be null.\n',
          ),
        ),
        page: v.pipe(v.number(), v.integer()),
        per_page: v.pipe(v.number(), v.integer()),
      }),
    ),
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
    v.object({
      search: v.string(),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 30 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(30),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      device_pixel_ratio: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        conversations: v.array(ConversationSchema),
        page: v.pipe(v.number(), v.integer()),
        per_page: v.pipe(v.number(), v.integer()),
        search: v.string(),
      }),
    ),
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
  .input(v.object({ conversation_id: v.string(), message_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConversationsConversationIdArchive = os
  .route({
    method: 'PUT',
    path: '/conversations/{conversation_id}/archive',
    tags: ['messages'],
    summary: 'Archive conversation',
    successDescription: 'Conversation archived.',
  })
  .input(v.object({ conversation_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConversationsConversationIdBlock = os
  .route({
    method: 'PUT',
    path: '/conversations/{conversation_id}/block',
    tags: ['messages'],
    summary: 'Block conversation',
    successDescription: 'Conversation blocked.',
  })
  .input(v.object({ conversation_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConversationsConversationIdMarkRead = os
  .route({
    method: 'PUT',
    path: '/conversations/{conversation_id}/mark-read',
    tags: ['messages'],
    summary: 'Mark conversation as read',
    successDescription: 'Conversation marked as read.',
  })
  .input(v.object({ conversation_id: v.string() }))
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
    v.object({
      conversation_id: v.string(),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 30 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(30),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      device_pixel_ratio: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      include_conversation: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        conversation: ConversationSchema,
        messages: v.array(MessageSchema),
        page: v.pipe(v.number(), v.integer()),
        per_page: v.pipe(v.number(), v.integer()),
      }),
    ),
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
  .input(v.object({ conversation_id: v.string() }))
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
  .input(v.object({ conversation_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConversationsConversationIdUnarchive = os
  .route({
    method: 'PUT',
    path: '/conversations/{conversation_id}/unarchive',
    tags: ['messages'],
    summary: 'Unarchive conversation',
    successDescription: 'Conversation unarchived.',
  })
  .input(v.object({ conversation_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConversationsConversationIdUnblock = os
  .route({
    method: 'PUT',
    path: '/conversations/{conversation_id}/unblock',
    tags: ['messages'],
    summary: 'Unblock conversation',
    successDescription: 'Conversation unblocked.',
  })
  .input(v.object({ conversation_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
