import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  PublicContactRecordSchema,
  PublicContactSchema,
  PublicConversationSchema,
  PublicInboxSchema,
  PublicMessageSchema,
} from '../components'

export const getPublicApiV1InboxesInboxIdentifier = os
  .route({
    method: 'GET',
    path: '/public/api/v1/inboxes/{inbox_identifier}',
    tags: ['Inbox API'],
    summary: 'Inbox details',
    description: 'Get the details of an inbox',
    successDescription: 'Success',
  })
  .input(type({ inbox_identifier: type('string') }))
  .output(PublicInboxSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPublicApiV1InboxesInboxIdentifierContacts = os
  .route({
    method: 'POST',
    path: '/public/api/v1/inboxes/{inbox_identifier}/contacts',
    tags: ['Contacts API'],
    summary: 'Create a contact',
    description: 'Create a contact',
    successDescription: 'Success',
  })
  .input(
    type({
      inbox_identifier: type('string'),
      'identifier?': type('string').describe('External identifier of the contact'),
      'identifier_hash?': type('string').describe(
        'Identifier hash prepared for HMAC authentication',
      ),
      'email?': type('string').describe('Email of the contact'),
      'name?': type('string').describe('Name of the contact'),
      'phone_number?': type('string').describe('Phone number of the contact'),
      'avatar?': type('File').describe(
        'Send the form data with the avatar image binary or use the avatar_url',
      ),
      'custom_attributes?': type({}).describe('Custom attributes of the customer'),
    }),
  )
  .output(PublicContactSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicApiV1InboxesInboxIdentifierContactsContactIdentifier = os
  .route({
    method: 'GET',
    path: '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}',
    tags: ['Contacts API'],
    summary: 'Get a contact',
    description: 'Get the details of a contact',
    successDescription: 'Success',
  })
  .input(type({ inbox_identifier: type('string'), contact_identifier: type('string') }))
  .output(PublicContactSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPublicApiV1InboxesInboxIdentifierContactsContactIdentifier = os
  .route({
    method: 'PATCH',
    path: '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}',
    tags: ['Contacts API'],
    summary: 'Update a contact',
    description: "Update a contact's attributes",
    successDescription: 'Success',
  })
  .input(
    type({
      inbox_identifier: type('string'),
      contact_identifier: type('string'),
      'identifier?': type('string').describe('External identifier of the contact'),
      'identifier_hash?': type('string').describe(
        'Identifier hash prepared for HMAC authentication',
      ),
      'email?': type('string').describe('Email of the contact'),
      'name?': type('string').describe('Name of the contact'),
      'phone_number?': type('string').describe('Phone number of the contact'),
      'avatar?': type('File').describe(
        'Send the form data with the avatar image binary or use the avatar_url',
      ),
      'custom_attributes?': type({}).describe('Custom attributes of the customer'),
    }),
  )
  .output(PublicContactRecordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversations = os
  .route({
    method: 'GET',
    path: '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}/conversations',
    tags: ['Conversations API'],
    summary: 'List all conversations',
    description: 'List all conversations for the contact',
    successDescription: 'Success',
  })
  .input(
    type({
      inbox_identifier: type('string'),
      contact_identifier: type('string'),
      'identifier_hash?': type('string'),
    }),
  )
  .output(type(PublicConversationSchema).array().describe('Array of conversations'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversations = os
  .route({
    method: 'POST',
    path: '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}/conversations',
    tags: ['Conversations API'],
    summary: 'Create a conversation',
    description: 'Create a conversation',
    successDescription: 'Success',
  })
  .input(
    type({
      inbox_identifier: type('string'),
      contact_identifier: type('string'),
      'identifier_hash?': type('string'),
      'custom_attributes?': type({}).describe('Custom attributes of the conversation'),
    }),
  )
  .output(PublicConversationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationId =
  os
    .route({
      method: 'GET',
      path: '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}/conversations/{conversation_id}',
      tags: ['Conversations API'],
      summary: 'Get a single conversation',
      description: 'Retrieves the details of a specific conversation',
      successDescription: 'Success',
    })
    .input(
      type({
        inbox_identifier: type('string'),
        contact_identifier: type('string'),
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'identifier_hash?': type('string'),
      }),
    )
    .output(PublicConversationSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleStatus =
  os
    .route({
      method: 'POST',
      path: '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}/conversations/{conversation_id}/toggle_status',
      tags: ['Conversations API'],
      summary: 'Resolve a conversation',
      description: 'Marks a conversation as resolved',
      successDescription: 'Conversation resolved successfully',
    })
    .input(
      type({
        inbox_identifier: type('string'),
        contact_identifier: type('string'),
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'identifier_hash?': type('string'),
      }),
    )
    .output(PublicConversationSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleTyping =
  os
    .route({
      method: 'POST',
      path: '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}/conversations/{conversation_id}/toggle_typing',
      tags: ['Conversations API'],
      summary: 'Toggle typing status',
      description: 'Toggles the typing status in a conversation',
      successDescription: 'Typing status toggled successfully',
    })
    .input(
      type({
        inbox_identifier: type('string'),
        contact_identifier: type('string'),
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'identifier_hash?': type('string'),
        typing_status: type('string'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdUpdateLastSeen =
  os
    .route({
      method: 'POST',
      path: '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}/conversations/{conversation_id}/update_last_seen',
      tags: ['Conversations API'],
      summary: 'Update last seen and mark messages read',
      description:
        "Updates the contact's last seen time for the conversation and marks agent messages\nsent before that time as read. Use this to send read receipts from a custom client\nbuilt on the API channel, so agents can see when the contact has read their messages.\n",
      successDescription: 'Last seen updated successfully',
    })
    .input(
      type({
        inbox_identifier: type('string'),
        contact_identifier: type('string'),
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'identifier_hash?': type('string'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessages =
  os
    .route({
      method: 'GET',
      path: '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}/conversations/{conversation_id}/messages',
      tags: ['Messages API'],
      summary: 'List all messages',
      description: 'List all messages in the conversation',
      successDescription: 'Success',
    })
    .input(
      type({
        inbox_identifier: type('string'),
        contact_identifier: type('string'),
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'identifier_hash?': type('string'),
      }),
    )
    .output(type(PublicMessageSchema).array().describe('Array of messages'))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessages =
  os
    .route({
      method: 'POST',
      path: '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}/conversations/{conversation_id}/messages',
      tags: ['Messages API'],
      summary: 'Create a message',
      description: 'Create a message',
      successDescription: 'Success',
    })
    .input(
      type({
        inbox_identifier: type('string'),
        contact_identifier: type('string'),
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'identifier_hash?': type('string'),
        'content?': type('string').describe('Content for the message'),
        'echo_id?': type('string').describe(
          'Temporary identifier which will be passed back via websockets',
        ),
      }),
    )
    .output(PublicMessageSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesMessageId =
  os
    .route({
      method: 'PATCH',
      path: '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}/conversations/{conversation_id}/messages/{message_id}',
      tags: ['Messages API'],
      summary: 'Update a message',
      description: 'Update a message',
      successDescription: 'Success',
    })
    .input(
      type({
        inbox_identifier: type('string'),
        contact_identifier: type('string'),
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        message_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'identifier_hash?': type('string'),
        'submitted_values?': type({
          'name?': type('string').describe('The name of the submiitted value'),
          'title?': type('string').describe('The title of the submitted value'),
          'value?': type('string').describe('The value of the submitted value'),
          'csat_survey_response?': type({
            'feedback_message?': type('string').describe(
              'The feedback message of the CSAT survey response',
            ),
            'rating?': type('number.integer').describe('The rating of the CSAT survey response'),
          }).describe('The CSAT survey response'),
        }).describe('Replies to the Bot Message Types'),
      }),
    )
    .output(PublicMessageSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })
