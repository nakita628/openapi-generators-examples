import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        ticket_id: z
          .string()
          .meta({
            description:
              'The id of the ticket to target.\n{% admonition type="info" name="Not the Inbox ticket ID" %}\nThis is the internal `id` field from the API response, not the `ticket_id` displayed in the Intercom Inbox (e.g., #12345). Use the `id` value from the ticket object returned by the API.\n{% /admonition %}\n',
            examples: ['123'],
          }),
        skip_notifications: z
          .boolean()
          .meta({
            description: 'Option to disable notifications when replying to a Ticket.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(TicketReplySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTicketsTicketIdTags: t.procedure
    .input(
      z.object({
        ticket_id: z.string(),
        id: z
          .string()
          .meta({
            description: 'The unique identifier for the tag which is given by Intercom',
            examples: ['7522907'],
          }),
        admin_id: z
          .string()
          .meta({
            description: 'The unique identifier for the admin which is given by Intercom.',
            examples: ['780'],
          }),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTicketsTicketIdTagsTagId: t.procedure
    .input(
      z.object({
        ticket_id: z.string(),
        tag_id: z.string(),
        admin_id: z
          .string()
          .meta({
            description: 'The unique identifier for the admin which is given by Intercom.',
            examples: ['123'],
          }),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTicketsTicketIdLinkedConversations: t.procedure
    .input(
      z.object({
        ticket_id: z.string(),
        conversation_id: z
          .string()
          .meta({
            description:
              'The unique identifier (given by Intercom) for the conversation or customer ticket to link to the tracker ticket.',
            examples: ['204'],
          }),
      }),
    )
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTicketsTicketIdLinkedConversationsId: t.procedure
    .input(z.object({ ticket_id: z.string(), id: z.string() }))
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
    .input(z.object({ ticket_id: z.string() }))
    .output(TicketSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTicketsTicketId: t.procedure
    .input(
      z.object({
        ticket_id: z.string(),
        skip_notifications: z
          .boolean()
          .meta({
            description: 'Option to disable notifications when a Ticket is updated.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(TicketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTicketsTicketId: t.procedure
    .input(z.object({ ticket_id: z.string() }))
    .output(TicketDeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTicketsTicketIdChangeType: t.procedure
    .input(
      z.object({
        ticket_id: z.string(),
        ticket_type_id: z
          .string()
          .meta({
            description:
              'The ID of the new ticket type. Must be in the same category as the current type.',
            examples: ['1234'],
          }),
        ticket_state_id: z
          .string()
          .meta({
            description: 'The ID of the ticket state for the new ticket type.',
            examples: ['5678'],
          }),
        ticket_attributes: z
          .object({})
          .meta({
            description:
              'The attributes to set on the ticket for the new type. Attributes matching by name and type are transferred automatically from the old type; values provided here override the transferred values.',
            examples: [{ _default_title_: 'example', _default_description_: 'having a problem' }],
          })
          .exactOptional(),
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
