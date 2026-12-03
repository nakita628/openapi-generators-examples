import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AssignConversationRequestSchema,
  CloseConversationRequestSchema,
  ConversationAttributeListSchema,
  ConversationAttributeSchema,
  ConversationDeletedSchema,
  ConversationListSchema,
  ConversationParticipantsResponseSchema,
  ConversationSchema,
  ConversationStreamTokenSchema,
  CreateConversationAttributeRequestSchema,
  CreateConversationRequestSchema,
  CreateConversationStreamTokenRequestSchema,
  CustomAttributesRequestSchema,
  CustomerRequestSchema,
  DeletedConversationListSchema,
  HandlingEventListSchema,
  HitlEventListSchema,
  MessageSchema,
  MultipleFilterSearchRequestSchema,
  OpenConversationRequestSchema,
  RatedConversationSchema,
  RedactConversationRequestSchema,
  ReplyConversationRequestSchema,
  SideConversationListSchema,
  SingleFilterSearchRequestSchema,
  SnoozeConversationRequestSchema,
  StartingAfterPagingSchema,
  TagSchema,
  TicketRequestCustomAttributesSchema,
  TicketSchema,
} from '../components'

const t = initTRPC.create()

export const conversationsRouter = t.router({
  postConversationsConversationIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String,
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
  deleteConversationsConversationIdTagsTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String,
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
  getConversations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(150)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          starting_after: Schema.optionalKey(Schema.String),
          include_monitors: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          include_scorecards: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversations: t.procedure
    .input(Schema.toStandardSchemaV1(CreateConversationRequestSchema))
    .output(Schema.toStandardSchemaV1(MessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.Number.check(Schema.isInt()),
          display_as: Schema.optionalKey(Schema.String),
          include_translations: Schema.optionalKey(Schema.Boolean),
          include_email_history: Schema.optionalKey(Schema.Boolean),
          parts_created_after: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          parts_created_before: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          include_monitors: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          include_scorecards: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsConversationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.Number.check(Schema.isInt()),
          display_as: Schema.optionalKey(Schema.String),
          read: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Mark a conversation as read within Intercom.',
              jsonSchemaExamples: [true],
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The title given to the conversation',
              jsonSchemaExamples: ['Conversation Title'],
            }),
          ),
          custom_attributes: Schema.optionalKey(CustomAttributesRequestSchema),
          company_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the company that the conversation is associated with. The unique identifier for the company which is given by Intercom. Set to nil to remove company.',
              jsonSchemaExamples: ['5f4d3c1c-7b1b-4d7d-a97e-6095715c6632'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConversationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.Number.check(Schema.isInt()),
          retain_metrics: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationDeletedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_monitors: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          include_scorecards: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          query: Schema.Union([SingleFilterSearchRequestSchema, MultipleFilterSearchRequestSchema]),
          pagination: Schema.optionalKey(StartingAfterPagingSchema),
          sort: Schema.Struct({
            field: Schema.String.annotate({
              description:
                "The field to sort by, one of the searchable fields listed for the endpoint. Some fields can't be sorted; the endpoint's Sorting section says which. A missing `field`, or one that isn't searchable, returns a `400` error with the code `invalid_field`.",
              jsonSchemaExamples: ['updated_at'],
            }),
            order: Schema.Literals(['ascending', 'descending'])
              .pipe(Schema.withDecodingDefault(Effect.succeed('descending')))
              .annotate({ description: 'The sort order.', jsonSchemaExamples: ['descending'] }),
          }).annotate({
            description:
              "How to sort the results. Without it, the endpoint's default order is used.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConversationIdReply: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ conversation_id: Schema.String, body: ReplyConversationRequestSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConversationIdParts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String,
          body: Schema.Union([
            CloseConversationRequestSchema,
            SnoozeConversationRequestSchema,
            OpenConversationRequestSchema,
            AssignConversationRequestSchema,
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConversationIdCustomers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String,
          admin_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The `id` of the admin who is adding the new participant. Send this to act as an admin.',
              jsonSchemaExamples: ['12345'],
            }),
          ),
          intercom_user_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The identifier, as given by Intercom, of the contact who is adding the new participant. Send this, `user_id` or `email` to act as a contact.',
              jsonSchemaExamples: ['6329bd9ffe4e2e91dac76188'],
            }),
          ),
          user_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The `external_id` you have defined for the contact who is adding the new participant.',
              jsonSchemaExamples: ['2e91dac761886329bd9ffe4e'],
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The email of the contact who is adding the new participant.',
              jsonSchemaExamples: ['winstonsmith@truth.org'],
            }),
          ),
          customer: CustomerRequestSchema.annotate({
            description:
              'The contact to add as a participant. Identify them with exactly one of `intercom_user_id`, `user_id` or `email`.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationParticipantsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConversationIdCustomersContactId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String,
          contact_id: Schema.String,
          admin_id: Schema.String.annotate({
            description: 'The `id` of the admin who is performing the action.',
            jsonSchemaExamples: ['5017690'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationParticipantsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsIdHandlingEvents: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(HandlingEventListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsIdHitlEvents: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(HitlEventListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsIdSideConversations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)).pipe(
            Schema.withDecodingDefault(Effect.succeed(25)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SideConversationListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConversationIdRating: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String,
          intercom_user_id: Schema.String.annotate({
            description: 'The unique identifier for the contact the rating request was sent to.',
            jsonSchemaExamples: ['6541f0a2c3d4e5f607182930'],
          }),
          rating: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(5),
          ).annotate({ description: 'The rating, from 1 to 5.', jsonSchemaExamples: [4] }),
          remark: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Free text from the contact to go with the rating.',
              jsonSchemaExamples: ['Fast and friendly'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RatedConversationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsRedact: t.procedure
    .input(Schema.toStandardSchemaV1(RedactConversationRequestSchema))
    .output(Schema.toStandardSchemaV1(ConversationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsIdMerge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          merge_into_conversation_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The ID of the primary (target) conversation to merge into.',
            jsonSchemaExamples: [456],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConversationIdConvert: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.Number.check(Schema.isInt()),
          ticket_type_id: Schema.String.annotate({
            description: 'The ID of the type of ticket you want to convert the conversation to',
            jsonSchemaExamples: ['1234'],
          }),
          ticket_state_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the ticket state associated with the ticket type.',
            }),
          ),
          attributes: Schema.optionalKey(TicketRequestCustomAttributesSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TicketSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsDeleted: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(60)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          order: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeletedConversationListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsStreamToken: t.procedure
    .input(Schema.toStandardSchemaV1(CreateConversationStreamTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(ConversationStreamTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsStreamToken: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ external_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ include_archived: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationAttributeListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsAttributes: t.procedure
    .input(Schema.toStandardSchemaV1(CreateConversationAttributeRequestSchema))
    .output(Schema.toStandardSchemaV1(ConversationAttributeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsAttributesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(ConversationAttributeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsAttributesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the attribute.',
              jsonSchemaExamples: ['api_test_renamed'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Readable description of the attribute.',
              jsonSchemaExamples: ['Updated via API'],
            }),
          ),
          multiline: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: '(String data type only) Whether this string attribute is multiline.',
              jsonSchemaExamples: [false],
            }),
          ),
          required: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether this attribute is required.',
              jsonSchemaExamples: [false],
            }),
          ),
          visible_to_team_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Team IDs that can see this attribute. Empty array means all teams.',
              jsonSchemaExamples: [[]],
            }),
          ),
          reference: Schema.optionalKey(
            Schema.Struct({
              type: Schema.Literals(['one', 'many']).annotate({
                description: 'The cardinality of the relationship: `one` or `many`.',
              }),
              object_type_id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The ID of the related custom object type.',
                }),
              ),
            }).annotate({
              description:
                '(Relationship data type only) Reference configuration for related objects.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationAttributeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsAttributesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(ConversationAttributeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsAttributesIdOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          label: Schema.String.annotate({
            description: 'The label for the new option.',
            jsonSchemaExamples: ['High'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationAttributeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsAttributesIdOptionsOptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          option_id: Schema.String,
          label: Schema.String.annotate({
            description: 'The updated label for the option.',
            jsonSchemaExamples: ['Renamed'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationAttributeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsAttributesIdOptionsOptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.Number.check(Schema.isInt()), option_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationAttributeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
