import * as v from 'valibot'

export const HrefConversationSchema = v.pipe(
  v.pipe(v.string(), v.url()),
  v.description('A link towards a conversation included in Conversation API'),
  v.metadata({
    examples: ['https://api.nexmo.com/v0.1/conversations/CON-63f61863-4a51-4f6b-86e1-46edebio0391'],
  }),
)

export type HrefConversationSchema = v.InferOutput<typeof HrefConversationSchema>

export const LinksConversationSchema = v.partial(
  v.object({ self: v.partial(v.object({ href: HrefConversationSchema })) }),
)

export type LinksConversationSchema = v.InferOutput<typeof LinksConversationSchema>

export const HrefConversationsListSchema = v.pipe(
  v.pipe(v.string(), v.url()),
  v.description('A link towards a conversations list included in Conversation API'),
  v.metadata({
    examples: ['https://api.nexmo.com/v0.1/conversations?page_size=2&record_index=10&'],
  }),
)

export type HrefConversationsListSchema = v.InferOutput<typeof HrefConversationsListSchema>

export const LinksConversationsListSchema = v.pipe(
  v.object({ self: v.object({ href: HrefConversationsListSchema }) }),
  v.description(
    'A series of links between resources in this API in the http://stateless.co/hal_specification.html.',
  ),
)

export type LinksConversationsListSchema = v.InferOutput<typeof LinksConversationsListSchema>

export const ActionSchema = v.pipe(
  v.picklist(['start', 'stop']),
  v.description('Recording Action'),
  v.metadata({ examples: ['start'] }),
)

export type ActionSchema = v.InferOutput<typeof ActionSchema>

export const LegIdSchema = v.pipe(
  v.string(),
  v.description('The id of the leg. rtc_id and call_id are leg id'),
  v.metadata({ examples: ['a595959595959595995'] }),
)

export type LegIdSchema = v.InferOutput<typeof LegIdSchema>

export const ChannelTypeSchema = v.pipe(
  v.picklist(['app', 'phone', 'sip', 'websocket', 'vbc']),
  v.description('Channel type'),
  v.metadata({ examples: ['phone'] }),
)

export type ChannelTypeSchema = v.InferOutput<typeof ChannelTypeSchema>

export const ChannelSchema = v.pipe(
  v.partial(
    v.object({
      from: v.union([
        v.pipe(
          v.object({
            type: v.pipe(
              v.string(),
              v.description('The type of connection. Must be `app`'),
              v.metadata({ examples: ['app'] }),
            ),
            user: v.pipe(
              v.string(),
              v.description('The username to connect to'),
              v.metadata({ examples: ['jamie'] }),
            ),
          }),
          v.description('Connect to an App User'),
        ),
        v.pipe(
          v.object({
            number: v.pipe(
              v.pipe(v.string(), v.regex(/\d{7,15}/), v.minCodePoints(7), v.maxCodePoints(15)),
              v.description('The phone number to connect to'),
              v.metadata({ examples: ['14155550100'] }),
            ),
            type: v.pipe(
              v.string(),
              v.description('The type of connection. Must be `phone`'),
              v.metadata({ examples: ['phone'] }),
            ),
          }),
          v.description('Connect to a Phone (PSTN) number'),
        ),
        v.pipe(
          v.object({
            type: v.pipe(
              v.string(),
              v.description('The type of connection. Must be `sip`'),
              v.metadata({ examples: ['sip'] }),
            ),
            uri: v.optional(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.description('The SIP URI to connect to'),
                v.metadata({ examples: ['sip:rebekka@sip.example.com'] }),
              ),
            ),
          }),
          v.description('Connect to a SIP Endpoint'),
        ),
        v.pipe(
          v.object({
            'content-type': v.pipe(
              v.picklist(['audio/l16;rate=8000', 'audio/l16;rate=16000']),
              v.metadata({ examples: ['audio/l16;rate=16000'] }),
            ),
            headers: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    customer_id: v.pipe(
                      v.string(),
                      v.description(
                        'This is an example header. You can provide any headers you may need',
                      ),
                      v.metadata({ examples: ['ABC123'] }),
                    ),
                  }),
                ),
                v.description('Details of the Websocket you want to connect to'),
              ),
            ),
            type: v.pipe(
              v.string(),
              v.description('The type of connection. Must be `websocket`'),
              v.metadata({ examples: ['websocket'] }),
            ),
            uri: v.optional(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
                v.metadata({ examples: ['wss://example.com/socket'] }),
              ),
            ),
          }),
          v.description('Connect to a Websocket'),
        ),
        v.pipe(
          v.object({
            extension: v.pipe(v.string(), v.metadata({ examples: ['1234'] })),
            type: v.pipe(
              v.string(),
              v.description('The type of connection. Must be `vbc`'),
              v.metadata({ examples: ['vbc'] }),
            ),
          }),
          v.description('Connect to a VBC extension'),
        ),
      ]),
      leg_id: LegIdSchema,
      leg_ids: v.pipe(
        v.array(v.partial(v.object({ leg_id: LegIdSchema }))),
        v.description(
          'Leg ids associated with this Channel. The first item in the array represents the main active Leg. The second item, if exists, represents a screen-share Leg.',
        ),
      ),
      to: v.union([
        v.unknown(),
        v.pipe(
          v.object({
            dtmfAnswer: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Provide [DTMF digits](https://developer.nexmo.com/voice/voice-api/guides/dtmf) to send when the call is answered',
                ),
                v.metadata({ examples: ['p*123#'] }),
              ),
            ),
            number: v.unknown(),
            type: v.pipe(
              v.string(),
              v.description('The type of connection. Must be `phone`'),
              v.metadata({ examples: ['phone'] }),
            ),
          }),
          v.description('Connect to a Phone (PSTN) number'),
        ),
        v.unknown(),
        v.unknown(),
        v.unknown(),
      ]),
      type: ChannelTypeSchema,
    }),
  ),
  v.description(
    'A user who joins a conversation as a member can have one channel per membership type. Channels can be `app`, `phone`, `sip`, `websocket`, or `vbc`',
  ),
)

export type ChannelSchema = v.InferOutput<typeof ChannelSchema>

export const ChannelNumberSchema = v.pipe(
  v.string(),
  v.description('this can be a phone number or a random string'),
  v.metadata({ examples: ['a447700900585'] }),
)

export type ChannelNumberSchema = v.InferOutput<typeof ChannelNumberSchema>

export const ConversationIdSchema = v.pipe(
  v.string(),
  v.description('The unique identifier for this conversation'),
  v.metadata({ examples: ['CON-63f61863-4a51-4f6b-86e1-46edebio0391'] }),
)

export type ConversationIdSchema = v.InferOutput<typeof ConversationIdSchema>

export const ConversationPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      ttl: v.pipe(
        v.number(),
        v.description('Time to leave. After how many seconds an empty conversation is deleted.'),
        v.metadata({ examples: [60] }),
      ),
    }),
  ),
  v.description('Conversation properties'),
)

export type ConversationPropertiesSchema = v.InferOutput<typeof ConversationPropertiesSchema>

export const DisplayNameSchema = v.pipe(
  v.string(),
  v.description('The display name for the conversation. It does not have to be unique'),
  v.metadata({ examples: ['Customer Chat'] }),
)

export type DisplayNameSchema = v.InferOutput<typeof DisplayNameSchema>

export const DisplayNameUserSchema = v.pipe(
  v.string(),
  v.description('A string to be displayed as user name. It does not need to be unique'),
  v.metadata({ examples: ['My User Name'] }),
)

export type DisplayNameUserSchema = v.InferOutput<typeof DisplayNameUserSchema>

export const EventBodySchema = v.pipe(
  v.object({}),
  v.description('Event Body'),
  v.metadata({ examples: [{ text: 'My Text' }] }),
)

export type EventBodySchema = v.InferOutput<typeof EventBodySchema>

export const EventIdSchema = v.pipe(
  v.string(),
  v.description('Event id. This is a progressive integer'),
  v.metadata({ examples: ['5'] }),
)

export type EventIdSchema = v.InferOutput<typeof EventIdSchema>

export const EventMethodSchema = v.pipe(
  v.optional(v.string(), 'POST'),
  v.description('The HTTP method used to send event information to event_url.'),
  v.metadata({ examples: ['POST'] }),
)

export type EventMethodSchema = v.InferOutput<typeof EventMethodSchema>

export const MemberIdSchema = v.pipe(
  v.string(),
  v.description('Member ID'),
  v.metadata({ examples: ['MEM-63f61863-4a51-4f6b-86e1-46edebio0391'] }),
)

export type MemberIdSchema = v.InferOutput<typeof MemberIdSchema>

export const HrefEventSchema = v.pipe(
  v.pipe(v.string(), v.url()),
  v.description('A link towards a conversation event included in Conversation API'),
  v.metadata({
    examples: [
      'https://api.nexmo.com/v0.1/conversations/CON-63f61863-4a51-4f6b-86e1-46edebio0391/events/1',
    ],
  }),
)

export type HrefEventSchema = v.InferOutput<typeof HrefEventSchema>

export const MemberStateSchema = v.pipe(
  v.picklist(['invited', 'joined', 'left', 'unknown']),
  v.description(
    'The state that the member is in. Possible values are `invited`, `joined`, `left`, or `unknown`',
  ),
  v.metadata({ examples: ['invited'] }),
)

export type MemberStateSchema = v.InferOutput<typeof MemberStateSchema>

export const TimestampCreatedSchema = v.pipe(
  v.string(),
  v.description('Time of creation'),
  v.metadata({ examples: ['2020-01-01T14:00:00.00Z'] }),
)

export type TimestampCreatedSchema = v.InferOutput<typeof TimestampCreatedSchema>

export const EventTypeSchema = v.pipe(
  v.string(),
  v.description('Event type'),
  v.metadata({ examples: ['text'] }),
)

export type EventTypeSchema = v.InferOutput<typeof EventTypeSchema>

export const EventRetrievedSchema = v.pipe(
  v.object({
    body: EventBodySchema,
    from: v.optional(MemberIdSchema),
    href: HrefEventSchema,
    id: EventIdSchema,
    state: v.optional(MemberStateSchema),
    timestamp: TimestampCreatedSchema,
    to: v.optional(MemberIdSchema),
    type: EventTypeSchema,
  }),
  v.description('Retrieve Events Response Payload Object Item'),
)

export type EventRetrievedSchema = v.InferOutput<typeof EventRetrievedSchema>

export const EventUrlSchema = v.pipe(
  v.array(v.pipe(v.string(), v.url())),
  v.description('The webhook endpoint where recording progress events are sent to.'),
  v.metadata({ examples: [['https://example.com/event']] }),
)

export type EventUrlSchema = v.InferOutput<typeof EventUrlSchema>

export const FormatSchema = v.pipe(
  v.optional(v.picklist(['mp3', 'wav']), 'mp3'),
  v.description('Record the Conversation in a specific format.'),
  v.metadata({ examples: ['mp3'] }),
)

export type FormatSchema = v.InferOutput<typeof FormatSchema>

export const HrefSchema = v.pipe(
  v.pipe(v.string(), v.url()),
  v.description('A link towards a resources included in Conversation API'),
  v.metadata({
    examples: ['https://api.nexmo.com/v0.1/conversations/CON-63f61863-4a51-4f6b-86e1-46edebio0391'],
  }),
)

export type HrefSchema = v.InferOutput<typeof HrefSchema>

export const HrefMemberSchema = v.pipe(
  v.pipe(v.string(), v.url()),
  v.description('A link towards a member included in Conversation API'),
  v.metadata({
    examples: [
      'https://api.nexmo.com/v0.1/conversations/CON-63f61863-4a51-4f6b-86e1-46edebio0391/members/MEM-63f61863-4a51-4f6b-86e1-46edebio0391',
    ],
  }),
)

export type HrefMemberSchema = v.InferOutput<typeof HrefMemberSchema>

export const HrefRtcSchema = v.pipe(
  v.pipe(v.string(), v.url()),
  v.description('A link towards a rtc (leg) included in Conversation API'),
  v.metadata({
    examples: [
      'https://api.nexmo.com/v0.1/conversations/CON-63f61863-4a51-4f6b-86e1-46edebio0391/rtc/7777777777777',
    ],
  }),
)

export type HrefRtcSchema = v.InferOutput<typeof HrefRtcSchema>

export const HrefUserSchema = v.pipe(
  v.pipe(v.string(), v.url()),
  v.description('A link towards a user included in Conversation API'),
  v.metadata({
    examples: ['https://api.nexmo.com/v0.1/users/USR-63f61863-4a51-4f6b-86e1-46edebio0391'],
  }),
)

export type HrefUserSchema = v.InferOutput<typeof HrefUserSchema>

export const ImageUrlSchema = v.pipe(
  v.pipe(v.string(), v.url()),
  v.description("A link to an image for conversations' and users' avatars"),
  v.metadata({ examples: ['https://example.com/image.png'] }),
)

export type ImageUrlSchema = v.InferOutput<typeof ImageUrlSchema>

export const UserIdSchema = v.pipe(
  v.string(),
  v.description('User ID'),
  v.metadata({ examples: ['USR-63f61863-4a51-4f6b-86e1-46edebio0391'] }),
)

export type UserIdSchema = v.InferOutput<typeof UserIdSchema>

export const InitiatorSchema = v.partial(
  v.object({
    joined: v.partial(
      v.object({
        isSystem: v.pipe(
          v.boolean(),
          v.description(
            '`true` if the user was invited by an admin JWT. `user_id` and `member_id` will not exist if `true`',
          ),
        ),
        member_id: MemberIdSchema,
        user_id: UserIdSchema,
      }),
    ),
  }),
)

export type InitiatorSchema = v.InferOutput<typeof InitiatorSchema>

export const KnockerIdSchema = v.pipe(
  v.string(),
  v.description('Knocker ID. A knocker is a pre-member of a conversation who does not exist yet'),
  v.metadata({ examples: ['a972836a-450f-35fa-156c-52a2ab5b7d25'] }),
)

export type KnockerIdSchema = v.InferOutput<typeof KnockerIdSchema>

export const LegStateSchema = v.pipe(
  v.literal('terminated'),
  v.description('Leg Status'),
  v.metadata({ examples: ['terminated'] }),
)

export type LegStateSchema = v.InferOutput<typeof LegStateSchema>

export const MediaSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Media Object'),
  v.metadata({
    examples: [{ audio_settings: { earmuffed: false, enabled: false, muted: false } }],
  }),
)

export type MediaSchema = v.InferOutput<typeof MediaSchema>

export const MemberActionSchema = v.pipe(
  v.picklist(['invite', 'join']),
  v.description('Invite or join a member to a conversation'),
  v.metadata({ examples: ['join'] }),
)

export type MemberActionSchema = v.InferOutput<typeof MemberActionSchema>

export const MemberIdInvitingSchema = v.pipe(
  v.string(),
  v.description('Member ID of the member that sends the invitation'),
  v.metadata({ examples: ['MEM-63f61863-4a51-4f6b-86e1-46edebio0391'] }),
)

export type MemberIdInvitingSchema = v.InferOutput<typeof MemberIdInvitingSchema>

export const NameSchema = v.pipe(
  v.string(),
  v.description('Unique name'),
  v.metadata({ examples: ['my_unique_name'] }),
)

export type NameSchema = v.InferOutput<typeof NameSchema>

export const NameConversationSchema = v.pipe(
  v.string(),
  v.description('Unique name for a conversation'),
  v.metadata({ examples: ['customer_chat'] }),
)

export type NameConversationSchema = v.InferOutput<typeof NameConversationSchema>

export const NameUserSchema = v.pipe(
  v.string(),
  v.description('Unique name for a user'),
  v.metadata({ examples: ['my_user_name'] }),
)

export type NameUserSchema = v.InferOutput<typeof NameUserSchema>

export const PageSizeSchema = v.pipe(
  v.optional(v.pipe(v.number(), v.minValue(1), v.maxValue(100)), 10),
  v.description('The amount of records returned in this response'),
  v.metadata({ examples: [50] }),
)

export type PageSizeSchema = v.InferOutput<typeof PageSizeSchema>

export const RecordIndexSchema = v.pipe(
  v.optional(v.pipe(v.number(), v.minValue(0)), 0),
  v.description(
    'Return `page_size` amount of conversations from this index in the response. That is, if your request returns 300 conversations, set `record_index` to 5 in order to return conversations 50 to 59. The default value is 0. That is, the first `page_size` calls.',
  ),
  v.metadata({ examples: [0] }),
)

export type RecordIndexSchema = v.InferOutput<typeof RecordIndexSchema>

export const SplitSchema = v.pipe(
  v.optional(v.string(), 'conversation'),
  v.description('Record the sent and received audio in separate channels of a stereo recording'),
  v.metadata({ examples: ['conversation'] }),
)

export type SplitSchema = v.InferOutput<typeof SplitSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.description('Timestamp'),
  v.metadata({ examples: ['2020-01-01T14:00:00.00Z'] }),
)

export type TimestampSchema = v.InferOutput<typeof TimestampSchema>

export const TimestampDestroyedSchema = v.pipe(
  v.string(),
  v.description('Time of last update'),
  v.metadata({ examples: ['2020-01-01T14:20:00.00Z'] }),
)

export type TimestampDestroyedSchema = v.InferOutput<typeof TimestampDestroyedSchema>

export const TimestampLegEndTimeSchema = v.pipe(
  v.string(),
  v.description('Time of leg end'),
  v.metadata({ examples: ['2020-01-01T14:00:00.00Z'] }),
)

export type TimestampLegEndTimeSchema = v.InferOutput<typeof TimestampLegEndTimeSchema>

export const TimestampLegStartTimeSchema = v.pipe(
  v.string(),
  v.description('Time of leg start'),
  v.metadata({ examples: ['2020-01-01T14:00:00.00Z'] }),
)

export type TimestampLegStartTimeSchema = v.InferOutput<typeof TimestampLegStartTimeSchema>

export const TimestampObjLegSchema = v.partial(
  v.object({ end: TimestampSchema, request: TimestampSchema, start: TimestampCreatedSchema }),
)

export type TimestampObjLegSchema = v.InferOutput<typeof TimestampObjLegSchema>

export const TimestampUpdatedSchema = v.pipe(
  v.string(),
  v.description('Time of last update'),
  v.metadata({ examples: ['2020-01-01T14:05:00.00Z'] }),
)

export type TimestampUpdatedSchema = v.InferOutput<typeof TimestampUpdatedSchema>

export const TimestampResConversationSchema = v.partial(
  v.object({
    created: TimestampCreatedSchema,
    destroyed: TimestampDestroyedSchema,
    updated: TimestampUpdatedSchema,
  }),
)

export type TimestampResConversationSchema = v.InferOutput<typeof TimestampResConversationSchema>

export const TimestampResEventSchema = v.pipe(
  v.string(),
  v.description('Time of event creation'),
  v.metadata({ examples: ['2020-01-01T14:00:00.00Z'] }),
)

export type TimestampResEventSchema = v.InferOutput<typeof TimestampResEventSchema>

export const TimestampResMemberSchema = v.partial(
  v.object({ invited: TimestampSchema, joined: TimestampSchema, left: TimestampSchema }),
)

export type TimestampResMemberSchema = v.InferOutput<typeof TimestampResMemberSchema>

export const UserIdOrUserNameSchema = v.pipe(
  v.string(),
  v.description('user name or user id of the inviter'),
  v.metadata({ examples: ['someone_else_user_name'] }),
)

export type UserIdOrUserNameSchema = v.InferOutput<typeof UserIdOrUserNameSchema>
