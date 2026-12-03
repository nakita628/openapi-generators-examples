import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateTicketTypeRequestSchema,
  TicketTypeAttributeSchema,
  TicketTypeListSchema,
  TicketTypeSchema,
} from '../components'

const t = initTRPC.create()

export const ticketTypesRouter = t.router({
  postTicketTypesTicketTypeIdAttributes: t.procedure
    .input(
      z.object({
        ticket_type_id: z.string(),
        name: z
          .string()
          .meta({
            description: 'The name of the ticket type attribute',
            examples: ['Bug Priority'],
          }),
        description: z
          .string()
          .meta({
            description: 'The description of the attribute presented to the teammate or contact',
            examples: ['Priority level of the bug'],
          })
          .exactOptional(),
        data_type: z
          .enum(['string', 'list', 'integer', 'decimal', 'boolean', 'datetime', 'files'])
          .meta({ description: 'The data type of the attribute', examples: ['string'] }),
        required_to_create: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether the attribute is required to be filled in when teammates are creating the ticket in Inbox.',
            examples: [false],
          })
          .exactOptional(),
        required_to_create_for_contacts: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether the attribute is required to be filled in when contacts are creating the ticket in Messenger.',
            examples: [false],
          })
          .exactOptional(),
        visible_on_create: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Whether the attribute is visible to teammates when creating a ticket in Inbox.',
            examples: [true],
          })
          .exactOptional(),
        visible_to_contacts: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Whether the attribute is visible to contacts when creating a ticket in Messenger.',
            examples: [true],
          })
          .exactOptional(),
        multiline: z
          .boolean()
          .meta({
            description:
              'Whether the attribute allows multiple lines of text (only applicable to string attributes)',
            examples: [false],
          })
          .exactOptional(),
        list_items: z
          .string()
          .meta({
            description:
              'A comma delimited list of items for the attribute value (only applicable to list attributes)',
            examples: ['Low Priority,Medium Priority,High Priority'],
          })
          .exactOptional(),
        allow_multiple_values: z
          .boolean()
          .meta({
            description:
              'Whether the attribute allows multiple files to be attached to it (only applicable to file attributes)',
            examples: [false],
          })
          .exactOptional(),
      }),
    )
    .output(TicketTypeAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTicketTypesTicketTypeIdAttributesAttributeId: t.procedure
    .input(
      z.object({
        ticket_type_id: z.string(),
        attribute_id: z.string(),
        name: z
          .string()
          .meta({
            description: 'The name of the ticket type attribute',
            examples: ['Bug Priority'],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'The description of the attribute presented to the teammate or contact',
            examples: ['Priority level of the bug'],
          })
          .exactOptional(),
        required_to_create: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether the attribute is required to be filled in when teammates are creating the ticket in Inbox.',
            examples: [false],
          })
          .exactOptional(),
        required_to_create_for_contacts: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether the attribute is required to be filled in when contacts are creating the ticket in Messenger.',
            examples: [false],
          })
          .exactOptional(),
        visible_on_create: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Whether the attribute is visible to teammates when creating a ticket in Inbox.',
            examples: [true],
          })
          .exactOptional(),
        visible_to_contacts: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Whether the attribute is visible to contacts when creating a ticket in Messenger.',
            examples: [true],
          })
          .exactOptional(),
        multiline: z
          .boolean()
          .meta({
            description:
              'Whether the attribute allows multiple lines of text (only applicable to string attributes)',
            examples: [false],
          })
          .exactOptional(),
        list_items: z
          .string()
          .meta({
            description:
              'A comma delimited list of items for the attribute value (only applicable to list attributes)',
            examples: ['Low Priority,Medium Priority,High Priority'],
          })
          .exactOptional(),
        allow_multiple_values: z
          .boolean()
          .meta({
            description:
              'Whether the attribute allows multiple files to be attached to it (only applicable to file attributes)',
            examples: [false],
          })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({
            description:
              'Whether the attribute should be archived and not shown during creation of the ticket (it will still be present on previously created tickets)',
            examples: [false],
          })
          .exactOptional(),
      }),
    )
    .output(TicketTypeAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTicketTypes: t.procedure.output(TicketTypeListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTicketTypes: t.procedure
    .input(CreateTicketTypeRequestSchema)
    .output(TicketTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTicketTypesTicketTypeId: t.procedure
    .input(z.object({ ticket_type_id: z.string() }))
    .output(TicketTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTicketTypesTicketTypeId: t.procedure
    .input(
      z.object({
        ticket_type_id: z.string(),
        name: z
          .string()
          .meta({ description: 'The name of the ticket type.', examples: ['Bug'] })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'The description of the ticket type.',
            examples: ['A bug has been occured'],
          })
          .exactOptional(),
        category: z
          .enum(['Customer', 'Back-office', 'Tracker'])
          .meta({ description: 'Category of the Ticket Type.', examples: ['Customer'] })
          .exactOptional(),
        icon: z
          .string()
          .default('🎟️')
          .meta({ description: 'The icon of the ticket type.', examples: ['🐞'] })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({ description: 'The archived status of the ticket type.', examples: [false] })
          .exactOptional(),
        is_internal: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether the tickets associated with this ticket type are intended for internal use only or will be shared with customers. This is currently a limited attribute.',
            examples: [false],
          })
          .exactOptional(),
      }),
    )
    .output(TicketTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
