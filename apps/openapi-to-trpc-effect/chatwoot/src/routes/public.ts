import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ inbox_identifier: Schema.String })))
    .output(Schema.toStandardSchemaV1(PublicInboxSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicApiV1InboxesInboxIdentifierContacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_identifier: Schema.String,
          identifier: Schema.optionalKey(
            Schema.String.annotate({
              description: 'External identifier of the contact',
              jsonSchemaExamples: ['1234567890'],
            }),
          ),
          identifier_hash: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Identifier hash prepared for HMAC authentication',
              jsonSchemaExamples: [
                'e93275d4eba0e5679ad55f5360af00444e2a888df9b0afa3e8b691c3173725f9',
              ],
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Email of the contact',
              jsonSchemaExamples: ['alice@acme.inc'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the contact',
              jsonSchemaExamples: ['Alice'],
            }),
          ),
          phone_number: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Phone number of the contact',
              jsonSchemaExamples: ['+123456789'],
            }),
          ),
          avatar: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description: 'Send the form data with the avatar image binary or use the avatar_url',
            }),
          ),
          custom_attributes: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Custom attributes of the customer',
              jsonSchemaExamples: [{}],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicContactSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicApiV1InboxesInboxIdentifierContactsContactIdentifier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ inbox_identifier: Schema.String, contact_identifier: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicContactSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPublicApiV1InboxesInboxIdentifierContactsContactIdentifier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_identifier: Schema.String,
          contact_identifier: Schema.String,
          identifier: Schema.optionalKey(
            Schema.String.annotate({
              description: 'External identifier of the contact',
              jsonSchemaExamples: ['1234567890'],
            }),
          ),
          identifier_hash: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Identifier hash prepared for HMAC authentication',
              jsonSchemaExamples: [
                'e93275d4eba0e5679ad55f5360af00444e2a888df9b0afa3e8b691c3173725f9',
              ],
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Email of the contact',
              jsonSchemaExamples: ['alice@acme.inc'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the contact',
              jsonSchemaExamples: ['Alice'],
            }),
          ),
          phone_number: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Phone number of the contact',
              jsonSchemaExamples: ['+123456789'],
            }),
          ),
          avatar: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description: 'Send the form data with the avatar image binary or use the avatar_url',
            }),
          ),
          custom_attributes: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Custom attributes of the customer',
              jsonSchemaExamples: [{}],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicContactRecordSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_identifier: Schema.String,
          contact_identifier: Schema.String,
          identifier_hash: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(PublicConversationSchema).annotate({ description: 'Array of conversations' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_identifier: Schema.String,
          contact_identifier: Schema.String,
          identifier_hash: Schema.optionalKey(Schema.String),
          custom_attributes: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Custom attributes of the conversation',
              jsonSchemaExamples: [{}],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicConversationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            inbox_identifier: Schema.String,
            contact_identifier: Schema.String,
            identifier_hash: Schema.optionalKey(Schema.String),
            conversation_id: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(PublicConversationSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleStatus:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            inbox_identifier: Schema.String,
            contact_identifier: Schema.String,
            identifier_hash: Schema.optionalKey(Schema.String),
            conversation_id: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(PublicConversationSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleTyping:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            inbox_identifier: Schema.String,
            contact_identifier: Schema.String,
            identifier_hash: Schema.optionalKey(Schema.String),
            conversation_id: Schema.Number.check(Schema.isInt()),
            typing_status: Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdUpdateLastSeen:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            inbox_identifier: Schema.String,
            contact_identifier: Schema.String,
            identifier_hash: Schema.optionalKey(Schema.String),
            conversation_id: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessages:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            inbox_identifier: Schema.String,
            contact_identifier: Schema.String,
            identifier_hash: Schema.optionalKey(Schema.String),
            conversation_id: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Array(PublicMessageSchema).annotate({ description: 'Array of messages' }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessages:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            inbox_identifier: Schema.String,
            contact_identifier: Schema.String,
            identifier_hash: Schema.optionalKey(Schema.String),
            conversation_id: Schema.Number.check(Schema.isInt()),
            content: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Content for the message',
                jsonSchemaExamples: ['Hello, how can I help you?'],
              }),
            ),
            echo_id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Temporary identifier which will be passed back via websockets',
                jsonSchemaExamples: ['1234567890'],
              }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(PublicMessageSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesMessageId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            inbox_identifier: Schema.String,
            contact_identifier: Schema.String,
            identifier_hash: Schema.optionalKey(Schema.String),
            conversation_id: Schema.Number.check(Schema.isInt()),
            message_id: Schema.Number.check(Schema.isInt()),
            submitted_values: Schema.optionalKey(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The name of the submiitted value',
                    jsonSchemaExamples: ['My Name'],
                  }),
                ),
                title: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The title of the submitted value',
                    jsonSchemaExamples: ['My Title'],
                  }),
                ),
                value: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The value of the submitted value',
                    jsonSchemaExamples: ['value'],
                  }),
                ),
                csat_survey_response: Schema.optionalKey(
                  Schema.Struct({
                    feedback_message: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The feedback message of the CSAT survey response',
                        jsonSchemaExamples: ['Great service!'],
                      }),
                    ),
                    rating: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'The rating of the CSAT survey response',
                        jsonSchemaExamples: [5],
                      }),
                    ),
                  }).annotate({ description: 'The CSAT survey response' }),
                ),
              }).annotate({ description: 'Replies to the Bot Message Types' }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(PublicMessageSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
