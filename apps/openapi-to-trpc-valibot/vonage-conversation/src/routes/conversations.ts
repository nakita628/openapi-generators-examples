import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        date_start: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2018-01-01 10:00:00'] })),
        ),
        date_end: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2018-01-01 12:00:00'] }))),
        page_size: v.optional(PageSizeSchema),
        record_index: v.optional(RecordIndexSchema),
        order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC']), 'asc'),
      }),
    )
    .output(
      v.object({
        _embedded: v.pipe(
          v.object({
            conversations: v.array(
              v.pipe(
                v.looseObject({
                  _links: v.optional(
                    v.partial(
                      v.object({ self: v.partial(v.object({ href: HrefConversationSchema })) }),
                    ),
                  ),
                  name: NameConversationSchema,
                  uuid: ConversationIdSchema,
                }),
                v.check((input) => ['href'].every((key) => key in input)),
              ),
            ),
          }),
          v.description(
            'A list of conversation objects. See the [get details of a specific conversation](#retrieveConversation) response fields for a description of the nested objects',
          ),
        ),
        _links: LinksConversationsListSchema,
        count: v.pipe(
          v.number(),
          v.description('The total number of records returned by your request.'),
          v.metadata({ examples: ['100'] }),
        ),
        page_size: PageSizeSchema,
        record_index: RecordIndexSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversations: t.procedure
    .input(
      v.partial(
        v.object({
          display_name: DisplayNameSchema,
          image_url: ImageUrlSchema,
          name: NameConversationSchema,
          properties: ConversationPropertiesSchema,
        }),
      ),
    )
    .output(v.object({ href: HrefConversationSchema, id: ConversationIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversationId: t.procedure
    .input(v.object({ conversation_id: v.string() }))
    .output(
      v.pipe(
        v.object({
          _links: v.optional(LinksConversationSchema),
          api_key: v.optional(v.pipe(v.string(), v.description('The API key for your account'))),
          display_name: v.optional(DisplayNameSchema),
          members: v.optional(
            v.pipe(
              v.array(
                v.partial(
                  v.object({
                    channel: ChannelSchema,
                    initiator: InitiatorSchema,
                    member_id: MemberIdSchema,
                    name: NameUserSchema,
                    state: MemberStateSchema,
                    timestamp: TimestampResMemberSchema,
                    user_id: UserIdSchema,
                  }),
                ),
              ),
              v.description('Users associated to this conversation as members'),
            ),
          ),
          name: v.optional(NameConversationSchema),
          numbers: v.optional(v.partial(v.object({}))),
          properties: v.optional(
            v.partial(v.object({ video: v.pipe(v.boolean(), v.metadata({ examples: [false] })) })),
          ),
          sequence_number: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The last Event ID in this conversation. This ID can be used to [retrieve a specific event](#getEvent)',
              ),
              v.metadata({ examples: ['1'] }),
            ),
          ),
          timestamp: v.optional(TimestampResConversationSchema),
          uuid: ConversationIdSchema,
        }),
        v.description('Conversation Object'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsConversationId: t.procedure
    .input(
      v.object({
        conversation_id: v.string(),
        display_name: v.optional(DisplayNameSchema),
        image_url: v.optional(ImageUrlSchema),
        name: v.optional(NameConversationSchema),
        properties: v.optional(ConversationPropertiesSchema),
      }),
    )
    .output(v.object({ href: HrefConversationSchema, id: ConversationIdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConversationId: t.procedure
    .input(v.object({ conversation_id: v.string() }))
    .output(
      v.pipe(v.object({}), v.description('Empty JSON payload'), v.metadata({ examples: [{}] })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversationIdEvents: t.procedure
    .input(v.object({ conversation_id: v.string() }))
    .output(v.array(EventRetrievedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsConversationIdEvents: t.procedure
    .input(
      v.object({
        conversation_id: v.string(),
        body: v.optional(EventBodySchema),
        from: MemberIdSchema,
        to: v.optional(MemberIdSchema),
        type: EventTypeSchema,
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            href: HrefEventSchema,
            id: EventIdSchema,
            timestamp: TimestampResEventSchema,
          }),
        ),
        v.description('Create New Event Response Payload Object'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversationIdEventsEventId: t.procedure
    .input(v.object({ conversation_id: v.string(), event_id: v.string() }))
    .output(EventRetrievedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConversationIdEventsEventId: t.procedure
    .input(v.object({ conversation_id: v.string(), event_id: v.string() }))
    .output(
      v.pipe(v.object({}), v.description('Empty JSON payload'), v.metadata({ examples: [{}] })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversationIdMembers: t.procedure
    .input(v.object({ conversation_id: v.string() }))
    .output(
      v.array(
        v.object({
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
      v.object({
        conversation_id: v.string(),
        action: v.optional(MemberActionSchema),
        channel: ChannelSchema,
        knocking_id: v.optional(KnockerIdSchema),
        media: v.optional(MediaSchema),
        member_id: v.optional(MemberIdSchema),
        member_id_inviting: v.optional(MemberIdInvitingSchema),
        user_id: UserIdSchema,
      }),
    )
    .output(
      v.partial(
        v.object({
          channel: ChannelSchema,
          href: HrefMemberSchema,
          id: MemberIdSchema,
          initiator: InitiatorSchema,
          state: MemberStateSchema,
          timestamp: TimestampResMemberSchema,
          user_id: UserIdSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsConversationIdMembersMemberId: t.procedure
    .input(v.object({ conversation_id: v.string(), member_id: v.string() }))
    .output(v.partial(v.object({ href: HrefMemberSchema, id: MemberIdSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsConversationIdMembersMemberId: t.procedure
    .input(
      v.object({
        conversation_id: v.string(),
        member_id: v.string(),
        action: v.optional(MemberActionSchema),
        channel: v.optional(ChannelSchema),
      }),
    )
    .output(v.partial(v.object({ href: HrefMemberSchema, id: MemberIdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsConversationIdMembersMemberId: t.procedure
    .input(v.object({ conversation_id: v.string(), member_id: v.string() }))
    .output(
      v.pipe(v.object({}), v.description('Empty JSON payload'), v.metadata({ examples: [{}] })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsConversationIdRecord: t.procedure
    .input(
      v.object({
        conversation_id: v.string(),
        action: ActionSchema,
        event_method: v.optional(EventMethodSchema),
        event_url: v.optional(EventUrlSchema),
        format: v.optional(FormatSchema),
        split: v.optional(SplitSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
