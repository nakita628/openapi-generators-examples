import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_type_id: Schema.String,
          name: Schema.String.annotate({
            description: 'The name of the ticket type attribute',
            jsonSchemaExamples: ['Bug Priority'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the attribute presented to the teammate or contact',
              jsonSchemaExamples: ['Priority level of the bug'],
            }),
          ),
          data_type: Schema.Literals([
            'string',
            'list',
            'integer',
            'decimal',
            'boolean',
            'datetime',
            'files',
          ]).annotate({
            description: 'The data type of the attribute',
            jsonSchemaExamples: ['string'],
          }),
          required_to_create: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether the attribute is required to be filled in when teammates are creating the ticket in Inbox.',
            jsonSchemaExamples: [false],
          }),
          required_to_create_for_contacts: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether the attribute is required to be filled in when contacts are creating the ticket in Messenger.',
            jsonSchemaExamples: [false],
          }),
          visible_on_create: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'Whether the attribute is visible to teammates when creating a ticket in Inbox.',
            jsonSchemaExamples: [true],
          }),
          visible_to_contacts: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'Whether the attribute is visible to contacts when creating a ticket in Messenger.',
            jsonSchemaExamples: [true],
          }),
          multiline: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the attribute allows multiple lines of text (only applicable to string attributes)',
              jsonSchemaExamples: [false],
            }),
          ),
          list_items: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma delimited list of items for the attribute value (only applicable to list attributes)',
              jsonSchemaExamples: ['Low Priority,Medium Priority,High Priority'],
            }),
          ),
          allow_multiple_values: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the attribute allows multiple files to be attached to it (only applicable to file attributes)',
              jsonSchemaExamples: [false],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketTypeAttributeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTicketTypesTicketTypeIdAttributesAttributeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_type_id: Schema.String,
          attribute_id: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the ticket type attribute',
              jsonSchemaExamples: ['Bug Priority'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the attribute presented to the teammate or contact',
              jsonSchemaExamples: ['Priority level of the bug'],
            }),
          ),
          required_to_create: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether the attribute is required to be filled in when teammates are creating the ticket in Inbox.',
            jsonSchemaExamples: [false],
          }),
          required_to_create_for_contacts: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether the attribute is required to be filled in when contacts are creating the ticket in Messenger.',
            jsonSchemaExamples: [false],
          }),
          visible_on_create: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'Whether the attribute is visible to teammates when creating a ticket in Inbox.',
            jsonSchemaExamples: [true],
          }),
          visible_to_contacts: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'Whether the attribute is visible to contacts when creating a ticket in Messenger.',
            jsonSchemaExamples: [true],
          }),
          multiline: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the attribute allows multiple lines of text (only applicable to string attributes)',
              jsonSchemaExamples: [false],
            }),
          ),
          list_items: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A comma delimited list of items for the attribute value (only applicable to list attributes)',
              jsonSchemaExamples: ['Low Priority,Medium Priority,High Priority'],
            }),
          ),
          allow_multiple_values: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the attribute allows multiple files to be attached to it (only applicable to file attributes)',
              jsonSchemaExamples: [false],
            }),
          ),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the attribute should be archived and not shown during creation of the ticket (it will still be present on previously created tickets)',
              jsonSchemaExamples: [false],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketTypeAttributeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTicketTypes: t.procedure.output(Schema.toStandardSchemaV1(TicketTypeListSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTicketTypes: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTicketTypeRequestSchema))
    .output(Schema.toStandardSchemaV1(TicketTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTicketTypesTicketTypeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ticket_type_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TicketTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTicketTypesTicketTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ticket_type_id: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the ticket type.',
              jsonSchemaExamples: ['Bug'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the ticket type.',
              jsonSchemaExamples: ['A bug has been occured'],
            }),
          ),
          category: Schema.optionalKey(
            Schema.Literals(['Customer', 'Back-office', 'Tracker']).annotate({
              description: 'Category of the Ticket Type.',
              jsonSchemaExamples: ['Customer'],
            }),
          ),
          icon: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('🎟️'))).annotate({
            description: 'The icon of the ticket type.',
            jsonSchemaExamples: ['🐞'],
          }),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'The archived status of the ticket type.',
              jsonSchemaExamples: [false],
            }),
          ),
          is_internal: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether the tickets associated with this ticket type are intended for internal use only or will be shared with customers. This is currently a limited attribute.',
            jsonSchemaExamples: [false],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
