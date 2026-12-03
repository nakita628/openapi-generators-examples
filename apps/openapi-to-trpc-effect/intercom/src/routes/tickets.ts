import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ConversationSchema,
  CreateTicketRequestSchema,
  JobsSchema,
  SearchRequestSchema,
  TagSchema,
  TicketDeletedSchema,
  TicketListSchema,
  TicketReplySchema,
  TicketSchema,
} from '../components'

const t = initTRPC.create()

export const ticketsRouter = t.router({
  postTicketsTicketIdReply: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.String.annotate({
            description:
              'The id of the ticket to target.\n{% admonition type="info" name="Not the Inbox ticket ID" %}\nThis is the internal `id` field from the API response, not the `ticket_id` displayed in the Intercom Inbox (e.g., #12345). Use the `id` value from the ticket object returned by the API.\n{% /admonition %}\n',
            jsonSchemaExamples: ['123'],
          }),
          skip_notifications: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Option to disable notifications when replying to a Ticket.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketReplySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTicketsTicketIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.String,
          id: Schema.String.annotate({
            description: 'The unique identifier for the tag which is given by Intercom',
            jsonSchemaExamples: ['7522907'],
          }),
          admin_id: Schema.String.annotate({
            description: 'The unique identifier for the admin which is given by Intercom.',
            jsonSchemaExamples: ['780'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTicketsTicketIdTagsTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.String,
          tag_id: Schema.String,
          admin_id: Schema.String.annotate({
            description: 'The unique identifier for the admin which is given by Intercom.',
            jsonSchemaExamples: ['123'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTicketsTicketIdLinkedConversations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.String,
          conversation_id: Schema.String.annotate({
            description:
              'The unique identifier (given by Intercom) for the conversation or customer ticket to link to the tracker ticket.',
            jsonSchemaExamples: ['204'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTicketsTicketIdLinkedConversationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ ticket_id: Schema.String, id: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(ConversationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTickets: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTicketRequestSchema))
    .output(Schema.toStandardSchemaV1(TicketSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTicketsEnqueue: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTicketRequestSchema))
    .output(Schema.toStandardSchemaV1(JobsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTicketsTicketId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ticket_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TicketSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTicketsTicketId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.String,
          skip_notifications: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Option to disable notifications when a Ticket is updated.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTicketsTicketId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ticket_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TicketDeletedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTicketsTicketIdChangeType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_id: Schema.String,
          ticket_type_id: Schema.String.annotate({
            description:
              'The ID of the new ticket type. Must be in the same category as the current type.',
            jsonSchemaExamples: ['1234'],
          }),
          ticket_state_id: Schema.String.annotate({
            description: 'The ID of the ticket state for the new ticket type.',
            jsonSchemaExamples: ['5678'],
          }),
          ticket_attributes: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'The attributes to set on the ticket for the new type. Attributes matching by name and type are transferred automatically from the old type; values provided here override the transferred values.',
              jsonSchemaExamples: [
                { _default_title_: 'example', _default_description_: 'having a problem' },
              ],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTicketsSearch: t.procedure
    .input(Schema.toStandardSchemaV1(SearchRequestSchema))
    .output(Schema.toStandardSchemaV1(TicketListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
