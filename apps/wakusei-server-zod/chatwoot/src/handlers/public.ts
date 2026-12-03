import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ inbox_identifier: z.string() }))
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
    z.object({
      inbox_identifier: z.string(),
      identifier: z
        .string()
        .meta({ description: 'External identifier of the contact', examples: ['1234567890'] })
        .exactOptional(),
      identifier_hash: z
        .string()
        .meta({
          description: 'Identifier hash prepared for HMAC authentication',
          examples: ['e93275d4eba0e5679ad55f5360af00444e2a888df9b0afa3e8b691c3173725f9'],
        })
        .exactOptional(),
      email: z
        .string()
        .meta({ description: 'Email of the contact', examples: ['alice@acme.inc'] })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'Name of the contact', examples: ['Alice'] })
        .exactOptional(),
      phone_number: z
        .string()
        .meta({ description: 'Phone number of the contact', examples: ['+123456789'] })
        .exactOptional(),
      avatar: z
        .file()
        .meta({
          description: 'Send the form data with the avatar image binary or use the avatar_url',
        })
        .exactOptional(),
      custom_attributes: z
        .object({})
        .meta({ description: 'Custom attributes of the customer', examples: [{}] })
        .exactOptional(),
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
  .input(z.object({ inbox_identifier: z.string(), contact_identifier: z.string() }))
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
    z.object({
      inbox_identifier: z.string(),
      contact_identifier: z.string(),
      identifier: z
        .string()
        .meta({ description: 'External identifier of the contact', examples: ['1234567890'] })
        .exactOptional(),
      identifier_hash: z
        .string()
        .meta({
          description: 'Identifier hash prepared for HMAC authentication',
          examples: ['e93275d4eba0e5679ad55f5360af00444e2a888df9b0afa3e8b691c3173725f9'],
        })
        .exactOptional(),
      email: z
        .string()
        .meta({ description: 'Email of the contact', examples: ['alice@acme.inc'] })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'Name of the contact', examples: ['Alice'] })
        .exactOptional(),
      phone_number: z
        .string()
        .meta({ description: 'Phone number of the contact', examples: ['+123456789'] })
        .exactOptional(),
      avatar: z
        .file()
        .meta({
          description: 'Send the form data with the avatar image binary or use the avatar_url',
        })
        .exactOptional(),
      custom_attributes: z
        .object({})
        .meta({ description: 'Custom attributes of the customer', examples: [{}] })
        .exactOptional(),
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
    z.object({
      inbox_identifier: z.string(),
      contact_identifier: z.string(),
      identifier_hash: z.string().exactOptional(),
    }),
  )
  .output(z.array(PublicConversationSchema).meta({ description: 'Array of conversations' }))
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
    z.object({
      inbox_identifier: z.string(),
      contact_identifier: z.string(),
      identifier_hash: z.string().exactOptional(),
      custom_attributes: z
        .object({})
        .meta({ description: 'Custom attributes of the conversation', examples: [{}] })
        .exactOptional(),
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
      z.object({
        inbox_identifier: z.string(),
        contact_identifier: z.string(),
        conversation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        identifier_hash: z.string().exactOptional(),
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
      z.object({
        inbox_identifier: z.string(),
        contact_identifier: z.string(),
        conversation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        identifier_hash: z.string().exactOptional(),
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
      z.object({
        inbox_identifier: z.string(),
        contact_identifier: z.string(),
        conversation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        identifier_hash: z.string().exactOptional(),
        typing_status: z.string(),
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
      z.object({
        inbox_identifier: z.string(),
        contact_identifier: z.string(),
        conversation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        identifier_hash: z.string().exactOptional(),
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
      z.object({
        inbox_identifier: z.string(),
        contact_identifier: z.string(),
        conversation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        identifier_hash: z.string().exactOptional(),
      }),
    )
    .output(z.array(PublicMessageSchema).meta({ description: 'Array of messages' }))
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
      z.object({
        inbox_identifier: z.string(),
        contact_identifier: z.string(),
        conversation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        identifier_hash: z.string().exactOptional(),
        content: z
          .string()
          .meta({
            description: 'Content for the message',
            examples: ['Hello, how can I help you?'],
          })
          .exactOptional(),
        echo_id: z
          .string()
          .meta({
            description: 'Temporary identifier which will be passed back via websockets',
            examples: ['1234567890'],
          })
          .exactOptional(),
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
      z.object({
        inbox_identifier: z.string(),
        contact_identifier: z.string(),
        conversation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        message_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        identifier_hash: z.string().exactOptional(),
        submitted_values: z
          .object({
            name: z
              .string()
              .meta({ description: 'The name of the submiitted value', examples: ['My Name'] })
              .exactOptional(),
            title: z
              .string()
              .meta({ description: 'The title of the submitted value', examples: ['My Title'] })
              .exactOptional(),
            value: z
              .string()
              .meta({ description: 'The value of the submitted value', examples: ['value'] })
              .exactOptional(),
            csat_survey_response: z
              .object({
                feedback_message: z
                  .string()
                  .meta({
                    description: 'The feedback message of the CSAT survey response',
                    examples: ['Great service!'],
                  })
                  .exactOptional(),
                rating: z
                  .int()
                  .meta({ description: 'The rating of the CSAT survey response', examples: [5] })
                  .exactOptional(),
              })
              .meta({ description: 'The CSAT survey response' })
              .exactOptional(),
          })
          .meta({ description: 'Replies to the Bot Message Types' })
          .exactOptional(),
      }),
    )
    .output(PublicMessageSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })
