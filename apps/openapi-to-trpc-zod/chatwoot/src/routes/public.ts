import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  PublicContactRecordSchema,
  PublicContactSchema,
  PublicConversationSchema,
  PublicInboxSchema,
  PublicMessageSchema,
} from '../components'

const t = initTRPC.create()

export const publicRouter = t.router({
  getPublicApiV1InboxesInboxIdentifier: t.procedure
    .input(z.object({ inbox_identifier: z.string() }))
    .output(PublicInboxSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicApiV1InboxesInboxIdentifierContacts: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicApiV1InboxesInboxIdentifierContactsContactIdentifier: t.procedure
    .input(z.object({ inbox_identifier: z.string(), contact_identifier: z.string() }))
    .output(PublicContactSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPublicApiV1InboxesInboxIdentifierContactsContactIdentifier: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversations: t.procedure
    .input(
      z.object({
        inbox_identifier: z.string(),
        contact_identifier: z.string(),
        identifier_hash: z.string().exactOptional(),
      }),
    )
    .output(z.array(PublicConversationSchema).meta({ description: 'Array of conversations' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationId:
    t.procedure
      .input(
        z.object({
          inbox_identifier: z.string(),
          contact_identifier: z.string(),
          identifier_hash: z.string().exactOptional(),
          conversation_id: z.int(),
        }),
      )
      .output(PublicConversationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleStatus:
    t.procedure
      .input(
        z.object({
          inbox_identifier: z.string(),
          contact_identifier: z.string(),
          identifier_hash: z.string().exactOptional(),
          conversation_id: z.int(),
        }),
      )
      .output(PublicConversationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleTyping:
    t.procedure
      .input(
        z.object({
          inbox_identifier: z.string(),
          contact_identifier: z.string(),
          identifier_hash: z.string().exactOptional(),
          conversation_id: z.int(),
          typing_status: z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdUpdateLastSeen:
    t.procedure
      .input(
        z.object({
          inbox_identifier: z.string(),
          contact_identifier: z.string(),
          identifier_hash: z.string().exactOptional(),
          conversation_id: z.int(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessages:
    t.procedure
      .input(
        z.object({
          inbox_identifier: z.string(),
          contact_identifier: z.string(),
          identifier_hash: z.string().exactOptional(),
          conversation_id: z.int(),
        }),
      )
      .output(z.array(PublicMessageSchema).meta({ description: 'Array of messages' }))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessages:
    t.procedure
      .input(
        z.object({
          inbox_identifier: z.string(),
          contact_identifier: z.string(),
          identifier_hash: z.string().exactOptional(),
          conversation_id: z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesMessageId:
    t.procedure
      .input(
        z.object({
          inbox_identifier: z.string(),
          contact_identifier: z.string(),
          identifier_hash: z.string().exactOptional(),
          conversation_id: z.int(),
          message_id: z.int(),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
