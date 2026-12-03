import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ActionSchema,
  ChannelSchema,
  ConversationIdSchema,
  ConversationPropertiesSchema,
  DisplayNameSchema,
  EventBodySchema,
  EventIdSchema,
  EventMethodSchema,
  EventRetrievedSchema,
  EventTypeSchema,
  EventUrlSchema,
  FormatSchema,
  HrefConversationSchema,
  HrefEventSchema,
  HrefMemberSchema,
  ImageUrlSchema,
  InitiatorSchema,
  KnockerIdSchema,
  LinksConversationSchema,
  LinksConversationsListSchema,
  MediaSchema,
  MemberActionSchema,
  MemberIdInvitingSchema,
  MemberIdSchema,
  MemberStateSchema,
  NameConversationSchema,
  NameUserSchema,
  PageSizeSchema,
  RecordIndexSchema,
  SplitSchema,
  TimestampResConversationSchema,
  TimestampResEventSchema,
  TimestampResMemberSchema,
  UserIdSchema,
} from '../components'

const t = initTRPC.create()

export const conversationsRouter = t.router({
  getConversations: t.procedure
    .input(
      z.object({
        date_start: z
          .string()
          .meta({ examples: ['2018-01-01 10:00:00'] })
          .exactOptional(),
        date_end: z
          .string()
          .meta({ examples: ['2018-01-01 12:00:00'] })
          .exactOptional(),
        page_size: PageSizeSchema.exactOptional(),
        record_index: RecordIndexSchema.exactOptional(),
        order: z.enum(['asc', 'desc', 'ASC', 'DESC']).default('asc').exactOptional(),
      }),
    )
    .output(
      z.object({
        _embedded: z
          .object({
            conversations: z.array(
              z
                .looseObject({
                  _links: z
                    .object({
                      self: z
                        .object({ href: HrefConversationSchema.exactOptional() })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  name: NameConversationSchema,
                  uuid: ConversationIdSchema,
                })
                .refine((val) => ['href'].every((key) => key in val)),
            ),
          })
          .meta({
            description:
              'A list of conversation objects. See the [get details of a specific conversation](#retrieveConversation) response fields for a description of the nested objects',
          }),
        _links: LinksConversationsListSchema,
        count: z
          .number()
          .meta({
            description: 'The total number of records returned by your request.',
            examples: ['100'],
          }),
        page_size: PageSizeSchema,
        record_index: RecordIndexSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversations: t.procedure
    .input(
      z.object({
        display_name: DisplayNameSchema.exactOptional(),
        image_url: ImageUrlSchema.exactOptional(),
        name: NameConversationSchema.exactOptional(),
        properties: ConversationPropertiesSchema.exactOptional(),
      }),
    )
    .output(z.object({ href: HrefConversationSchema, id: ConversationIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversationId: t.procedure
    .input(z.object({ conversation_id: z.string() }))
    .output(
      z
        .object({
          _links: LinksConversationSchema.exactOptional(),
          api_key: z.string().meta({ description: 'The API key for your account' }).exactOptional(),
          display_name: DisplayNameSchema.exactOptional(),
          members: z
            .array(
              z.object({
                channel: ChannelSchema.exactOptional(),
                initiator: InitiatorSchema.exactOptional(),
                member_id: MemberIdSchema.exactOptional(),
                name: NameUserSchema.exactOptional(),
                state: MemberStateSchema.exactOptional(),
                timestamp: TimestampResMemberSchema.exactOptional(),
                user_id: UserIdSchema.exactOptional(),
              }),
            )
            .meta({ description: 'Users associated to this conversation as members' })
            .exactOptional(),
          name: NameConversationSchema.exactOptional(),
          numbers: z.object({}).exactOptional(),
          properties: z
            .object({
              video: z
                .boolean()
                .meta({ examples: [false] })
                .exactOptional(),
            })
            .exactOptional(),
          sequence_number: z
            .string()
            .meta({
              description:
                'The last Event ID in this conversation. This ID can be used to [retrieve a specific event](#getEvent)',
              examples: ['1'],
            })
            .exactOptional(),
          timestamp: TimestampResConversationSchema.exactOptional(),
          uuid: ConversationIdSchema,
        })
        .meta({ description: 'Conversation Object' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsConversationId: t.procedure
    .input(
      z.object({
        conversation_id: z.string(),
        display_name: DisplayNameSchema.exactOptional(),
        image_url: ImageUrlSchema.exactOptional(),
        name: NameConversationSchema.exactOptional(),
        properties: ConversationPropertiesSchema.exactOptional(),
      }),
    )
    .output(z.object({ href: HrefConversationSchema, id: ConversationIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConversationId: t.procedure
    .input(z.object({ conversation_id: z.string() }))
    .output(z.object({}).meta({ description: 'Empty JSON payload', examples: [{}] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversationIdEvents: t.procedure
    .input(z.object({ conversation_id: z.string() }))
    .output(z.array(EventRetrievedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConversationIdEvents: t.procedure
    .input(
      z.object({
        conversation_id: z.string(),
        body: EventBodySchema.exactOptional(),
        from: MemberIdSchema,
        to: MemberIdSchema.exactOptional(),
        type: EventTypeSchema,
      }),
    )
    .output(
      z
        .object({
          href: HrefEventSchema.exactOptional(),
          id: EventIdSchema.exactOptional(),
          timestamp: TimestampResEventSchema.exactOptional(),
        })
        .meta({ description: 'Create New Event Response Payload Object' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversationIdEventsEventId: t.procedure
    .input(z.object({ conversation_id: z.string(), event_id: z.string() }))
    .output(EventRetrievedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConversationIdEventsEventId: t.procedure
    .input(z.object({ conversation_id: z.string(), event_id: z.string() }))
    .output(z.object({}).meta({ description: 'Empty JSON payload', examples: [{}] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversationIdMembers: t.procedure
    .input(z.object({ conversation_id: z.string() }))
    .output(
      z.array(
        z.object({
          name: NameUserSchema,
          state: MemberStateSchema,
          user_id: UserIdSchema,
          user_name: NameUserSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConversationIdMembers: t.procedure
    .input(
      z.object({
        conversation_id: z.string(),
        action: MemberActionSchema.exactOptional(),
        channel: ChannelSchema,
        knocking_id: KnockerIdSchema.exactOptional(),
        media: MediaSchema.exactOptional(),
        member_id: MemberIdSchema.exactOptional(),
        member_id_inviting: MemberIdInvitingSchema.exactOptional(),
        user_id: UserIdSchema,
      }),
    )
    .output(
      z.object({
        channel: ChannelSchema.exactOptional(),
        href: HrefMemberSchema.exactOptional(),
        id: MemberIdSchema.exactOptional(),
        initiator: InitiatorSchema.exactOptional(),
        state: MemberStateSchema.exactOptional(),
        timestamp: TimestampResMemberSchema.exactOptional(),
        user_id: UserIdSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversationIdMembersMemberId: t.procedure
    .input(z.object({ conversation_id: z.string(), member_id: z.string() }))
    .output(
      z.object({ href: HrefMemberSchema.exactOptional(), id: MemberIdSchema.exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsConversationIdMembersMemberId: t.procedure
    .input(
      z.object({
        conversation_id: z.string(),
        member_id: z.string(),
        action: MemberActionSchema.exactOptional(),
        channel: ChannelSchema.exactOptional(),
      }),
    )
    .output(
      z.object({ href: HrefMemberSchema.exactOptional(), id: MemberIdSchema.exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConversationIdMembersMemberId: t.procedure
    .input(z.object({ conversation_id: z.string(), member_id: z.string() }))
    .output(z.object({}).meta({ description: 'Empty JSON payload', examples: [{}] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsConversationIdRecord: t.procedure
    .input(
      z.object({
        conversation_id: z.string(),
        action: ActionSchema,
        event_method: EventMethodSchema.exactOptional(),
        event_url: EventUrlSchema.exactOptional(),
        format: FormatSchema.exactOptional(),
        split: SplitSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
