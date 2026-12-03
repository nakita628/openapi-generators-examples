import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ inbox_identifier: v.string() }))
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
    v.object({
      inbox_identifier: v.string(),
      identifier: v.optional(
        v.pipe(
          v.string(),
          v.description('External identifier of the contact'),
          v.metadata({ examples: ['1234567890'] }),
        ),
      ),
      identifier_hash: v.optional(
        v.pipe(
          v.string(),
          v.description('Identifier hash prepared for HMAC authentication'),
          v.metadata({
            examples: ['e93275d4eba0e5679ad55f5360af00444e2a888df9b0afa3e8b691c3173725f9'],
          }),
        ),
      ),
      email: v.optional(
        v.pipe(
          v.string(),
          v.description('Email of the contact'),
          v.metadata({ examples: ['alice@acme.inc'] }),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('Name of the contact'),
          v.metadata({ examples: ['Alice'] }),
        ),
      ),
      phone_number: v.optional(
        v.pipe(
          v.string(),
          v.description('Phone number of the contact'),
          v.metadata({ examples: ['+123456789'] }),
        ),
      ),
      avatar: v.optional(
        v.pipe(
          v.file(),
          v.description('Send the form data with the avatar image binary or use the avatar_url'),
        ),
      ),
      custom_attributes: v.optional(
        v.pipe(
          v.object({}),
          v.description('Custom attributes of the customer'),
          v.metadata({ examples: [{}] }),
        ),
      ),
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
  .input(v.object({ inbox_identifier: v.string(), contact_identifier: v.string() }))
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
    v.object({
      inbox_identifier: v.string(),
      contact_identifier: v.string(),
      identifier: v.optional(
        v.pipe(
          v.string(),
          v.description('External identifier of the contact'),
          v.metadata({ examples: ['1234567890'] }),
        ),
      ),
      identifier_hash: v.optional(
        v.pipe(
          v.string(),
          v.description('Identifier hash prepared for HMAC authentication'),
          v.metadata({
            examples: ['e93275d4eba0e5679ad55f5360af00444e2a888df9b0afa3e8b691c3173725f9'],
          }),
        ),
      ),
      email: v.optional(
        v.pipe(
          v.string(),
          v.description('Email of the contact'),
          v.metadata({ examples: ['alice@acme.inc'] }),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('Name of the contact'),
          v.metadata({ examples: ['Alice'] }),
        ),
      ),
      phone_number: v.optional(
        v.pipe(
          v.string(),
          v.description('Phone number of the contact'),
          v.metadata({ examples: ['+123456789'] }),
        ),
      ),
      avatar: v.optional(
        v.pipe(
          v.file(),
          v.description('Send the form data with the avatar image binary or use the avatar_url'),
        ),
      ),
      custom_attributes: v.optional(
        v.pipe(
          v.object({}),
          v.description('Custom attributes of the customer'),
          v.metadata({ examples: [{}] }),
        ),
      ),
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
    v.object({
      inbox_identifier: v.string(),
      contact_identifier: v.string(),
      identifier_hash: v.optional(v.string()),
    }),
  )
  .output(v.pipe(v.array(PublicConversationSchema), v.description('Array of conversations')))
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
    v.object({
      inbox_identifier: v.string(),
      contact_identifier: v.string(),
      identifier_hash: v.optional(v.string()),
      custom_attributes: v.optional(
        v.pipe(
          v.object({}),
          v.description('Custom attributes of the conversation'),
          v.metadata({ examples: [{}] }),
        ),
      ),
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
      v.object({
        inbox_identifier: v.string(),
        contact_identifier: v.string(),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        identifier_hash: v.optional(v.string()),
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
      v.object({
        inbox_identifier: v.string(),
        contact_identifier: v.string(),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        identifier_hash: v.optional(v.string()),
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
      v.object({
        inbox_identifier: v.string(),
        contact_identifier: v.string(),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        identifier_hash: v.optional(v.string()),
        typing_status: v.string(),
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
      v.object({
        inbox_identifier: v.string(),
        contact_identifier: v.string(),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        identifier_hash: v.optional(v.string()),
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
      v.object({
        inbox_identifier: v.string(),
        contact_identifier: v.string(),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        identifier_hash: v.optional(v.string()),
      }),
    )
    .output(v.pipe(v.array(PublicMessageSchema), v.description('Array of messages')))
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
      v.object({
        inbox_identifier: v.string(),
        contact_identifier: v.string(),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        identifier_hash: v.optional(v.string()),
        content: v.optional(
          v.pipe(
            v.string(),
            v.description('Content for the message'),
            v.metadata({ examples: ['Hello, how can I help you?'] }),
          ),
        ),
        echo_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Temporary identifier which will be passed back via websockets'),
            v.metadata({ examples: ['1234567890'] }),
          ),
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
      v.object({
        inbox_identifier: v.string(),
        contact_identifier: v.string(),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        message_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        identifier_hash: v.optional(v.string()),
        submitted_values: v.optional(
          v.pipe(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The name of the submiitted value'),
                  v.metadata({ examples: ['My Name'] }),
                ),
                title: v.pipe(
                  v.string(),
                  v.description('The title of the submitted value'),
                  v.metadata({ examples: ['My Title'] }),
                ),
                value: v.pipe(
                  v.string(),
                  v.description('The value of the submitted value'),
                  v.metadata({ examples: ['value'] }),
                ),
                csat_survey_response: v.pipe(
                  v.partial(
                    v.object({
                      feedback_message: v.pipe(
                        v.string(),
                        v.description('The feedback message of the CSAT survey response'),
                        v.metadata({ examples: ['Great service!'] }),
                      ),
                      rating: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The rating of the CSAT survey response'),
                        v.metadata({ examples: [5] }),
                      ),
                    }),
                  ),
                  v.description('The CSAT survey response'),
                ),
              }),
            ),
            v.description('Replies to the Bot Message Types'),
          ),
        ),
      }),
    )
    .output(PublicMessageSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })
