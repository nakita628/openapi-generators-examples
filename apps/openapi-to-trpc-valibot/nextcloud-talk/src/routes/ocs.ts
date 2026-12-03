import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BanSchema,
  BotFeaturesSchema,
  BotSchema,
  BotWithDetailsSchema,
  CallPeerSchema,
  CapabilitiesSchema,
  ChatMentionSuggestionSchema,
  ChatMessageSchema,
  ChatMessageWithParentSchema,
  ChatReminderSchema,
  ChatReminderUpcomingSchema,
  ConversationPresetSchema,
  ConversationTagSchema,
  DashboardEventSchema,
  FederationInviteSchema,
  InvitationListSchema,
  LiveTranscriptionLanguageSchema,
  MatrixAccountSchema,
  MatrixDirectoryRoomSchema,
  MatrixDirectoryUserSchema,
  MatrixHomeserverSchema,
  MatrixLinkHomeserverSchema,
  MatrixVerificationSchema,
  MatterbridgeConfigFieldsSchema,
  MatterbridgeProcessStateSchema,
  MatterbridgeWithProcessStateSchema,
  OCSMetaSchema,
  ParticipantSchema,
  PollDraftSchema,
  PollSchema,
  ReactionSchema,
  RoomSchema,
  ScheduledMessageSchema,
  SignalingSessionSchema,
  SignalingSettingsSchema,
  ThreadInfoSchema,
} from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatar: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        darkTheme: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatar: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatar: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarEmoji: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        emoji: v.pipe(v.string(), v.description('Emoji')),
        color: v.optional(v.pipe(v.nullable(v.string()), v.description('Color of the emoji'))),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarDark: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenMatrixAvatarSize: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        size: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.union([v.literal(64n), v.literal(512n)]),
        ),
        mxid: v.string(),
        darkTheme: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionBanToken: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(BanSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBanToken: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        actorType: v.pipe(
          v.picklist(['users', 'guests', 'emails', 'ip']),
          v.description('Type of actor to ban, or `ip` when banning a clients remote address'),
        ),
        actorId: v.pipe(
          v.string(),
          v.description('Actor ID or the IP address or range in case of type `ip`'),
        ),
        internalNote: v.pipe(
          v.optional(v.string(), ''),
          v.description('Optional internal note (max. 4000 characters)'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: BanSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionBanTokenBanId: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        banId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionBotToken: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(BotSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBotTokenBotId: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        botId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(BotSchema) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionBotTokenBotId: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        botId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(BotSchema) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsToken: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        mode: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n), v.literal(2n), v.literal(3n)]),
          ),
          v.description('Mode of the breakout rooms'),
        ),
        amount: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(20n),
          ),
          v.description(
            'Number of breakout rooms - Constants {@see BreakoutRoom::MINIMUM_ROOM_AMOUNT} and {@see BreakoutRoom::MAXIMUM_ROOM_AMOUNT}',
          ),
        ),
        attendeeMap: v.pipe(
          v.optional(v.string(), '[]'),
          v.description('Mapping of the attendees to breakout rooms'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(RoomSchema) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsToken: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenBroadcast: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        message: v.pipe(v.string(), v.description('Message to broadcast')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(RoomSchema) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenAttendees: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        attendeeMap: v.pipe(
          v.string(),
          v.description(
            'JSON encoded mapping of the attendees to breakout rooms `array<int, int>`',
          ),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(RoomSchema) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRequestAssistance: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRequestAssistance: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRooms: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(RoomSchema) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRooms: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(RoomSchema) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenSwitch: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        target: v.pipe(v.string(), v.description('Target breakout room')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionDashboardEvents: t.procedure
    .input(v.object({ apiVersion: v.optional(v.literal('v4'), 'v4') }))
    .output(
      v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(DashboardEventSchema) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenMutualEvents: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(
      v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(DashboardEventSchema) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionCallToken: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(CallPeerSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionCallToken: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        flags: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(15n),
          ),
          v.description('New flags'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionCallToken: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        flags: v.pipe(
          v.optional(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(0n),
                v.maxValue(15n),
              ),
            ),
            null,
          ),
          v.description('In-Call flags'),
        ),
        silent: v.pipe(v.optional(v.boolean(), false), v.description('Join the call silently')),
        recordingConsent: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When the user ticked a checkbox and agreed with being recorded (Only needed when the `config => call => recording-consent` capability is set to {@see RecordingService::CONSENT_REQUIRED_YES} or the capability is {@see RecordingService::CONSENT_REQUIRED_OPTIONAL} and the conversation `recordingConsent` value is {@see RecordingService::CONSENT_REQUIRED_YES} )',
          ),
        ),
        silentFor: v.pipe(
          v.optional(v.array(v.string()), []),
          v.description('Send no call notification for previous participants'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionCallToken: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        all: v.optional(v.boolean(), false),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionCallTokenDownload: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        format: v.optional(v.literal('csv'), 'csv'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionCallTokenFederation: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        sessionId: v.pipe(
          v.string(),
          v.description('Federated session id to update the flags with'),
        ),
        flags: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(15n),
          ),
          v.description('New flags'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionCallTokenFederation: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        sessionId: v.pipe(v.string(), v.description('Federated session id to join with')),
        flags: v.pipe(
          v.optional(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(0n),
                v.maxValue(15n),
              ),
            ),
            null,
          ),
          v.description('In-Call flags'),
        ),
        silent: v.pipe(v.optional(v.boolean(), false), v.description('Join the call silently')),
        recordingConsent: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Agreement to be recorded'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionCallTokenFederation: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        sessionId: v.string(),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionCallTokenRingAttendeeId: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        attendeeId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionCallTokenDialoutAttendeeId: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        attendeeId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionCallTokenNotificationState: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatToken: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        lookIntoFuture: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.union([v.literal(0n), v.literal(1n)]),
        ),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(200n),
          ),
          100n,
        ),
        lastKnownMessageId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          0n,
        ),
        lastCommonReadId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          0n,
        ),
        timeout: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(30n),
          ),
          30n,
        ),
        setReadMarker: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n)]),
          ),
          1n,
        ),
        includeLastKnown: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n)]),
          ),
          0n,
        ),
        noStatusUpdate: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n)]),
          ),
          0n,
        ),
        markNotificationsAsRead: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n)]),
          ),
          1n,
        ),
        threadId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          0n,
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.array(ChatMessageWithParentSchema) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatToken: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        message: v.pipe(v.string(), v.description('the message to send')),
        actorDisplayName: v.pipe(v.optional(v.string(), ''), v.description('for guests')),
        referenceId: v.pipe(
          v.optional(v.string(), ''),
          v.description('for the message to be able to later identify it again'),
        ),
        replyTo: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
            0n,
          ),
          v.description('Parent id which this message is a reply to'),
        ),
        replyToToken: v.pipe(
          v.optional(v.string(), ''),
          v.description('Parent token to which reply is initiated'),
        ),
        silent: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If sent silent the chat message will not create any notifications'),
        ),
        threadTitle: v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'Only supported when not replying, when given will create a thread (requires `threads` capability)',
          ),
        ),
        threadId: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            0n,
          ),
          v.description(
            'Thread id which this message is a reply to without quoting a specific message (ignored when $replyTo is given, also requires `threads` capability)',
          ),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(ChatMessageWithParentSchema) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionChatToken: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ChatMessageSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenSchedule: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(
      v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(ScheduledMessageSchema) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenSchedule: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        message: v.pipe(v.string(), v.description('The message to send')),
        sendAt: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('When to send the scheduled message'),
        ),
        replyTo: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
            0n,
          ),
          v.description('Parent id which this scheduled message is a reply to'),
        ),
        silent: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If sent silent the scheduled message will not create any notifications when sent',
          ),
        ),
        threadTitle: v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'Only supported when not replying, when given will create a thread (requires `threads` capability)',
          ),
        ),
        threadId: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            0n,
          ),
          v.description(
            'Thread id without quoting a specific message (requires `threads` capability)',
          ),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ScheduledMessageSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMessageId: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        messageId: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        message: v.pipe(v.string(), v.description('The scheduled message to send')),
        sendAt: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('When to send the scheduled message'),
        ),
        silent: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If sent silent the scheduled message will not create any notifications'),
        ),
        threadTitle: v.pipe(
          v.optional(v.string(), ''),
          v.description('The thread title if scheduled message is creating a thread'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ScheduledMessageSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMessageId: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        messageId: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.object({}) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenShare: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        objectType: v.string(),
        lastKnownMessageId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          0n,
        ),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(200n),
          ),
          100n,
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), ChatMessageSchema) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenShare: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        objectType: v.pipe(v.string(), v.description('Type of the object')),
        objectId: v.pipe(v.string(), v.description('ID of the object')),
        metaData: v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'Additional metadata, sample value: `{\\"type\\":\\"geo-location\\",\\"id\\":\\"geo:52.5450511,13.3741463\\",\\"name\\":\\"Nextcloud Berlin Office\\",\\"latitude\\":\\"52.5450511\\",\\"longitude\\":\\"13.3741463\\"}`',
          ),
        ),
        actorDisplayName: v.pipe(v.optional(v.string(), ''), v.description('Guest name')),
        referenceId: v.pipe(v.optional(v.string(), ''), v.description('Reference ID')),
        threadId: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            0n,
          ),
          v.description(
            'Thread id which this message is a reply to without quoting a specific message (also requires `threads` capability)',
          ),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(ChatMessageWithParentSchema) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenSummarize: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        fromMessageId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          v.description('Offset from where on the summary should be generated'),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({
            taskId: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            nextOffset: v.optional(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdContext: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        messageId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(100n),
          ),
          50n,
        ),
        threadId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          0n,
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.array(ChatMessageWithParentSchema) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageId: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        messageId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        message: v.pipe(v.string(), v.description('the message to send')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ChatMessageWithParentSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageId: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        messageId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ChatMessageWithParentSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminder: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        messageId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ChatReminderSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminder: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        messageId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        timestamp: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          v.description('Timestamp of the reminder'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ChatReminderSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminder: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        messageId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.partial(v.object({ error: v.string() })) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatUpcomingReminders: t.procedure
    .input(v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }))
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.array(ChatReminderUpcomingSchema) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenRead: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        lastReadMessage: v.pipe(
          v.optional(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(-2n),
              ),
            ),
            null,
          ),
          v.description(
            'ID if the last read message (Optional only with `chat-read-last` capability)',
          ),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenRead: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenShareOverview: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(20n),
          ),
          7n,
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.record(v.string(), v.array(ChatMessageSchema)),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPin: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        messageId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        pinUntil: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
            0n,
          ),
          v.description('Unix timestamp when to unpin the message'),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(ChatMessageWithParentSchema) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPin: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        messageId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(ChatMessageWithParentSchema) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinSelf: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        messageId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenMentions: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        search: v.string(),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          20n,
        ),
        includeStatus: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.array(ChatMentionSuggestionSchema) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenAttachmentFolder: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        fileNames: v.pipe(
          v.optional(v.array(v.string()), []),
          v.description('Desired filenames to probe'),
        ),
        allowUpdate: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Allow recipients to modify shared files'),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({
            folder: v.string(),
            renames: v.array(v.record(v.string(), v.string())),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenAttachment: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        filePath: v.pipe(
          v.string(),
          v.description(
            'Path of the file relative to the user\'s home root (e.g. "Talk/Group Chat-abc123/Draft/uuid.jpg")',
          ),
        ),
        referenceId: v.pipe(
          v.string(),
          v.description('Client-generated reference ID for the message'),
        ),
        talkMetaData: v.pipe(
          v.optional(v.string(), ''),
          v.description('JSON-encoded metadata (caption, messageType, silent, …)'),
        ),
        fileName: v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'Desired final file name; the service resolves conflicts by appending " (1)", " (2)", … if already taken',
          ),
        ),
        allowUpdate: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Allow recipients to modify shared files'),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({ renames: v.array(v.record(v.string(), v.string())) }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionTags: t.procedure
    .input(v.object({ apiVersion: v.optional(v.literal('v4'), 'v4') }))
    .output(
      v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(ConversationTagSchema) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionTags: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        name: v.pipe(v.string(), v.description('Name of the tag')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ConversationTagSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionTagsTagId: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        tagId: v.pipe(v.string(), v.regex(/^\d+$/)),
        name: v.pipe(v.string(), v.description('New name for the tag')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ConversationTagSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionTagsTagId: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        tagId: v.pipe(v.string(), v.regex(/^\d+$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionTagsReorder: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        orderedIds: v.pipe(v.array(v.string()), v.description('Ordered list of tag IDs')),
      }),
    )
    .output(
      v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(ConversationTagSchema) }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionTagsTagIdCollapsed: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        tagId: v.pipe(v.string(), v.regex(/^\d+$/)),
        collapsed: v.pipe(v.boolean(), v.description('Whether the tag should be collapsed')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ConversationTagSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionFileFileId: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        fileId: v.pipe(v.string(), v.regex(/^.+$/)),
      }),
    )
    .output(
      v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.object({ token: v.string() }) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionPublicshareShareToken: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        shareToken: v.pipe(v.string(), v.regex(/^.+$/)),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({ token: v.string(), userId: v.string(), userDisplayName: v.string() }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionGuestTokenName: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        displayName: v.pipe(v.string(), v.description('New display name')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionToken: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionToken: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionLanguages: t.procedure
    .input(v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }))
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.record(v.string(), LiveTranscriptionLanguageSchema),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTranslationLanguages: t.procedure
    .input(v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }))
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({
            originLanguages: v.record(v.string(), LiveTranscriptionLanguageSchema),
            targetLanguages: v.record(v.string(), LiveTranscriptionLanguageSchema),
            defaultTargetLanguageId: v.string(),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenLanguage: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        languageId: v.pipe(v.string(), v.description('the ID of the language to set')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenTargetLanguage: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        targetLanguageId: v.pipe(v.string(), v.description('the ID of the language to set')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionMatrixAccount: t.procedure
    .input(v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }))
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({
            canLink: v.boolean(),
            account: v.nullable(MatrixAccountSchema),
            connected: v.boolean(),
            homeservers: v.array(MatrixLinkHomeserverSchema),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionMatrixAccount: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        password: v.pipe(v.string(), v.description('Matrix password')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: MatrixAccountSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionMatrixAccount: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        homeserverId: v.pipe(v.string(), v.description('Id of the homeserver')),
        user: v.pipe(v.string(), v.description('Matrix localpart or full user id')),
        password: v.pipe(v.string(), v.description('Matrix password')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: MatrixAccountSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionMatrixAccount: t.procedure
    .input(v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionMatrixAccountCheck: t.procedure
    .input(v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }))
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({ account: MatrixAccountSchema, connected: v.boolean() }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerification: t.procedure
    .input(v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: MatrixVerificationSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerification: t.procedure
    .input(v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: MatrixVerificationSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerification: t.procedure
    .input(v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: MatrixVerificationSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerification: t.procedure
    .input(v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionMatrixAccountBackup: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        recoveryKey: v.pipe(v.string(), v.description('Recovery key as shown by Matrix clients')),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({
            restored: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryRooms: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        search: v.optional(v.string(), ''),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          20n,
        ),
        since: v.optional(v.string(), ''),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({
            rooms: v.array(MatrixDirectoryRoomSchema),
            nextBatch: v.nullable(v.string()),
            total: v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(0n),
              ),
            ),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryUsers: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        search: v.optional(v.string(), ''),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          10n,
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({ users: v.array(MatrixDirectoryUserSchema), limited: v.boolean() }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionMatrixInviteId: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        id: v.pipe(v.string(), v.regex(/^\d+$/)),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ token: v.nullable(v.string()) }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionMatrixInviteId: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        id: v.pipe(v.string(), v.regex(/^\d+$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionMatrixRoom: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        name: v.pipe(
          v.optional(v.string(), ''),
          v.description('Name of the room, ignored for direct chats'),
        ),
        topic: v.pipe(v.optional(v.string(), ''), v.description('Topic of the room')),
        invites: v.pipe(
          v.optional(v.array(v.string()), []),
          v.description('Matrix user ids to invite'),
        ),
        direct: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Create a direct chat with the only invited user'),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ token: v.nullable(v.string()) }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionMatrixRoomJoin: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        reference: v.pipe(
          v.string(),
          v.description('Room alias like `#room:example.org`, room id or a matrix.to link'),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ token: v.nullable(v.string()) }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionBridgeToken: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: MatterbridgeWithProcessStateSchema }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionBridgeToken: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        enabled: v.pipe(v.boolean(), v.description('If the bridge should be enabled')),
        parts: v.pipe(v.optional(MatterbridgeConfigFieldsSchema, []), v.description('New parts')),
      }),
    )
    .output(
      v.object({ ocs: v.object({ meta: OCSMetaSchema, data: MatterbridgeProcessStateSchema }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionBridgeToken: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.boolean() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionBridgeTokenProcess: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(
      v.object({ ocs: v.object({ meta: OCSMetaSchema, data: MatterbridgeProcessStateSchema }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionPollToken: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        question: v.pipe(v.string(), v.description('Question of the poll')),
        options: v.pipe(v.array(v.string()), v.description('Options of the poll')),
        resultMode: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n)]),
          ),
          v.description('Mode how the results will be shown'),
        ),
        maxVotes: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of maximum votes per voter'),
        ),
        draft: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether the poll should be saved as a draft (only allowed for moderators and with `talk-polls-drafts` capability)',
          ),
        ),
        threadId: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            0n,
          ),
          v.description(
            'Thread id which this poll should be posted into (also requires `threads` capability)',
          ),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: PollDraftSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionPollTokenDraftPollId: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        pollId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        question: v.pipe(v.string(), v.description('Question of the poll')),
        options: v.pipe(v.array(v.string()), v.description('Options of the poll')),
        resultMode: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n)]),
          ),
          v.description('Mode how the results will be shown'),
        ),
        maxVotes: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of maximum votes per voter'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: PollDraftSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionPollTokenDrafts: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(PollDraftSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionPollTokenPollId: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        pollId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: PollSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionPollTokenPollId: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        pollId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        optionIds: v.pipe(
          v.optional(
            v.array(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            [],
          ),
          v.description('IDs of the selected options'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: PollSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionPollTokenPollId: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        pollId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: PollSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdExportFormat: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        pollId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        format: v.picklist(['ods', 'csv']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionPresetsRoom: t.procedure
    .input(v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }))
    .output(
      v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(ConversationPresetSchema) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionPublicshareauth: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        shareToken: v.pipe(v.string(), v.description('Token of the file share')),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({ token: v.string(), name: v.string(), displayName: v.string() }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageId: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        messageId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        reaction: v.optional(v.nullable(v.string())),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), v.array(ReactionSchema)) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageId: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        messageId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        reaction: v.pipe(v.string(), v.description('Emoji to add')),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), v.array(ReactionSchema)) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageId: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        messageId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        reaction: v.string(),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), v.array(ReactionSchema)) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRecordingToken: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        status: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Type of the recording'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRecordingToken: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRecordingTokenNotification: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        timestamp: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenRetry: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        taskId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          v.description('ID of the failed task'),
        ),
        timestamp: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          v.description('Timestamp of the notification to be dismissed'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenShareChat: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        fileId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          v.description('ID of the file'),
        ),
        timestamp: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          v.description('Timestamp of the notification to be dismissed'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoom: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        noStatusUpdate: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n)]),
          ),
          0n,
        ),
        includeStatus: v.optional(v.boolean(), false),
        modifiedSince: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          0n,
        ),
        includeLastMessage: v.optional(v.boolean(), true),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(RoomSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoom: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        roomType: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Type of the room'),
          ),
        ),
        invite: v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'User, group, … ID to invite Deprecated: Use the `$participants` array instead',
          ),
          v.metadata({ deprecated: true }),
        ),
        roomName: v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'Name of the room, unless the legacy mode providing `$invite` and `$source` is used, the name must no longer be empty with the `conversation-creation-all` capability (Ignored if `$roomType` is {@see Room::TYPE_ONE_TO_ONE})',
          ),
        ),
        source: v.pipe(
          v.optional(v.string(), ''),
          v.description(
            "Source of the invite ID ('circles' to create a room with a circle, etc.) Deprecated: Use the `$participants` array instead",
          ),
          v.metadata({ deprecated: true }),
        ),
        objectType: v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'Type of the object (Ignored if `$roomType` is {@see Room::TYPE_ONE_TO_ONE})',
          ),
        ),
        objectId: v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'ID of the object (Ignored if `$roomType` is {@see Room::TYPE_ONE_TO_ONE})',
          ),
        ),
        password: v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'The room password (only available with `conversation-creation-password` capability) (Ignored if `$roomType` is not {@see Room::TYPE_PUBLIC})',
          ),
        ),
        readOnly: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.union([v.literal(0n), v.literal(1n)]),
            ),
            v.description(
              'Read only state of the conversation (Default writable) (only available with `conversation-creation-all` capability)',
            ),
          ),
        ),
        listable: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.union([v.literal(0n), v.literal(1n), v.literal(2n)]),
            ),
            v.description(
              'Scope where the conversation is listable (Default not listable for anyone) (only available with `conversation-creation-all` capability)',
            ),
          ),
        ),
        messageExpiration: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
            0n,
          ),
          v.description(
            'Seconds after which messages will disappear, 0 disables expiration (Default 0) (only available with `conversation-creation-all` capability)',
          ),
        ),
        lobbyState: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.union([v.literal(0n), v.literal(1n)]),
            ),
            v.description(
              'Lobby state of the conversation (Default lobby is disabled) (only available with `conversation-creation-all` capability)',
            ),
          ),
        ),
        lobbyTimer: v.pipe(
          v.optional(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(0n),
              ),
            ),
            null,
          ),
          v.description(
            'Timer when the lobby will be removed (Default null, will not be disabled automatically) (only available with `conversation-creation-all` capability)',
          ),
        ),
        sipEnabled: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.union([v.literal(0n), v.literal(1n), v.literal(2n)]),
            ),
            v.description(
              'Whether SIP dial-in shall be enabled (only available with `conversation-creation-all` capability)',
            ),
          ),
        ),
        permissions: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
              v.maxValue(511n),
            ),
            v.description(
              'Default permissions for participants (only available with `conversation-creation-all` capability)',
            ),
          ),
        ),
        recordingConsent: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.union([v.literal(0n), v.literal(1n)]),
            ),
            v.description(
              'Whether participants need to agree to a recording before joining a call (only available with `conversation-creation-all` capability)',
            ),
          ),
        ),
        mentionPermissions: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.union([v.literal(0n), v.literal(1n)]),
            ),
            v.description(
              'Who can mention at-all in the chat (only available with `conversation-creation-all` capability)',
            ),
          ),
        ),
        description: v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'Description for the conversation (limited to 2.000 characters) (only available with `conversation-creation-all` capability)',
          ),
        ),
        emoji: v.pipe(
          v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1))), null),
          v.description(
            'Emoji for the avatar of the conversation (only available with `conversation-creation-all` capability)',
          ),
        ),
        avatarColor: v.pipe(
          v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1))), null),
          v.description(
            'Background color of the avatar (Only considered when an emoji was provided) (only available with `conversation-creation-all` capability)',
          ),
        ),
        participants: v.pipe(
          v.optional(InvitationListSchema, []),
          v.description(
            'List of participants to add grouped by type (only available with `conversation-creation-all` capability)',
          ),
        ),
        owner: v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'User ID that will be used as actor and made owner of the conversation. Required when the request is authenticated as external call service, otherwise ignored.',
          ),
        ),
        preset: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description(
            'Identifier of the preset that was used (only available with `conversation-preset` capability)',
          ),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionListedRoom: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        searchTerm: v.optional(v.string(), ''),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(RoomSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRooms: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(RoomSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomToken: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomToken: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        roomName: v.pipe(v.string(), v.description('New name')),
        owner: v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'User ID of an owner of the conversation that will be used as actor. Required when the request is authenticated as external call service, otherwise ignored.',
          ),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomToken: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomNoteToSelf: t.procedure
    .input(v.object({ apiVersion: v.optional(v.literal('v4'), 'v4') }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenFavorite: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenFavorite: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenNotify: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        level: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('New level'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenNotifyCalls: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        level: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('New level'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenDescription: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        description: v.pipe(
          v.string(),
          v.description(
            'New description for the conversation (limited to 2.000 characters, was 500 before Talk 21)',
          ),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenObject: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipants: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        includeStatus: v.optional(v.boolean(), false),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(ParticipantSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipants: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        owner: v.pipe(
          v.string(),
          v.description('User ID of an owner of the conversation that will be used as actor'),
        ),
        participants: v.pipe(
          v.optional(InvitationListSchema, []),
          v.description('List of participants the conversation should have grouped by type'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipants: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        newParticipant: v.pipe(v.string(), v.description('New participant')),
        source: v.pipe(
          v.optional(
            v.picklist([
              'users',
              'groups',
              'circles',
              'emails',
              'federated_users',
              'phones',
              'teams',
            ]),
            'users',
          ),
          v.description('Source of the participant'),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.partial(
            v.object({
              type: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            }),
          ),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsParticipants: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        includeStatus: v.optional(v.boolean(), false),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(ParticipantSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsSelf: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendees: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        attendeeId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenPublic: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        password: v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'New password (only available with `conversation-creation-password` capability)',
          ),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenPublic: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenReadOnly: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        state: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n)]),
          ),
          v.description('New read-only state'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenListable: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        scope: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n), v.literal(2n)]),
          ),
          v.description('Scope where the room is listable'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenMentionPermissions: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        mentionPermissions: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n)]),
          ),
          v.description('New mention permissions'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenPassword: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        password: v.pipe(v.string(), v.description('New password')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenArchive: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenArchive: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenPreserve: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenPreserve: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenTags: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        tagIds: v.pipe(
          v.optional(v.array(v.string()), []),
          v.description('IDs of tags to assign (empty array to unassign all)'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportant: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportant: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenSensitive: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenSensitive: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsActive: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        password: v.pipe(v.optional(v.string(), ''), v.description('Password of the room')),
        force: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Create a new session if necessary'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsActive: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsState: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        state: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n)]),
          ),
          v.description('of the room'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenModerators: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        attendeeId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          v.description('ID of the attendee'),
        ),
        participantType: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            0n,
          ),
          v.description(
            'Level to promote the attendee to: owner (`1`) or moderator (`2`), `0` to only grant moderator permissions. Guests are promoted to guest moderator (`6`) and can never become owners.',
          ),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenModerators: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        attendeeId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        participantType: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          0n,
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenPermissionsMode: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        mode: v.picklist(['call', 'default']),
        permissions: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(511n),
          ),
          v.description('New permissions'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesPermissions: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        attendeeId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          v.description('ID of the attendee'),
        ),
        method: v.pipe(
          v.picklist(['set', 'remove', 'add']),
          v.description("Method of updating permissions ('set', 'remove', 'add')"),
        ),
        permissions: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(511n),
          ),
          v.description('New permissions'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(ParticipantSchema) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesPermissionsAll: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        method: v.pipe(
          v.picklist(['set', 'remove', 'add']),
          v.description("Method of updating permissions ('set', 'remove', 'add')"),
        ),
        permissions: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(511n),
          ),
          v.description('New permissions'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenWebinarLobby: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        state: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n)]),
          ),
          v.description('New state'),
        ),
        timer: v.pipe(
          v.optional(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(0n),
              ),
            ),
            null,
          ),
          v.description('Timer when the lobby will be removed'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenWebinarSip: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        state: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.union([v.literal(0n), v.literal(1n), v.literal(2n)]),
          ),
          v.description('New state'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenRecordingConsent: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        recordingConsent: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'New consent setting for the conversation (Only {@see RecordingService::CONSENT_REQUIRED_NO} and {@see RecordingService::CONSENT_REQUIRED_YES} are allowed here.)',
          ),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsResendInvitations: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        attendeeId: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(0n),
              ),
            ),
            v.description('ID of the attendee'),
          ),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenMessageExpiration: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        seconds: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          v.description('New time'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportEmails: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        testRun: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When set to true, the file is validated and no email is actually sent nor any participant added to the conversation',
          ),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({
            invites: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
            duplicates: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(0n),
            ),
            invalid: v.optional(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(0n),
              ),
            ),
            invalidLines: v.optional(
              v.array(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                  v.minValue(0n),
                ),
              ),
            ),
            type: v.optional(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(-1n),
                v.maxValue(6n),
              ),
            ),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenCapabilities: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.union([CapabilitiesSchema, v.any()]) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenMeeting: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        calendarUri: v.pipe(
          v.string(),
          v.description(
            "Last part of the calendar URI as seen by the participant e.g. 'personal' or 'company_shared_by_other_user'",
          ),
        ),
        start: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Unix timestamp when the meeting starts'),
        ),
        attendeeIds: v.pipe(
          v.optional(
            v.nullable(
              v.array(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              ),
            ),
            null,
          ),
          v.description(
            'List of attendee ids to invite, if null everyone will be invited, if empty array only the actor will receive the event',
          ),
        ),
        end: v.pipe(
          v.optional(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            null,
          ),
          v.description(
            'Unix timestamp when the meeting ends, falls back to 60 minutes after start',
          ),
        ),
        title: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description(
            'Title or summary of the event, falling back to the conversation name if none is given',
          ),
        ),
        description: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description(
            'Description of the event, falling back to the conversation description if none is given',
          ),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenMute: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        muteUntil: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Unix timestamp until notifications are muted'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenMute: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionSettingsUser: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        key: v.pipe(
          v.picklist(['attachment_folder', 'read_status_privacy', 'typing_privacy', 'play_sounds']),
          v.description('Key to update'),
        ),
        value: v.optional(
          v.pipe(
            v.nullable(
              v.union([
                v.string(),
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              ]),
            ),
            v.description('New value for the key'),
          ),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionSignalingSettings: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v3'), 'v3'),
        token: v.optional(v.string(), ''),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: SignalingSettingsSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionSignalingToken: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v3'), 'v3'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.array(
            v.object({
              type: v.string(),
              data: v.union([v.array(SignalingSessionSchema), v.string()]),
            }),
          ),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionSignalingToken: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v3'), 'v3'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        messages: v.pipe(v.string(), v.description('JSON encoded messages')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedTempUserAvatar: t.procedure
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedTempUserAvatar: t.procedure
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsRecent: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(50n),
          ),
          50n,
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(ThreadInfoSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatSubscribedThreads: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(100n),
          ),
          100n,
        ),
        offset: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          0n,
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(ThreadInfoSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadId: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        threadId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ThreadInfoSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadId: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        threadId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        threadTitle: v.pipe(v.string(), v.description('New thread title, must not be empty')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ThreadInfoSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsMessageIdNotify: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        messageId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        level: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('New level'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ThreadInfoSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSize: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        size: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.union([v.literal(64n), v.literal(512n)]),
        ),
        cloudId: v.string(),
        darkTheme: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeDark: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        size: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.union([v.literal(64n), v.literal(512n)]),
        ),
        cloudId: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSize: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        size: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.union([v.literal(64n), v.literal(512n)]),
        ),
        cloudId: v.string(),
        darkTheme: v.optional(v.boolean(), false),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeDark: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        size: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.union([v.literal(64n), v.literal(512n)]),
        ),
        cloudId: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionFederationInvitationId: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionFederationInvitationId: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionFederationInvitation: t.procedure
    .input(v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }))
    .output(
      v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(FederationInviteSchema) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenFederationActive: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        sessionId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Federated session id to join with')),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenFederationActive: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        sessionId: v.string(),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBotTokenMessage: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        message: v.pipe(v.string(), v.description('The message to send')),
        referenceId: v.pipe(
          v.optional(v.string(), ''),
          v.description('For the message to be able to later identify it again'),
        ),
        replyTo: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            0n,
          ),
          v.description('Parent id which this message is a reply to'),
        ),
        silent: v.pipe(
          v.optional(v.boolean(), false),
          v.description('If sent silent the chat message will not create any notifications'),
        ),
        threadTitle: v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'Only supported when not replying, when given will create a thread (requires `threads` capability)',
          ),
        ),
        threadId: v.pipe(
          v.optional(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            0n,
          ),
          v.description(
            'Thread id which this message is a reply to without quoting a specific message (ignored when $replyTo is given, also requires `threads` capability)',
          ),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBotTokenReactionMessageId: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        messageId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        reaction: v.pipe(v.string(), v.description('Reaction to add')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionBotTokenReactionMessageId: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        messageId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        reaction: v.string(),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBotAskFeatures: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.description('Conversation token')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: BotFeaturesSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionBotAdmin: t.procedure
    .input(v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }))
    .output(
      v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(BotWithDetailsSchema) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionCertificateExpiration: t.procedure
    .input(v.object({ apiVersion: v.optional(v.literal('v1'), 'v1'), host: v.string() }))
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({
            expiration_in_days: v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionHostedsignalingserverRequesttrial: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        url: v.pipe(v.string(), v.description('Server URL')),
        name: v.pipe(v.string(), v.description('Display name of the user')),
        email: v.pipe(v.string(), v.description('Email of the user')),
        language: v.pipe(v.string(), v.description('Language of the user')),
        country: v.pipe(v.string(), v.description('Country of the user')),
      }),
    )
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), v.object({})) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionHostedsignalingserverDelete: t.procedure
    .input(v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserver: t.procedure
    .input(v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }))
    .output(
      v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(MatrixHomeserverSchema) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserver: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        serverName: v.pipe(v.string(), v.description('Matrix server name, e.g. example.org')),
        name: v.pipe(v.optional(v.string(), ''), v.description('Label shown to users')),
        baseUrl: v.pipe(
          v.optional(v.string(), ''),
          v.description('Optional client API base URL override'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: MatrixHomeserverSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverId: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        id: v.pipe(v.string(), v.regex(/^\d+$/)),
        name: v.pipe(v.optional(v.nullable(v.string()), null), v.description('New label')),
        enabled: v.pipe(
          v.optional(v.nullable(v.boolean()), null),
          v.description('Whether users may link accounts on it'),
        ),
        baseUrl: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('New client API base URL'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: MatrixHomeserverSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverId: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        id: v.pipe(v.string(), v.regex(/^\d+$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdTest: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        id: v.pipe(v.string(), v.regex(/^\d+$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: MatrixHomeserverSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionBridgeVersion: t.procedure
    .input(v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }))
    .output(
      v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.object({ version: v.string() }) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionBridge: t.procedure
    .input(v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.boolean() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRecordingWelcomeServerId: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        serverId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      }),
    )
    .output(
      v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.object({ version: v.number() }) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionSettingsSip: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        sipGroups: v.pipe(v.optional(v.array(v.string()), []), v.description('New SIP groups')),
        dialInInfo: v.pipe(v.optional(v.string(), ''), v.description('New dial info')),
        sharedSecret: v.pipe(v.optional(v.string(), ''), v.description('New shared secret')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionSignalingWelcomeServerId: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v3'), 'v3'),
        serverId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({
            version: v.string(),
            warning: v.optional(v.string()),
            features: v.optional(v.pipe(v.array(v.string()), v.minLength(1))),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRecordingBackend: t.procedure
    .input(v.object({ apiVersion: v.optional(v.literal('v1'), 'v1') }))
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenRequestUpload: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        owner: v.pipe(v.string(), v.description('User that will own the recording file.')),
        fileName: v.pipe(
          v.string(),
          v.description(
            'Suggested file name of the recording. The extension must be one of the allowed recording formats.',
          ),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({ token: v.string(), password: v.string(), fileName: v.string() }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenStore: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v1'), 'v1'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        owner: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'User that will own the recording file. `null` is actually not allowed and will always result in a "400 Bad Request". It\'s only allowed code-wise to handle requests where the post data exceeded the limits, so we can return a proper error instead of "500 Internal Server Error".',
            ),
          ),
        ),
        fileName: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description(
            'The sanitized file name returned by the request-upload request. When provided, no multipart `file` is expected.',
          ),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenPinPin: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        pin: v.pipe(v.string(), v.regex(/^\d{7,32}$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenVerifyDialin: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        pin: v.pipe(v.string(), v.description('PIN the participant used to dial-in')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomDirectDialIn: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        phoneNumber: v.pipe(v.string(), v.description('Phone number that is called')),
        caller: v.pipe(v.string(), v.description('Phone number of the person calling in')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenVerifyDialout: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        number: v.pipe(v.string(), v.description('E164 formatted phone number')),
        options: v.pipe(
          v.optional(
            v.partial(
              v.object({
                actorId: v.string(),
                actorType: v.string(),
                attendeeId: v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              }),
            ),
            {},
          ),
          v.description('Additional details to verify the validity of the request'),
        ),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenOpenDialIn: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenRejectedDialout: t.procedure
    .input(
      v.object({
        apiVersion: v.optional(v.literal('v4'), 'v4'),
        token: v.pipe(v.string(), v.regex(/^[a-z0-9]{4,30}$/)),
        callId: v.string(),
        options: v.optional(v.string()),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionSignalingBackend: t.procedure
    .input(v.object({ apiVersion: v.optional(v.literal('v3'), 'v3') }))
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({
            type: v.string(),
            error: v.optional(v.object({ code: v.string(), message: v.string() })),
            auth: v.optional(
              v.object({
                version: v.string(),
                userid: v.optional(v.string()),
                user: v.optional(v.record(v.string(), v.object({}))),
              }),
            ),
            room: v.optional(
              v.object({
                version: v.string(),
                roomid: v.optional(v.string()),
                properties: v.optional(v.record(v.string(), v.object({}))),
                permissions: v.optional(v.array(v.string())),
                session: v.optional(v.record(v.string(), v.object({}))),
              }),
            ),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
