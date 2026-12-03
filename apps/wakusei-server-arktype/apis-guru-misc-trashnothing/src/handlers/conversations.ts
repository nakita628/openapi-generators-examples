import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'category?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 30'),
      'num_messages?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 30'),
      'include_num_unread?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'device_pixel_ratio?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(
    type({
      'conversations?': type(ConversationSchema).array(),
      'num_unread?': type('number.integer').describe(
        'If the include_num_unread parameter is set to 1, this will be set to the total number of conversations that have unread messages matching the query parameters of the request.  If the include_num_unread parameter is set to 0, this will be null.\n',
      ),
      'page?': 'number.integer',
      'per_page?': 'number.integer',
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
    type({
      search: type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 30'),
      'device_pixel_ratio?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(
    type({
      'conversations?': type(ConversationSchema).array(),
      'page?': 'number.integer',
      'per_page?': 'number.integer',
      'search?': 'string',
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
  .input(type({ conversation_id: type('string'), message_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConversationsConversationIdArchive = os
  .route({
    method: 'PUT',
    path: '/conversations/{conversation_id}/archive',
    tags: ['messages'],
    summary: 'Archive conversation',
    successDescription: 'Conversation archived.',
  })
  .input(type({ conversation_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConversationsConversationIdBlock = os
  .route({
    method: 'PUT',
    path: '/conversations/{conversation_id}/block',
    tags: ['messages'],
    summary: 'Block conversation',
    successDescription: 'Conversation blocked.',
  })
  .input(type({ conversation_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConversationsConversationIdMarkRead = os
  .route({
    method: 'PUT',
    path: '/conversations/{conversation_id}/mark-read',
    tags: ['messages'],
    summary: 'Mark conversation as read',
    successDescription: 'Conversation marked as read.',
  })
  .input(type({ conversation_id: type('string') }))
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
    type({
      conversation_id: type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 30'),
      'device_pixel_ratio?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'include_conversation?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'conversation?': ConversationSchema,
      'messages?': type(MessageSchema).array(),
      'page?': 'number.integer',
      'per_page?': 'number.integer',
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
  .input(type({ conversation_id: type('string') }))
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
  .input(type({ conversation_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConversationsConversationIdUnarchive = os
  .route({
    method: 'PUT',
    path: '/conversations/{conversation_id}/unarchive',
    tags: ['messages'],
    summary: 'Unarchive conversation',
    successDescription: 'Conversation unarchived.',
  })
  .input(type({ conversation_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConversationsConversationIdUnblock = os
  .route({
    method: 'PUT',
    path: '/conversations/{conversation_id}/unblock',
    tags: ['messages'],
    summary: 'Unblock conversation',
    successDescription: 'Conversation unblocked.',
  })
  .input(type({ conversation_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
