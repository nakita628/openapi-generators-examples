import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ inbox_identifier: v.string() }))
    .output(PublicInboxSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicApiV1InboxesInboxIdentifierContacts: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicApiV1InboxesInboxIdentifierContactsContactIdentifier: t.procedure
    .input(v.object({ inbox_identifier: v.string(), contact_identifier: v.string() }))
    .output(PublicContactSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPublicApiV1InboxesInboxIdentifierContactsContactIdentifier: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversations: t.procedure
    .input(
      v.object({
        inbox_identifier: v.string(),
        contact_identifier: v.string(),
        identifier_hash: v.optional(v.string()),
      }),
    )
    .output(v.pipe(v.array(PublicConversationSchema), v.description('Array of conversations')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationId:
    t.procedure
      .input(
        v.object({
          inbox_identifier: v.string(),
          contact_identifier: v.string(),
          identifier_hash: v.optional(v.string()),
          conversation_id: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(PublicConversationSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleStatus:
    t.procedure
      .input(
        v.object({
          inbox_identifier: v.string(),
          contact_identifier: v.string(),
          identifier_hash: v.optional(v.string()),
          conversation_id: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(PublicConversationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleTyping:
    t.procedure
      .input(
        v.object({
          inbox_identifier: v.string(),
          contact_identifier: v.string(),
          identifier_hash: v.optional(v.string()),
          conversation_id: v.pipe(v.number(), v.integer()),
          typing_status: v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdUpdateLastSeen:
    t.procedure
      .input(
        v.object({
          inbox_identifier: v.string(),
          contact_identifier: v.string(),
          identifier_hash: v.optional(v.string()),
          conversation_id: v.pipe(v.number(), v.integer()),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessages:
    t.procedure
      .input(
        v.object({
          inbox_identifier: v.string(),
          contact_identifier: v.string(),
          identifier_hash: v.optional(v.string()),
          conversation_id: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(v.pipe(v.array(PublicMessageSchema), v.description('Array of messages')))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessages:
    t.procedure
      .input(
        v.object({
          inbox_identifier: v.string(),
          contact_identifier: v.string(),
          identifier_hash: v.optional(v.string()),
          conversation_id: v.pipe(v.number(), v.integer()),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesMessageId:
    t.procedure
      .input(
        v.object({
          inbox_identifier: v.string(),
          contact_identifier: v.string(),
          identifier_hash: v.optional(v.string()),
          conversation_id: v.pipe(v.number(), v.integer()),
          message_id: v.pipe(v.number(), v.integer()),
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
