import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        conversation_id: z.string(),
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
  deleteConversationsConversationIdTagsTagId: t.procedure
    .input(
      z.object({
        conversation_id: z.string(),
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
  getConversations: t.procedure
    .input(
      z.object({
        per_page: z.int().max(150).default(20).exactOptional(),
        starting_after: z.string().exactOptional(),
        include_monitors: z.boolean().default(false).exactOptional(),
        include_scorecards: z.boolean().default(false).exactOptional(),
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
      z.object({
        conversation_id: z.int(),
        display_as: z.string().exactOptional(),
        include_translations: z.boolean().exactOptional(),
        include_email_history: z.boolean().exactOptional(),
        parts_created_after: z.int().exactOptional(),
        parts_created_before: z.int().exactOptional(),
        include_monitors: z.boolean().default(false).exactOptional(),
        include_scorecards: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(ConversationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsConversationId: t.procedure
    .input(
      z.object({
        conversation_id: z.int(),
        display_as: z.string().exactOptional(),
        read: z
          .boolean()
          .meta({ description: 'Mark a conversation as read within Intercom.', examples: [true] })
          .exactOptional(),
        title: z
          .string()
          .meta({
            description: 'The title given to the conversation',
            examples: ['Conversation Title'],
          })
          .exactOptional(),
        custom_attributes: CustomAttributesRequestSchema.exactOptional(),
        company_id: z
          .string()
          .meta({
            description:
              'The ID of the company that the conversation is associated with. The unique identifier for the company which is given by Intercom. Set to nil to remove company.',
            examples: ['5f4d3c1c-7b1b-4d7d-a97e-6095715c6632'],
          })
          .exactOptional(),
      }),
    )
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConversationId: t.procedure
    .input(z.object({ conversation_id: z.int(), retain_metrics: z.boolean().exactOptional() }))
    .output(ConversationDeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsSearch: t.procedure
    .input(
      z.object({
        include_monitors: z.boolean().default(false).exactOptional(),
        include_scorecards: z.boolean().default(false).exactOptional(),
        query: z.xor([SingleFilterSearchRequestSchema, MultipleFilterSearchRequestSchema]),
        pagination: StartingAfterPagingSchema.exactOptional(),
        sort: z
          .object({
            field: z
              .string()
              .meta({
                description:
                  "The field to sort by, one of the searchable fields listed for the endpoint. Some fields can't be sorted; the endpoint's Sorting section says which. A missing `field`, or one that isn't searchable, returns a `400` error with the code `invalid_field`.",
                examples: ['updated_at'],
              }),
            order: z
              .enum(['ascending', 'descending'])
              .default('descending')
              .meta({ description: 'The sort order.', examples: ['descending'] })
              .exactOptional(),
          })
          .meta({
            description:
              "How to sort the results. Without it, the endpoint's default order is used.",
          })
          .exactOptional(),
      }),
    )
    .output(ConversationListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConversationIdReply: t.procedure
    .input(z.object({ conversation_id: z.string(), body: ReplyConversationRequestSchema }))
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConversationIdParts: t.procedure
    .input(
      z.object({
        conversation_id: z.string(),
        body: z.xor([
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
      z.object({
        conversation_id: z.string(),
        admin_id: z
          .string()
          .meta({
            description:
              'The `id` of the admin who is adding the new participant. Send this to act as an admin.',
            examples: ['12345'],
          })
          .exactOptional(),
        intercom_user_id: z
          .string()
          .meta({
            description:
              'The identifier, as given by Intercom, of the contact who is adding the new participant. Send this, `user_id` or `email` to act as a contact.',
            examples: ['6329bd9ffe4e2e91dac76188'],
          })
          .exactOptional(),
        user_id: z
          .string()
          .meta({
            description:
              'The `external_id` you have defined for the contact who is adding the new participant.',
            examples: ['2e91dac761886329bd9ffe4e'],
          })
          .exactOptional(),
        email: z
          .string()
          .meta({
            description: 'The email of the contact who is adding the new participant.',
            examples: ['winstonsmith@truth.org'],
          })
          .exactOptional(),
        customer: CustomerRequestSchema.meta({
          description:
            'The contact to add as a participant. Identify them with exactly one of `intercom_user_id`, `user_id` or `email`.',
        }),
      }),
    )
    .output(ConversationParticipantsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConversationIdCustomersContactId: t.procedure
    .input(
      z.object({
        conversation_id: z.string(),
        contact_id: z.string(),
        admin_id: z
          .string()
          .meta({
            description: 'The `id` of the admin who is performing the action.',
            examples: ['5017690'],
          }),
      }),
    )
    .output(ConversationParticipantsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsIdHandlingEvents: t.procedure
    .input(z.object({ id: z.string() }))
    .output(HandlingEventListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsIdHitlEvents: t.procedure
    .input(z.object({ id: z.string() }))
    .output(HitlEventListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsIdSideConversations: t.procedure
    .input(
      z.object({
        id: z.string(),
        page: z.int().default(1).exactOptional(),
        per_page: z.int().max(50).default(25).exactOptional(),
      }),
    )
    .output(SideConversationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConversationIdRating: t.procedure
    .input(
      z.object({
        conversation_id: z.string(),
        intercom_user_id: z
          .string()
          .meta({
            description: 'The unique identifier for the contact the rating request was sent to.',
            examples: ['6541f0a2c3d4e5f607182930'],
          }),
        rating: z
          .int()
          .min(1)
          .max(5)
          .meta({ description: 'The rating, from 1 to 5.', examples: [4] }),
        remark: z
          .string()
          .meta({
            description: 'Free text from the contact to go with the rating.',
            examples: ['Fast and friendly'],
          })
          .exactOptional(),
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
      z.object({
        id: z.string(),
        merge_into_conversation_id: z
          .int()
          .meta({
            description: 'The ID of the primary (target) conversation to merge into.',
            examples: [456],
          }),
      }),
    )
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConversationIdConvert: t.procedure
    .input(
      z.object({
        conversation_id: z.int(),
        ticket_type_id: z
          .string()
          .meta({
            description: 'The ID of the type of ticket you want to convert the conversation to',
            examples: ['1234'],
          }),
        ticket_state_id: z
          .string()
          .meta({ description: 'The ID of the ticket state associated with the ticket type.' })
          .exactOptional(),
        attributes: TicketRequestCustomAttributesSchema.exactOptional(),
      }),
    )
    .output(TicketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsDeleted: t.procedure
    .input(
      z.object({
        page: z.int().exactOptional(),
        per_page: z.int().max(60).default(20).exactOptional(),
        order: z.string().exactOptional(),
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
    .input(z.object({ external_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsAttributes: t.procedure
    .input(z.object({ include_archived: z.boolean().exactOptional() }))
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
    .input(z.object({ id: z.int() }))
    .output(ConversationAttributeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsAttributesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        name: z
          .string()
          .meta({ description: 'Name of the attribute.', examples: ['api_test_renamed'] })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'Readable description of the attribute.',
            examples: ['Updated via API'],
          })
          .exactOptional(),
        multiline: z
          .boolean()
          .meta({
            description: '(String data type only) Whether this string attribute is multiline.',
            examples: [false],
          })
          .exactOptional(),
        required: z
          .boolean()
          .meta({ description: 'Whether this attribute is required.', examples: [false] })
          .exactOptional(),
        visible_to_team_ids: z
          .array(z.string())
          .meta({
            description: 'Team IDs that can see this attribute. Empty array means all teams.',
            examples: [[]],
          })
          .exactOptional(),
        reference: z
          .object({
            type: z
              .enum(['one', 'many'])
              .meta({ description: 'The cardinality of the relationship: `one` or `many`.' }),
            object_type_id: z
              .string()
              .meta({ description: 'The ID of the related custom object type.' })
              .exactOptional(),
          })
          .meta({
            description:
              '(Relationship data type only) Reference configuration for related objects.',
          })
          .exactOptional(),
      }),
    )
    .output(ConversationAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsAttributesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(ConversationAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsAttributesIdOptions: t.procedure
    .input(
      z.object({
        id: z.int(),
        label: z
          .string()
          .meta({ description: 'The label for the new option.', examples: ['High'] }),
      }),
    )
    .output(ConversationAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsAttributesIdOptionsOptionId: t.procedure
    .input(
      z.object({
        id: z.int(),
        option_id: z.string(),
        label: z
          .string()
          .meta({ description: 'The updated label for the option.', examples: ['Renamed'] }),
      }),
    )
    .output(ConversationAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsAttributesIdOptionsOptionId: t.procedure
    .input(z.object({ id: z.int(), option_id: z.string() }))
    .output(ConversationAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
