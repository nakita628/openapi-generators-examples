import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        conversation_id: v.string(),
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
  deleteConversationsConversationIdTagsTagId: t.procedure
    .input(
      v.object({
        conversation_id: v.string(),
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
  getConversations: t.procedure
    .input(
      v.object({
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(150)), 20),
        starting_after: v.optional(v.string()),
        include_monitors: v.optional(v.boolean(), false),
        include_scorecards: v.optional(v.boolean(), false),
      }),
    )
    .output(ConversationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversations: t.procedure
    .input(CreateConversationRequestSchema)
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversationId: t.procedure
    .input(
      v.object({
        conversation_id: v.pipe(v.number(), v.integer()),
        display_as: v.optional(v.string()),
        include_translations: v.optional(v.boolean()),
        include_email_history: v.optional(v.boolean()),
        parts_created_after: v.optional(v.pipe(v.number(), v.integer())),
        parts_created_before: v.optional(v.pipe(v.number(), v.integer())),
        include_monitors: v.optional(v.boolean(), false),
        include_scorecards: v.optional(v.boolean(), false),
      }),
    )
    .output(ConversationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsConversationId: t.procedure
    .input(
      v.object({
        conversation_id: v.pipe(v.number(), v.integer()),
        display_as: v.optional(v.string()),
        read: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Mark a conversation as read within Intercom.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description('The title given to the conversation'),
            v.metadata({ examples: ['Conversation Title'] }),
          ),
        ),
        custom_attributes: v.optional(CustomAttributesRequestSchema),
        company_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the company that the conversation is associated with. The unique identifier for the company which is given by Intercom. Set to nil to remove company.',
            ),
            v.metadata({ examples: ['5f4d3c1c-7b1b-4d7d-a97e-6095715c6632'] }),
          ),
        ),
      }),
    )
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConversationId: t.procedure
    .input(
      v.object({
        conversation_id: v.pipe(v.number(), v.integer()),
        retain_metrics: v.optional(v.boolean()),
      }),
    )
    .output(ConversationDeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsSearch: t.procedure
    .input(
      v.object({
        include_monitors: v.optional(v.boolean(), false),
        include_scorecards: v.optional(v.boolean(), false),
        query: v.union([SingleFilterSearchRequestSchema, MultipleFilterSearchRequestSchema]),
        pagination: v.optional(StartingAfterPagingSchema),
        sort: v.optional(
          v.pipe(
            v.object({
              field: v.pipe(
                v.string(),
                v.description(
                  "The field to sort by, one of the searchable fields listed for the endpoint. Some fields can't be sorted; the endpoint's Sorting section says which. A missing `field`, or one that isn't searchable, returns a `400` error with the code `invalid_field`.",
                ),
                v.metadata({ examples: ['updated_at'] }),
              ),
              order: v.pipe(
                v.optional(v.picklist(['ascending', 'descending']), 'descending'),
                v.description('The sort order.'),
                v.metadata({ examples: ['descending'] }),
              ),
            }),
            v.description(
              "How to sort the results. Without it, the endpoint's default order is used.",
            ),
          ),
        ),
      }),
    )
    .output(ConversationListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConversationIdReply: t.procedure
    .input(v.object({ conversation_id: v.string(), body: ReplyConversationRequestSchema }))
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConversationIdParts: t.procedure
    .input(
      v.object({
        conversation_id: v.string(),
        body: v.union([
          CloseConversationRequestSchema,
          SnoozeConversationRequestSchema,
          OpenConversationRequestSchema,
          AssignConversationRequestSchema,
        ]),
      }),
    )
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConversationIdCustomers: t.procedure
    .input(
      v.object({
        conversation_id: v.string(),
        admin_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The `id` of the admin who is adding the new participant. Send this to act as an admin.',
            ),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        intercom_user_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The identifier, as given by Intercom, of the contact who is adding the new participant. Send this, `user_id` or `email` to act as a contact.',
            ),
            v.metadata({ examples: ['6329bd9ffe4e2e91dac76188'] }),
          ),
        ),
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The `external_id` you have defined for the contact who is adding the new participant.',
            ),
            v.metadata({ examples: ['2e91dac761886329bd9ffe4e'] }),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('The email of the contact who is adding the new participant.'),
            v.metadata({ examples: ['winstonsmith@truth.org'] }),
          ),
        ),
        customer: v.pipe(
          CustomerRequestSchema,
          v.description(
            'The contact to add as a participant. Identify them with exactly one of `intercom_user_id`, `user_id` or `email`.',
          ),
        ),
      }),
    )
    .output(ConversationParticipantsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConversationIdCustomersContactId: t.procedure
    .input(
      v.object({
        conversation_id: v.string(),
        contact_id: v.string(),
        admin_id: v.pipe(
          v.string(),
          v.description('The `id` of the admin who is performing the action.'),
          v.metadata({ examples: ['5017690'] }),
        ),
      }),
    )
    .output(ConversationParticipantsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsIdHandlingEvents: t.procedure
    .input(v.object({ id: v.string() }))
    .output(HandlingEventListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsIdHitlEvents: t.procedure
    .input(v.object({ id: v.string() }))
    .output(HitlEventListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsIdSideConversations: t.procedure
    .input(
      v.object({
        id: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(50)), 25),
      }),
    )
    .output(SideConversationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConversationIdRating: t.procedure
    .input(
      v.object({
        conversation_id: v.string(),
        intercom_user_id: v.pipe(
          v.string(),
          v.description('The unique identifier for the contact the rating request was sent to.'),
          v.metadata({ examples: ['6541f0a2c3d4e5f607182930'] }),
        ),
        rating: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)),
          v.description('The rating, from 1 to 5.'),
          v.metadata({ examples: [4] }),
        ),
        remark: v.optional(
          v.pipe(
            v.string(),
            v.description('Free text from the contact to go with the rating.'),
            v.metadata({ examples: ['Fast and friendly'] }),
          ),
        ),
      }),
    )
    .output(RatedConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsRedact: t.procedure
    .input(RedactConversationRequestSchema)
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsIdMerge: t.procedure
    .input(
      v.object({
        id: v.string(),
        merge_into_conversation_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The ID of the primary (target) conversation to merge into.'),
          v.metadata({ examples: [456] }),
        ),
      }),
    )
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConversationIdConvert: t.procedure
    .input(
      v.object({
        conversation_id: v.pipe(v.number(), v.integer()),
        ticket_type_id: v.pipe(
          v.string(),
          v.description('The ID of the type of ticket you want to convert the conversation to'),
          v.metadata({ examples: ['1234'] }),
        ),
        ticket_state_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the ticket state associated with the ticket type.'),
          ),
        ),
        attributes: v.optional(TicketRequestCustomAttributesSchema),
      }),
    )
    .output(TicketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsDeleted: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(60)), 20),
        order: v.optional(v.string()),
      }),
    )
    .output(DeletedConversationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsStreamToken: t.procedure
    .input(CreateConversationStreamTokenRequestSchema)
    .output(ConversationStreamTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsStreamToken: t.procedure
    .input(v.object({ external_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsAttributes: t.procedure
    .input(v.partial(v.object({ include_archived: v.boolean() })))
    .output(ConversationAttributeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsAttributes: t.procedure
    .input(CreateConversationAttributeRequestSchema)
    .output(ConversationAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsAttributesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(ConversationAttributeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsAttributesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the attribute.'),
            v.metadata({ examples: ['api_test_renamed'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Readable description of the attribute.'),
            v.metadata({ examples: ['Updated via API'] }),
          ),
        ),
        multiline: v.optional(
          v.pipe(
            v.boolean(),
            v.description('(String data type only) Whether this string attribute is multiline.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        required: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether this attribute is required.'),
            v.metadata({ examples: [false] }),
          ),
        ),
        visible_to_team_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Team IDs that can see this attribute. Empty array means all teams.'),
            v.metadata({ examples: [[]] }),
          ),
        ),
        reference: v.optional(
          v.pipe(
            v.object({
              type: v.pipe(
                v.picklist(['one', 'many']),
                v.description('The cardinality of the relationship: `one` or `many`.'),
              ),
              object_type_id: v.optional(
                v.pipe(v.string(), v.description('The ID of the related custom object type.')),
              ),
            }),
            v.description(
              '(Relationship data type only) Reference configuration for related objects.',
            ),
          ),
        ),
      }),
    )
    .output(ConversationAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsAttributesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(ConversationAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsAttributesIdOptions: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        label: v.pipe(
          v.string(),
          v.description('The label for the new option.'),
          v.metadata({ examples: ['High'] }),
        ),
      }),
    )
    .output(ConversationAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsAttributesIdOptionsOptionId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        option_id: v.string(),
        label: v.pipe(
          v.string(),
          v.description('The updated label for the option.'),
          v.metadata({ examples: ['Renamed'] }),
        ),
      }),
    )
    .output(ConversationAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsAttributesIdOptionsOptionId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()), option_id: v.string() }))
    .output(ConversationAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
