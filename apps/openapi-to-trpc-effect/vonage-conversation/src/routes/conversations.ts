import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date_start: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2018-01-01 10:00:00'] }),
          ),
          date_end: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2018-01-01 12:00:00'] }),
          ),
          page_size: Schema.optionalKey(PageSizeSchema),
          record_index: Schema.optionalKey(RecordIndexSchema),
          order: Schema.Literals(['asc', 'desc', 'ASC', 'DESC']).pipe(
            Schema.withDecodingDefault(Effect.succeed('asc')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _embedded: Schema.Struct({
            conversations: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  _links: Schema.optionalKey(
                    Schema.Struct({
                      self: Schema.optionalKey(
                        Schema.Struct({ href: Schema.optionalKey(HrefConversationSchema) }),
                      ),
                    }),
                  ),
                  name: NameConversationSchema,
                  uuid: ConversationIdSchema,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(Schema.makeFilter((input) => ['href'].every((key) => key in input))),
            ),
          }).annotate({
            description:
              'A list of conversation objects. See the [get details of a specific conversation](#retrieveConversation) response fields for a description of the nested objects',
          }),
          _links: LinksConversationsListSchema,
          count: Schema.Number.annotate({
            description: 'The total number of records returned by your request.',
            jsonSchemaExamples: ['100'],
          }),
          page_size: PageSizeSchema,
          record_index: RecordIndexSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          display_name: Schema.optionalKey(DisplayNameSchema),
          image_url: Schema.optionalKey(ImageUrlSchema),
          name: Schema.optionalKey(NameConversationSchema),
          properties: Schema.optionalKey(ConversationPropertiesSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ href: HrefConversationSchema, id: ConversationIdSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          _links: Schema.optionalKey(LinksConversationSchema),
          api_key: Schema.optionalKey(
            Schema.String.annotate({ description: 'The API key for your account' }),
          ),
          display_name: Schema.optionalKey(DisplayNameSchema),
          members: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                channel: Schema.optionalKey(ChannelSchema),
                initiator: Schema.optionalKey(InitiatorSchema),
                member_id: Schema.optionalKey(MemberIdSchema),
                name: Schema.optionalKey(NameUserSchema),
                state: Schema.optionalKey(MemberStateSchema),
                timestamp: Schema.optionalKey(TimestampResMemberSchema),
                user_id: Schema.optionalKey(UserIdSchema),
              }),
            ).annotate({ description: 'Users associated to this conversation as members' }),
          ),
          name: Schema.optionalKey(NameConversationSchema),
          numbers: Schema.optionalKey(Schema.Struct({})),
          properties: Schema.optionalKey(
            Schema.Struct({
              video: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
            }),
          ),
          sequence_number: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The last Event ID in this conversation. This ID can be used to [retrieve a specific event](#getEvent)',
              jsonSchemaExamples: ['1'],
            }),
          ),
          timestamp: Schema.optionalKey(TimestampResConversationSchema),
          uuid: ConversationIdSchema,
        }).annotate({ description: 'Conversation Object' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsConversationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String,
          display_name: Schema.optionalKey(DisplayNameSchema),
          image_url: Schema.optionalKey(ImageUrlSchema),
          name: Schema.optionalKey(NameConversationSchema),
          properties: Schema.optionalKey(ConversationPropertiesSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ href: HrefConversationSchema, id: ConversationIdSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConversationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({ description: 'Empty JSON payload', jsonSchemaExamples: [{}] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversationIdEvents: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(EventRetrievedSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConversationIdEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String,
          body: Schema.optionalKey(EventBodySchema),
          from: MemberIdSchema,
          to: Schema.optionalKey(MemberIdSchema),
          type: EventTypeSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          href: Schema.optionalKey(HrefEventSchema),
          id: Schema.optionalKey(EventIdSchema),
          timestamp: Schema.optionalKey(TimestampResEventSchema),
        }).annotate({ description: 'Create New Event Response Payload Object' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversationIdEventsEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ conversation_id: Schema.String, event_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EventRetrievedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConversationIdEventsEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ conversation_id: Schema.String, event_id: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({ description: 'Empty JSON payload', jsonSchemaExamples: [{}] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversationIdMembers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            name: NameUserSchema,
            state: MemberStateSchema,
            user_id: UserIdSchema,
            user_name: NameUserSchema,
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConversationIdMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String,
          action: Schema.optionalKey(MemberActionSchema),
          channel: ChannelSchema,
          knocking_id: Schema.optionalKey(KnockerIdSchema),
          media: Schema.optionalKey(MediaSchema),
          member_id: Schema.optionalKey(MemberIdSchema),
          member_id_inviting: Schema.optionalKey(MemberIdInvitingSchema),
          user_id: UserIdSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel: Schema.optionalKey(ChannelSchema),
          href: Schema.optionalKey(HrefMemberSchema),
          id: Schema.optionalKey(MemberIdSchema),
          initiator: Schema.optionalKey(InitiatorSchema),
          state: Schema.optionalKey(MemberStateSchema),
          timestamp: Schema.optionalKey(TimestampResMemberSchema),
          user_id: Schema.optionalKey(UserIdSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversationIdMembersMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ conversation_id: Schema.String, member_id: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          href: Schema.optionalKey(HrefMemberSchema),
          id: Schema.optionalKey(MemberIdSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsConversationIdMembersMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String,
          member_id: Schema.String,
          action: Schema.optionalKey(MemberActionSchema),
          channel: Schema.optionalKey(ChannelSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          href: Schema.optionalKey(HrefMemberSchema),
          id: Schema.optionalKey(MemberIdSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConversationIdMembersMemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ conversation_id: Schema.String, member_id: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({ description: 'Empty JSON payload', jsonSchemaExamples: [{}] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsConversationIdRecord: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String,
          action: ActionSchema,
          event_method: Schema.optionalKey(EventMethodSchema),
          event_url: Schema.optionalKey(EventUrlSchema),
          format: Schema.optionalKey(FormatSchema),
          split: Schema.optionalKey(SplitSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
