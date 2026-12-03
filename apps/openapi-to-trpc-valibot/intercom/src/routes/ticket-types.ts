import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        ticket_type_id: v.string(),
        name: v.pipe(
          v.string(),
          v.description('The name of the ticket type attribute'),
          v.metadata({ examples: ['Bug Priority'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the attribute presented to the teammate or contact'),
            v.metadata({ examples: ['Priority level of the bug'] }),
          ),
        ),
        data_type: v.pipe(
          v.picklist(['string', 'list', 'integer', 'decimal', 'boolean', 'datetime', 'files']),
          v.description('The data type of the attribute'),
          v.metadata({ examples: ['string'] }),
        ),
        required_to_create: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the attribute is required to be filled in when teammates are creating the ticket in Inbox.',
          ),
          v.metadata({ examples: [false] }),
        ),
        required_to_create_for_contacts: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the attribute is required to be filled in when contacts are creating the ticket in Messenger.',
          ),
          v.metadata({ examples: [false] }),
        ),
        visible_on_create: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Whether the attribute is visible to teammates when creating a ticket in Inbox.',
          ),
          v.metadata({ examples: [true] }),
        ),
        visible_to_contacts: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Whether the attribute is visible to contacts when creating a ticket in Messenger.',
          ),
          v.metadata({ examples: [true] }),
        ),
        multiline: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the attribute allows multiple lines of text (only applicable to string attributes)',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        list_items: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma delimited list of items for the attribute value (only applicable to list attributes)',
            ),
            v.metadata({ examples: ['Low Priority,Medium Priority,High Priority'] }),
          ),
        ),
        allow_multiple_values: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the attribute allows multiple files to be attached to it (only applicable to file attributes)',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    )
    .output(TicketTypeAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTicketTypesTicketTypeIdAttributesAttributeId: t.procedure
    .input(
      v.object({
        ticket_type_id: v.string(),
        attribute_id: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the ticket type attribute'),
            v.metadata({ examples: ['Bug Priority'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the attribute presented to the teammate or contact'),
            v.metadata({ examples: ['Priority level of the bug'] }),
          ),
        ),
        required_to_create: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the attribute is required to be filled in when teammates are creating the ticket in Inbox.',
          ),
          v.metadata({ examples: [false] }),
        ),
        required_to_create_for_contacts: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the attribute is required to be filled in when contacts are creating the ticket in Messenger.',
          ),
          v.metadata({ examples: [false] }),
        ),
        visible_on_create: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Whether the attribute is visible to teammates when creating a ticket in Inbox.',
          ),
          v.metadata({ examples: [true] }),
        ),
        visible_to_contacts: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Whether the attribute is visible to contacts when creating a ticket in Messenger.',
          ),
          v.metadata({ examples: [true] }),
        ),
        multiline: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the attribute allows multiple lines of text (only applicable to string attributes)',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        list_items: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma delimited list of items for the attribute value (only applicable to list attributes)',
            ),
            v.metadata({ examples: ['Low Priority,Medium Priority,High Priority'] }),
          ),
        ),
        allow_multiple_values: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the attribute allows multiple files to be attached to it (only applicable to file attributes)',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        archived: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the attribute should be archived and not shown during creation of the ticket (it will still be present on previously created tickets)',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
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
    .input(v.object({ ticket_type_id: v.string() }))
    .output(TicketTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTicketTypesTicketTypeId: t.procedure
    .input(
      v.object({
        ticket_type_id: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the ticket type.'),
            v.metadata({ examples: ['Bug'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the ticket type.'),
            v.metadata({ examples: ['A bug has been occured'] }),
          ),
        ),
        category: v.optional(
          v.pipe(
            v.picklist(['Customer', 'Back-office', 'Tracker']),
            v.description('Category of the Ticket Type.'),
            v.metadata({ examples: ['Customer'] }),
          ),
        ),
        icon: v.pipe(
          v.optional(v.string(), '🎟️'),
          v.description('The icon of the ticket type.'),
          v.metadata({ examples: ['🐞'] }),
        ),
        archived: v.optional(
          v.pipe(
            v.boolean(),
            v.description('The archived status of the ticket type.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        is_internal: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the tickets associated with this ticket type are intended for internal use only or will be shared with customers. This is currently a limited attribute.',
          ),
          v.metadata({ examples: [false] }),
        ),
      }),
    )
    .output(TicketTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
