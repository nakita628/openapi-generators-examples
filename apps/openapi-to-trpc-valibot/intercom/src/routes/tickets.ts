import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        ticket_id: v.pipe(
          v.string(),
          v.description(
            'The id of the ticket to target.\n{% admonition type="info" name="Not the Inbox ticket ID" %}\nThis is the internal `id` field from the API response, not the `ticket_id` displayed in the Intercom Inbox (e.g., #12345). Use the `id` value from the ticket object returned by the API.\n{% /admonition %}\n',
          ),
          v.metadata({ examples: ['123'] }),
        ),
        skip_notifications: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Option to disable notifications when replying to a Ticket.'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(TicketReplySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTicketsTicketIdTags: t.procedure
    .input(
      v.object({
        ticket_id: v.string(),
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for the tag which is given by Intercom'),
          v.metadata({ examples: ['7522907'] }),
        ),
        admin_id: v.pipe(
          v.string(),
          v.description('The unique identifier for the admin which is given by Intercom.'),
          v.metadata({ examples: ['780'] }),
        ),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTicketsTicketIdTagsTagId: t.procedure
    .input(
      v.object({
        ticket_id: v.string(),
        tag_id: v.string(),
        admin_id: v.pipe(
          v.string(),
          v.description('The unique identifier for the admin which is given by Intercom.'),
          v.metadata({ examples: ['123'] }),
        ),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTicketsTicketIdLinkedConversations: t.procedure
    .input(
      v.object({
        ticket_id: v.string(),
        conversation_id: v.pipe(
          v.string(),
          v.description(
            'The unique identifier (given by Intercom) for the conversation or customer ticket to link to the tracker ticket.',
          ),
          v.metadata({ examples: ['204'] }),
        ),
      }),
    )
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTicketsTicketIdLinkedConversationsId: t.procedure
    .input(v.object({ ticket_id: v.string(), id: v.string() }))
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTickets: t.procedure
    .input(CreateTicketRequestSchema)
    .output(TicketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTicketsEnqueue: t.procedure
    .input(CreateTicketRequestSchema)
    .output(JobsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTicketsTicketId: t.procedure
    .input(v.object({ ticket_id: v.string() }))
    .output(TicketSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTicketsTicketId: t.procedure
    .input(
      v.object({
        ticket_id: v.string(),
        skip_notifications: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Option to disable notifications when a Ticket is updated.'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(TicketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTicketsTicketId: t.procedure
    .input(v.object({ ticket_id: v.string() }))
    .output(TicketDeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTicketsTicketIdChangeType: t.procedure
    .input(
      v.object({
        ticket_id: v.string(),
        ticket_type_id: v.pipe(
          v.string(),
          v.description(
            'The ID of the new ticket type. Must be in the same category as the current type.',
          ),
          v.metadata({ examples: ['1234'] }),
        ),
        ticket_state_id: v.pipe(
          v.string(),
          v.description('The ID of the ticket state for the new ticket type.'),
          v.metadata({ examples: ['5678'] }),
        ),
        ticket_attributes: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'The attributes to set on the ticket for the new type. Attributes matching by name and type are transferred automatically from the old type; values provided here override the transferred values.',
            ),
            v.metadata({
              examples: [{ _default_title_: 'example', _default_description_: 'having a problem' }],
            }),
          ),
        ),
      }),
    )
    .output(TicketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTicketsSearch: t.procedure
    .input(SearchRequestSchema)
    .output(TicketListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
