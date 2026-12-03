import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        darkTheme: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatar: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatar: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarEmoji: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        emoji: z.string().meta({ description: 'Emoji' }),
        color: z.string().nullable().meta({ description: 'Color of the emoji' }).exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarDark: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenMatrixAvatarSize: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(64n), z.literal(512n)])),
        mxid: z.string(),
        darkTheme: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionBanToken: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(BanSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBanToken: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        actorType: z
          .enum(['users', 'guests', 'emails', 'ip'])
          .meta({
            description: 'Type of actor to ban, or `ip` when banning a clients remote address',
          }),
        actorId: z
          .string()
          .meta({ description: 'Actor ID or the IP address or range in case of type `ip`' }),
        internalNote: z
          .string()
          .default('')
          .meta({ description: 'Optional internal note (max. 4000 characters)' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: BanSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionBanTokenBanId: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        banId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionBotToken: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(BotSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBotTokenBotId: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        botId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: BotSchema.nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionBotTokenBotId: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        botId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: BotSchema.nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsToken: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        mode: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n), z.literal(2n), z.literal(3n)]))
          .meta({ description: 'Mode of the breakout rooms' }),
        amount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(20n))
          .meta({
            description:
              'Number of breakout rooms - Constants {@see BreakoutRoom::MINIMUM_ROOM_AMOUNT} and {@see BreakoutRoom::MAXIMUM_ROOM_AMOUNT}',
          }),
        attendeeMap: z
          .string()
          .default('[]')
          .meta({ description: 'Mapping of the attendees to breakout rooms' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(RoomSchema) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsToken: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenBroadcast: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        message: z.string().meta({ description: 'Message to broadcast' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(RoomSchema) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenAttendees: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        attendeeMap: z
          .string()
          .meta({
            description:
              'JSON encoded mapping of the attendees to breakout rooms `array<int, int>`',
          }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(RoomSchema) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRequestAssistance: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRequestAssistance: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRooms: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(RoomSchema) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRooms: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(RoomSchema) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenSwitch: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        target: z.string().meta({ description: 'Target breakout room' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionDashboardEvents: t.procedure
    .input(z.object({ apiVersion: z.literal('v4').default('v4') }))
    .output(
      z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(DashboardEventSchema) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenMutualEvents: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(
      z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(DashboardEventSchema) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionCallToken: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(CallPeerSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionCallToken: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        flags: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(15n))
          .meta({ description: 'New flags' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionCallToken: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        flags: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(15n))
          .nullable()
          .default(null)
          .meta({ description: 'In-Call flags' })
          .exactOptional(),
        silent: z
          .boolean()
          .default(false)
          .meta({ description: 'Join the call silently' })
          .exactOptional(),
        recordingConsent: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When the user ticked a checkbox and agreed with being recorded (Only needed when the `config => call => recording-consent` capability is set to {@see RecordingService::CONSENT_REQUIRED_YES} or the capability is {@see RecordingService::CONSENT_REQUIRED_OPTIONAL} and the conversation `recordingConsent` value is {@see RecordingService::CONSENT_REQUIRED_YES} )',
          })
          .exactOptional(),
        silentFor: z
          .array(z.string())
          .default([])
          .meta({ description: 'Send no call notification for previous participants' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionCallToken: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        all: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionCallTokenDownload: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        format: z.literal('csv').default('csv').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionCallTokenFederation: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        sessionId: z
          .string()
          .meta({ description: 'Federated session id to update the flags with' }),
        flags: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(15n))
          .meta({ description: 'New flags' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionCallTokenFederation: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        sessionId: z.string().meta({ description: 'Federated session id to join with' }),
        flags: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(15n))
          .nullable()
          .default(null)
          .meta({ description: 'In-Call flags' })
          .exactOptional(),
        silent: z
          .boolean()
          .default(false)
          .meta({ description: 'Join the call silently' })
          .exactOptional(),
        recordingConsent: z
          .boolean()
          .default(false)
          .meta({ description: 'Agreement to be recorded' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionCallTokenFederation: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        sessionId: z.string(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionCallTokenRingAttendeeId: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        attendeeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionCallTokenDialoutAttendeeId: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        attendeeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionCallTokenNotificationState: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatToken: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        lookIntoFuture: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n)])),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(200n))
          .default(100n)
          .exactOptional(),
        lastKnownMessageId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .default(0n)
          .exactOptional(),
        lastCommonReadId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .default(0n)
          .exactOptional(),
        timeout: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(30n))
          .default(30n)
          .exactOptional(),
        setReadMarker: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .default(1n)
          .exactOptional(),
        includeLastKnown: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .default(0n)
          .exactOptional(),
        noStatusUpdate: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .default(0n)
          .exactOptional(),
        markNotificationsAsRead: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .default(1n)
          .exactOptional(),
        threadId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .default(0n)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.array(ChatMessageWithParentSchema) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatToken: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        message: z.string().meta({ description: 'the message to send' }),
        actorDisplayName: z
          .string()
          .default('')
          .meta({ description: 'for guests' })
          .exactOptional(),
        referenceId: z
          .string()
          .default('')
          .meta({ description: 'for the message to be able to later identify it again' })
          .exactOptional(),
        replyTo: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .default(0n)
          .meta({ description: 'Parent id which this message is a reply to' })
          .exactOptional(),
        replyToToken: z
          .string()
          .default('')
          .meta({ description: 'Parent token to which reply is initiated' })
          .exactOptional(),
        silent: z
          .boolean()
          .default(false)
          .meta({
            description: 'If sent silent the chat message will not create any notifications',
          })
          .exactOptional(),
        threadTitle: z
          .string()
          .default('')
          .meta({
            description:
              'Only supported when not replying, when given will create a thread (requires `threads` capability)',
          })
          .exactOptional(),
        threadId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .meta({
            description:
              'Thread id which this message is a reply to without quoting a specific message (ignored when $replyTo is given, also requires `threads` capability)',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: ChatMessageWithParentSchema.nullable() }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionChatToken: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ChatMessageSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenSchedule: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(
      z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ScheduledMessageSchema) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenSchedule: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        message: z.string().meta({ description: 'The message to send' }),
        sendAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'When to send the scheduled message' }),
        replyTo: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .default(0n)
          .meta({ description: 'Parent id which this scheduled message is a reply to' })
          .exactOptional(),
        silent: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If sent silent the scheduled message will not create any notifications when sent',
          })
          .exactOptional(),
        threadTitle: z
          .string()
          .default('')
          .meta({
            description:
              'Only supported when not replying, when given will create a thread (requires `threads` capability)',
          })
          .exactOptional(),
        threadId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .meta({
            description:
              'Thread id without quoting a specific message (requires `threads` capability)',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ScheduledMessageSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMessageId: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        messageId: z.string().regex(/^[0-9]+$/),
        message: z.string().meta({ description: 'The scheduled message to send' }),
        sendAt: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'When to send the scheduled message' }),
        silent: z
          .boolean()
          .default(false)
          .meta({
            description: 'If sent silent the scheduled message will not create any notifications',
          })
          .exactOptional(),
        threadTitle: z
          .string()
          .default('')
          .meta({ description: 'The thread title if scheduled message is creating a thread' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ScheduledMessageSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMessageId: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        messageId: z.string().regex(/^[0-9]+$/),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.object({}) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenShare: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        objectType: z.string(),
        lastKnownMessageId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .default(0n)
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(200n))
          .default(100n)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), ChatMessageSchema) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenShare: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        objectType: z.string().meta({ description: 'Type of the object' }),
        objectId: z.string().meta({ description: 'ID of the object' }),
        metaData: z
          .string()
          .default('')
          .meta({
            description:
              'Additional metadata, sample value: `{\\"type\\":\\"geo-location\\",\\"id\\":\\"geo:52.5450511,13.3741463\\",\\"name\\":\\"Nextcloud Berlin Office\\",\\"latitude\\":\\"52.5450511\\",\\"longitude\\":\\"13.3741463\\"}`',
          })
          .exactOptional(),
        actorDisplayName: z
          .string()
          .default('')
          .meta({ description: 'Guest name' })
          .exactOptional(),
        referenceId: z.string().default('').meta({ description: 'Reference ID' }).exactOptional(),
        threadId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .meta({
            description:
              'Thread id which this message is a reply to without quoting a specific message (also requires `threads` capability)',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: ChatMessageWithParentSchema.nullable() }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenSummarize: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        fromMessageId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({ description: 'Offset from where on the summary should be generated' }),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({
            taskId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
            nextOffset: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .exactOptional(),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdContext: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        messageId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n)),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(100n))
          .default(50n)
          .exactOptional(),
        threadId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .default(0n)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.array(ChatMessageWithParentSchema) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageId: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        messageId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n)),
        message: z.string().meta({ description: 'the message to send' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ChatMessageWithParentSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageId: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        messageId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n)),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ChatMessageWithParentSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminder: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        messageId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n)),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ChatReminderSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminder: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        messageId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n)),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .meta({ description: 'Timestamp of the reminder' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ChatReminderSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminder: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        messageId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n)),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({ error: z.string().exactOptional() }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatUpcomingReminders: t.procedure
    .input(z.object({ apiVersion: z.literal('v1').default('v1') }))
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.array(ChatReminderUpcomingSchema) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenRead: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        lastReadMessage: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(-2n))
          .nullable()
          .default(null)
          .meta({
            description:
              'ID if the last read message (Optional only with `chat-read-last` capability)',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenRead: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenShareOverview: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(20n))
          .default(7n)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.record(z.string(), z.array(ChatMessageSchema)),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPin: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        messageId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n)),
        pinUntil: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .default(0n)
          .meta({ description: 'Unix timestamp when to unpin the message' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: ChatMessageWithParentSchema.nullable() }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPin: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        messageId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n)),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: ChatMessageWithParentSchema.nullable() }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinSelf: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        messageId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n)),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenMentions: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        search: z.string(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(20n)
          .exactOptional(),
        includeStatus: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.array(ChatMentionSuggestionSchema) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenAttachmentFolder: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        fileNames: z
          .array(z.string())
          .default([])
          .meta({ description: 'Desired filenames to probe' })
          .exactOptional(),
        allowUpdate: z
          .boolean()
          .default(false)
          .meta({ description: 'Allow recipients to modify shared files' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({
            folder: z.string(),
            renames: z.array(z.record(z.string(), z.string())),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenAttachment: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        filePath: z
          .string()
          .meta({
            description:
              'Path of the file relative to the user\'s home root (e.g. "Talk/Group Chat-abc123/Draft/uuid.jpg")',
          }),
        referenceId: z
          .string()
          .meta({ description: 'Client-generated reference ID for the message' }),
        talkMetaData: z
          .string()
          .default('')
          .meta({ description: 'JSON-encoded metadata (caption, messageType, silent, …)' })
          .exactOptional(),
        fileName: z
          .string()
          .default('')
          .meta({
            description:
              'Desired final file name; the service resolves conflicts by appending " (1)", " (2)", … if already taken',
          })
          .exactOptional(),
        allowUpdate: z
          .boolean()
          .default(false)
          .meta({ description: 'Allow recipients to modify shared files' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({ renames: z.array(z.record(z.string(), z.string())) }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionTags: t.procedure
    .input(z.object({ apiVersion: z.literal('v4').default('v4') }))
    .output(
      z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ConversationTagSchema) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionTags: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        name: z.string().meta({ description: 'Name of the tag' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ConversationTagSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionTagsTagId: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        tagId: z.string().regex(/^\d+$/),
        name: z.string().meta({ description: 'New name for the tag' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ConversationTagSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionTagsTagId: t.procedure
    .input(
      z.object({ apiVersion: z.literal('v4').default('v4'), tagId: z.string().regex(/^\d+$/) }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionTagsReorder: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        orderedIds: z.array(z.string()).meta({ description: 'Ordered list of tag IDs' }),
      }),
    )
    .output(
      z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ConversationTagSchema) }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionTagsTagIdCollapsed: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        tagId: z.string().regex(/^\d+$/),
        collapsed: z.boolean().meta({ description: 'Whether the tag should be collapsed' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ConversationTagSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionFileFileId: t.procedure
    .input(
      z.object({ apiVersion: z.literal('v1').default('v1'), fileId: z.string().regex(/^.+$/) }),
    )
    .output(
      z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.object({ token: z.string() }) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionPublicshareShareToken: t.procedure
    .input(
      z.object({ apiVersion: z.literal('v1').default('v1'), shareToken: z.string().regex(/^.+$/) }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({ token: z.string(), userId: z.string(), userDisplayName: z.string() }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionGuestTokenName: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        displayName: z.string().meta({ description: 'New display name' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionToken: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionToken: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionLanguages: t.procedure
    .input(z.object({ apiVersion: z.literal('v1').default('v1') }))
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.record(z.string(), LiveTranscriptionLanguageSchema),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTranslationLanguages: t.procedure
    .input(z.object({ apiVersion: z.literal('v1').default('v1') }))
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({
            originLanguages: z.record(z.string(), LiveTranscriptionLanguageSchema),
            targetLanguages: z.record(z.string(), LiveTranscriptionLanguageSchema),
            defaultTargetLanguageId: z.string(),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenLanguage: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        languageId: z.string().meta({ description: 'the ID of the language to set' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenTargetLanguage: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        targetLanguageId: z.string().meta({ description: 'the ID of the language to set' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionMatrixAccount: t.procedure
    .input(z.object({ apiVersion: z.literal('v1').default('v1') }))
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({
            canLink: z.boolean(),
            account: MatrixAccountSchema.nullable(),
            connected: z.boolean(),
            homeservers: z.array(MatrixLinkHomeserverSchema),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionMatrixAccount: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        password: z.string().meta({ description: 'Matrix password' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: MatrixAccountSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionMatrixAccount: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        homeserverId: z.string().meta({ description: 'Id of the homeserver' }),
        user: z.string().meta({ description: 'Matrix localpart or full user id' }),
        password: z.string().meta({ description: 'Matrix password' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: MatrixAccountSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionMatrixAccount: t.procedure
    .input(z.object({ apiVersion: z.literal('v1').default('v1') }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionMatrixAccountCheck: t.procedure
    .input(z.object({ apiVersion: z.literal('v1').default('v1') }))
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({ account: MatrixAccountSchema, connected: z.boolean() }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerification: t.procedure
    .input(z.object({ apiVersion: z.literal('v1').default('v1') }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: MatrixVerificationSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerification: t.procedure
    .input(z.object({ apiVersion: z.literal('v1').default('v1') }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: MatrixVerificationSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerification: t.procedure
    .input(z.object({ apiVersion: z.literal('v1').default('v1') }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: MatrixVerificationSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerification: t.procedure
    .input(z.object({ apiVersion: z.literal('v1').default('v1') }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionMatrixAccountBackup: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        recoveryKey: z.string().meta({ description: 'Recovery key as shown by Matrix clients' }),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({
            restored: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(0n)),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryRooms: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        search: z.string().default('').exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(20n)
          .exactOptional(),
        since: z.string().default('').exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({
            rooms: z.array(MatrixDirectoryRoomSchema),
            nextBatch: z.string().nullable(),
            total: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(0n))
              .nullable(),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryUsers: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        search: z.string().default('').exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(10n)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({ users: z.array(MatrixDirectoryUserSchema), limited: z.boolean() }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionMatrixInviteId: t.procedure
    .input(z.object({ apiVersion: z.literal('v1').default('v1'), id: z.string().regex(/^\d+$/) }))
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ token: z.string().nullable() }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionMatrixInviteId: t.procedure
    .input(z.object({ apiVersion: z.literal('v1').default('v1'), id: z.string().regex(/^\d+$/) }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionMatrixRoom: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        name: z
          .string()
          .default('')
          .meta({ description: 'Name of the room, ignored for direct chats' })
          .exactOptional(),
        topic: z.string().default('').meta({ description: 'Topic of the room' }).exactOptional(),
        invites: z
          .array(z.string())
          .default([])
          .meta({ description: 'Matrix user ids to invite' })
          .exactOptional(),
        direct: z
          .boolean()
          .default(false)
          .meta({ description: 'Create a direct chat with the only invited user' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ token: z.string().nullable() }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionMatrixRoomJoin: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        reference: z
          .string()
          .meta({
            description: 'Room alias like `#room:example.org`, room id or a matrix.to link',
          }),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ token: z.string().nullable() }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionBridgeToken: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: MatterbridgeWithProcessStateSchema }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionBridgeToken: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        enabled: z.boolean().meta({ description: 'If the bridge should be enabled' }),
        parts: MatterbridgeConfigFieldsSchema.default([])
          .meta({ description: 'New parts' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({ ocs: z.object({ meta: OCSMetaSchema, data: MatterbridgeProcessStateSchema }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionBridgeToken: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.boolean() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionBridgeTokenProcess: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(
      z.object({ ocs: z.object({ meta: OCSMetaSchema, data: MatterbridgeProcessStateSchema }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionPollToken: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        question: z.string().meta({ description: 'Question of the poll' }),
        options: z.array(z.string()).meta({ description: 'Options of the poll' }),
        resultMode: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .meta({ description: 'Mode how the results will be shown' }),
        maxVotes: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of maximum votes per voter' }),
        draft: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether the poll should be saved as a draft (only allowed for moderators and with `talk-polls-drafts` capability)',
          })
          .exactOptional(),
        threadId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .meta({
            description:
              'Thread id which this poll should be posted into (also requires `threads` capability)',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PollDraftSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionPollTokenDraftPollId: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        pollId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        question: z.string().meta({ description: 'Question of the poll' }),
        options: z.array(z.string()).meta({ description: 'Options of the poll' }),
        resultMode: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .meta({ description: 'Mode how the results will be shown' }),
        maxVotes: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of maximum votes per voter' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PollDraftSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionPollTokenDrafts: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(PollDraftSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionPollTokenPollId: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        pollId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n)),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PollSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionPollTokenPollId: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        pollId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n)),
        optionIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .default([])
          .meta({ description: 'IDs of the selected options' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PollSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionPollTokenPollId: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        pollId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n)),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PollSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdExportFormat: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        pollId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n)),
        format: z.enum(['ods', 'csv']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionPresetsRoom: t.procedure
    .input(z.object({ apiVersion: z.literal('v1').default('v1') }))
    .output(
      z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ConversationPresetSchema) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionPublicshareauth: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        shareToken: z.string().meta({ description: 'Token of the file share' }),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({ token: z.string(), name: z.string(), displayName: z.string() }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageId: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        messageId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n)),
        reaction: z.string().nullable().exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.array(ReactionSchema)) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageId: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        messageId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n)),
        reaction: z.string().meta({ description: 'Emoji to add' }),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.array(ReactionSchema)) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageId: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        messageId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n)),
        reaction: z.string(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.array(ReactionSchema)) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRecordingToken: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        status: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Type of the recording' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRecordingToken: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRecordingTokenNotification: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n)),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenRetry: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        taskId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .meta({ description: 'ID of the failed task' }),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .meta({ description: 'Timestamp of the notification to be dismissed' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenShareChat: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        fileId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .meta({ description: 'ID of the file' }),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .meta({ description: 'Timestamp of the notification to be dismissed' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoom: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        noStatusUpdate: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .default(0n)
          .exactOptional(),
        includeStatus: z.boolean().default(false).exactOptional(),
        modifiedSince: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .default(0n)
          .exactOptional(),
        includeLastMessage: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(RoomSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoom: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        roomType: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Type of the room' })
          .exactOptional(),
        invite: z
          .string()
          .default('')
          .meta({
            description:
              'User, group, … ID to invite Deprecated: Use the `$participants` array instead',
            deprecated: true,
          })
          .exactOptional(),
        roomName: z
          .string()
          .default('')
          .meta({
            description:
              'Name of the room, unless the legacy mode providing `$invite` and `$source` is used, the name must no longer be empty with the `conversation-creation-all` capability (Ignored if `$roomType` is {@see Room::TYPE_ONE_TO_ONE})',
          })
          .exactOptional(),
        source: z
          .string()
          .default('')
          .meta({
            description:
              "Source of the invite ID ('circles' to create a room with a circle, etc.) Deprecated: Use the `$participants` array instead",
            deprecated: true,
          })
          .exactOptional(),
        objectType: z
          .string()
          .default('')
          .meta({
            description:
              'Type of the object (Ignored if `$roomType` is {@see Room::TYPE_ONE_TO_ONE})',
          })
          .exactOptional(),
        objectId: z
          .string()
          .default('')
          .meta({
            description:
              'ID of the object (Ignored if `$roomType` is {@see Room::TYPE_ONE_TO_ONE})',
          })
          .exactOptional(),
        password: z
          .string()
          .default('')
          .meta({
            description:
              'The room password (only available with `conversation-creation-password` capability) (Ignored if `$roomType` is not {@see Room::TYPE_PUBLIC})',
          })
          .exactOptional(),
        readOnly: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .meta({
            description:
              'Read only state of the conversation (Default writable) (only available with `conversation-creation-all` capability)',
          })
          .exactOptional(),
        listable: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n), z.literal(2n)]))
          .meta({
            description:
              'Scope where the conversation is listable (Default not listable for anyone) (only available with `conversation-creation-all` capability)',
          })
          .exactOptional(),
        messageExpiration: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .default(0n)
          .meta({
            description:
              'Seconds after which messages will disappear, 0 disables expiration (Default 0) (only available with `conversation-creation-all` capability)',
          })
          .exactOptional(),
        lobbyState: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .meta({
            description:
              'Lobby state of the conversation (Default lobby is disabled) (only available with `conversation-creation-all` capability)',
          })
          .exactOptional(),
        lobbyTimer: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .nullable()
          .default(null)
          .meta({
            description:
              'Timer when the lobby will be removed (Default null, will not be disabled automatically) (only available with `conversation-creation-all` capability)',
          })
          .exactOptional(),
        sipEnabled: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n), z.literal(2n)]))
          .meta({
            description:
              'Whether SIP dial-in shall be enabled (only available with `conversation-creation-all` capability)',
          })
          .exactOptional(),
        permissions: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(511n))
          .meta({
            description:
              'Default permissions for participants (only available with `conversation-creation-all` capability)',
          })
          .exactOptional(),
        recordingConsent: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .meta({
            description:
              'Whether participants need to agree to a recording before joining a call (only available with `conversation-creation-all` capability)',
          })
          .exactOptional(),
        mentionPermissions: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .meta({
            description:
              'Who can mention at-all in the chat (only available with `conversation-creation-all` capability)',
          })
          .exactOptional(),
        description: z
          .string()
          .default('')
          .meta({
            description:
              'Description for the conversation (limited to 2.000 characters) (only available with `conversation-creation-all` capability)',
          })
          .exactOptional(),
        emoji: z
          .string()
          .min(1)
          .nullable()
          .default(null)
          .meta({
            description:
              'Emoji for the avatar of the conversation (only available with `conversation-creation-all` capability)',
          })
          .exactOptional(),
        avatarColor: z
          .string()
          .min(1)
          .nullable()
          .default(null)
          .meta({
            description:
              'Background color of the avatar (Only considered when an emoji was provided) (only available with `conversation-creation-all` capability)',
          })
          .exactOptional(),
        participants: InvitationListSchema.default([])
          .meta({
            description:
              'List of participants to add grouped by type (only available with `conversation-creation-all` capability)',
          })
          .exactOptional(),
        owner: z
          .string()
          .default('')
          .meta({
            description:
              'User ID that will be used as actor and made owner of the conversation. Required when the request is authenticated as external call service, otherwise ignored.',
          })
          .exactOptional(),
        preset: z
          .string()
          .nullable()
          .default(null)
          .meta({
            description:
              'Identifier of the preset that was used (only available with `conversation-preset` capability)',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionListedRoom: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        searchTerm: z.string().default('').exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(RoomSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRooms: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(RoomSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomToken: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomToken: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        roomName: z.string().meta({ description: 'New name' }),
        owner: z
          .string()
          .default('')
          .meta({
            description:
              'User ID of an owner of the conversation that will be used as actor. Required when the request is authenticated as external call service, otherwise ignored.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomToken: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomNoteToSelf: t.procedure
    .input(z.object({ apiVersion: z.literal('v4').default('v4') }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenFavorite: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenFavorite: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenNotify: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        level: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'New level' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenNotifyCalls: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        level: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'New level' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenDescription: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        description: z
          .string()
          .meta({
            description:
              'New description for the conversation (limited to 2.000 characters, was 500 before Talk 21)',
          }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenObject: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipants: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        includeStatus: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ParticipantSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipants: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        owner: z
          .string()
          .meta({
            description: 'User ID of an owner of the conversation that will be used as actor',
          }),
        participants: InvitationListSchema.default([])
          .meta({
            description: 'List of participants the conversation should have grouped by type',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipants: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        newParticipant: z.string().meta({ description: 'New participant' }),
        source: z
          .enum(['users', 'groups', 'circles', 'emails', 'federated_users', 'phones', 'teams'])
          .default('users')
          .meta({ description: 'Source of the participant' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({
            type: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .exactOptional(),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsParticipants: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        includeStatus: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ParticipantSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsSelf: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendees: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        attendeeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n)),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenPublic: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        password: z
          .string()
          .default('')
          .meta({
            description:
              'New password (only available with `conversation-creation-password` capability)',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenPublic: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenReadOnly: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        state: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .meta({ description: 'New read-only state' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenListable: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        scope: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n), z.literal(2n)]))
          .meta({ description: 'Scope where the room is listable' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenMentionPermissions: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        mentionPermissions: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .meta({ description: 'New mention permissions' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenPassword: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        password: z.string().meta({ description: 'New password' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenArchive: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenArchive: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenPreserve: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenPreserve: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenTags: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        tagIds: z
          .array(z.string())
          .default([])
          .meta({ description: 'IDs of tags to assign (empty array to unassign all)' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportant: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportant: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenSensitive: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenSensitive: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsActive: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        password: z
          .string()
          .default('')
          .meta({ description: 'Password of the room' })
          .exactOptional(),
        force: z
          .boolean()
          .default(true)
          .meta({ description: 'Create a new session if necessary' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsActive: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsState: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        state: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .meta({ description: 'of the room' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenModerators: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        attendeeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .meta({ description: 'ID of the attendee' }),
        participantType: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .meta({
            description:
              'Level to promote the attendee to: owner (`1`) or moderator (`2`), `0` to only grant moderator permissions. Guests are promoted to guest moderator (`6`) and can never become owners.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenModerators: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        attendeeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n)),
        participantType: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenPermissionsMode: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        mode: z.enum(['call', 'default']),
        permissions: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(511n))
          .meta({ description: 'New permissions' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesPermissions: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        attendeeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .meta({ description: 'ID of the attendee' }),
        method: z
          .enum(['set', 'remove', 'add'])
          .meta({ description: "Method of updating permissions ('set', 'remove', 'add')" }),
        permissions: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(511n))
          .meta({ description: 'New permissions' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ParticipantSchema) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesPermissionsAll: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        method: z
          .enum(['set', 'remove', 'add'])
          .meta({ description: "Method of updating permissions ('set', 'remove', 'add')" }),
        permissions: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(511n))
          .meta({ description: 'New permissions' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenWebinarLobby: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        state: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n)]))
          .meta({ description: 'New state' }),
        timer: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .nullable()
          .default(null)
          .meta({ description: 'Timer when the lobby will be removed' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenWebinarSip: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        state: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(0n), z.literal(1n), z.literal(2n)]))
          .meta({ description: 'New state' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenRecordingConsent: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        recordingConsent: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'New consent setting for the conversation (Only {@see RecordingService::CONSENT_REQUIRED_NO} and {@see RecordingService::CONSENT_REQUIRED_YES} are allowed here.)',
          }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsResendInvitations: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        attendeeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .nullable()
          .meta({ description: 'ID of the attendee' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenMessageExpiration: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        seconds: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .meta({ description: 'New time' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportEmails: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        testRun: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When set to true, the file is validated and no email is actually sent nor any participant added to the conversation',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({
            invites: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(0n)),
            duplicates: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(0n)),
            invalid: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(0n))
              .exactOptional(),
            invalidLines: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64().min(0n)),
              )
              .exactOptional(),
            type: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(-1n).max(6n))
              .exactOptional(),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenCapabilities: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.union([CapabilitiesSchema, z.any()]) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenMeeting: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        calendarUri: z
          .string()
          .meta({
            description:
              "Last part of the calendar URI as seen by the participant e.g. 'personal' or 'company_shared_by_other_user'",
          }),
        start: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Unix timestamp when the meeting starts' }),
        attendeeIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .nullable()
          .default(null)
          .meta({
            description:
              'List of attendee ids to invite, if null everyone will be invited, if empty array only the actor will receive the event',
          })
          .exactOptional(),
        end: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .default(null)
          .meta({
            description:
              'Unix timestamp when the meeting ends, falls back to 60 minutes after start',
          })
          .exactOptional(),
        title: z
          .string()
          .nullable()
          .default(null)
          .meta({
            description:
              'Title or summary of the event, falling back to the conversation name if none is given',
          })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .default(null)
          .meta({
            description:
              'Description of the event, falling back to the conversation description if none is given',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenMute: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        muteUntil: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Unix timestamp until notifications are muted' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenMute: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionSettingsUser: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        key: z
          .enum(['attachment_folder', 'read_status_privacy', 'typing_privacy', 'play_sounds'])
          .meta({ description: 'Key to update' }),
        value: z
          .xor([
            z.string(),
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          ])
          .nullable()
          .meta({ description: 'New value for the key' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionSignalingSettings: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v3').default('v3'),
        token: z.string().default('').exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: SignalingSettingsSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionSignalingToken: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v3').default('v3'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.array(
            z.object({
              type: z.string(),
              data: z.xor([z.array(SignalingSessionSchema), z.string()]),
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
      z.object({
        apiVersion: z.literal('v3').default('v3'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        messages: z.string().meta({ description: 'JSON encoded messages' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedTempUserAvatar: t.procedure
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedTempUserAvatar: t.procedure
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsRecent: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(50n))
          .default(50n)
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ThreadInfoSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatSubscribedThreads: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(100n))
          .default(100n)
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .default(0n)
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ThreadInfoSchema) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadId: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        threadId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n)),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ThreadInfoSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadId: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        threadId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n)),
        threadTitle: z.string().meta({ description: 'New thread title, must not be empty' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ThreadInfoSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsMessageIdNotify: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        messageId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n)),
        level: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'New level' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ThreadInfoSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSize: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(64n), z.literal(512n)])),
        cloudId: z.string(),
        darkTheme: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeDark: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(64n), z.literal(512n)])),
        cloudId: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSize: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(64n), z.literal(512n)])),
        cloudId: z.string(),
        darkTheme: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeDark: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        size: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.union([z.literal(64n), z.literal(512n)])),
        cloudId: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionFederationInvitationId: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n)),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionFederationInvitationId: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n)),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionFederationInvitation: t.procedure
    .input(z.object({ apiVersion: z.literal('v1').default('v1') }))
    .output(
      z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(FederationInviteSchema) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenFederationActive: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        sessionId: z
          .string()
          .nullable()
          .meta({ description: 'Federated session id to join with' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenFederationActive: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        sessionId: z.string(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBotTokenMessage: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        message: z.string().meta({ description: 'The message to send' }),
        referenceId: z
          .string()
          .default('')
          .meta({ description: 'For the message to be able to later identify it again' })
          .exactOptional(),
        replyTo: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .meta({ description: 'Parent id which this message is a reply to' })
          .exactOptional(),
        silent: z
          .boolean()
          .default(false)
          .meta({
            description: 'If sent silent the chat message will not create any notifications',
          })
          .exactOptional(),
        threadTitle: z
          .string()
          .default('')
          .meta({
            description:
              'Only supported when not replying, when given will create a thread (requires `threads` capability)',
          })
          .exactOptional(),
        threadId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .meta({
            description:
              'Thread id which this message is a reply to without quoting a specific message (ignored when $replyTo is given, also requires `threads` capability)',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBotTokenReactionMessageId: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        messageId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        reaction: z.string().meta({ description: 'Reaction to add' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionBotTokenReactionMessageId: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        messageId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        reaction: z.string(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBotAskFeatures: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().meta({ description: 'Conversation token' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: BotFeaturesSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionBotAdmin: t.procedure
    .input(z.object({ apiVersion: z.literal('v1').default('v1') }))
    .output(
      z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(BotWithDetailsSchema) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionCertificateExpiration: t.procedure
    .input(z.object({ apiVersion: z.literal('v1').default('v1'), host: z.string() }))
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({
            expiration_in_days: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .nullable(),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionHostedsignalingserverRequesttrial: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        url: z.string().meta({ description: 'Server URL' }),
        name: z.string().meta({ description: 'Display name of the user' }),
        email: z.string().meta({ description: 'Email of the user' }),
        language: z.string().meta({ description: 'Language of the user' }),
        country: z.string().meta({ description: 'Country of the user' }),
      }),
    )
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.object({})) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionHostedsignalingserverDelete: t.procedure
    .input(z.object({ apiVersion: z.literal('v1').default('v1') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserver: t.procedure
    .input(z.object({ apiVersion: z.literal('v1').default('v1') }))
    .output(
      z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(MatrixHomeserverSchema) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserver: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        serverName: z.string().meta({ description: 'Matrix server name, e.g. example.org' }),
        name: z.string().default('').meta({ description: 'Label shown to users' }).exactOptional(),
        baseUrl: z
          .string()
          .default('')
          .meta({ description: 'Optional client API base URL override' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: MatrixHomeserverSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverId: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        id: z.string().regex(/^\d+$/),
        name: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'New label' })
          .exactOptional(),
        enabled: z
          .boolean()
          .nullable()
          .default(null)
          .meta({ description: 'Whether users may link accounts on it' })
          .exactOptional(),
        baseUrl: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'New client API base URL' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: MatrixHomeserverSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverId: t.procedure
    .input(z.object({ apiVersion: z.literal('v1').default('v1'), id: z.string().regex(/^\d+$/) }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdTest: t.procedure
    .input(z.object({ apiVersion: z.literal('v1').default('v1'), id: z.string().regex(/^\d+$/) }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: MatrixHomeserverSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionBridgeVersion: t.procedure
    .input(z.object({ apiVersion: z.literal('v1').default('v1') }))
    .output(
      z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.object({ version: z.string() }) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionBridge: t.procedure
    .input(z.object({ apiVersion: z.literal('v1').default('v1') }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.boolean() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRecordingWelcomeServerId: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        serverId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n)),
      }),
    )
    .output(
      z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.object({ version: z.number() }) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionSettingsSip: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        sipGroups: z
          .array(z.string())
          .default([])
          .meta({ description: 'New SIP groups' })
          .exactOptional(),
        dialInInfo: z.string().default('').meta({ description: 'New dial info' }).exactOptional(),
        sharedSecret: z
          .string()
          .default('')
          .meta({ description: 'New shared secret' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionSignalingWelcomeServerId: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v3').default('v3'),
        serverId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n)),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({
            version: z.string(),
            warning: z.string().exactOptional(),
            features: z.array(z.string()).min(1).exactOptional(),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRecordingBackend: t.procedure
    .input(z.object({ apiVersion: z.literal('v1').default('v1') }))
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenRequestUpload: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        owner: z.string().meta({ description: 'User that will own the recording file.' }),
        fileName: z
          .string()
          .meta({
            description:
              'Suggested file name of the recording. The extension must be one of the allowed recording formats.',
          }),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({ token: z.string(), password: z.string(), fileName: z.string() }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenStore: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v1').default('v1'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        owner: z
          .string()
          .nullable()
          .meta({
            description:
              'User that will own the recording file. `null` is actually not allowed and will always result in a "400 Bad Request". It\'s only allowed code-wise to handle requests where the post data exceeded the limits, so we can return a proper error instead of "500 Internal Server Error".',
          })
          .exactOptional(),
        fileName: z
          .string()
          .nullable()
          .default(null)
          .meta({
            description:
              'The sanitized file name returned by the request-upload request. When provided, no multipart `file` is expected.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenPinPin: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        pin: z.string().regex(/^\d{7,32}$/),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenVerifyDialin: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        pin: z.string().meta({ description: 'PIN the participant used to dial-in' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomDirectDialIn: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        phoneNumber: z.string().meta({ description: 'Phone number that is called' }),
        caller: z.string().meta({ description: 'Phone number of the person calling in' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenVerifyDialout: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        number: z.string().meta({ description: 'E164 formatted phone number' }),
        options: z
          .object({
            actorId: z.string().exactOptional(),
            actorType: z.string().exactOptional(),
            attendeeId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .exactOptional(),
          })
          .default({})
          .meta({ description: 'Additional details to verify the validity of the request' })
          .exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenOpenDialIn: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenRejectedDialout: t.procedure
    .input(
      z.object({
        apiVersion: z.literal('v4').default('v4'),
        token: z.string().regex(/^[a-z0-9]{4,30}$/),
        callId: z.string(),
        options: z.string().exactOptional(),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionSignalingBackend: t.procedure
    .input(z.object({ apiVersion: z.literal('v3').default('v3') }))
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({
            type: z.string(),
            error: z.object({ code: z.string(), message: z.string() }).exactOptional(),
            auth: z
              .object({
                version: z.string(),
                userid: z.string().exactOptional(),
                user: z.record(z.string(), z.object({})).exactOptional(),
              })
              .exactOptional(),
            room: z
              .object({
                version: z.string(),
                roomid: z.string().exactOptional(),
                properties: z.record(z.string(), z.object({})).exactOptional(),
                permissions: z.array(z.string()).exactOptional(),
                session: z.record(z.string(), z.object({})).exactOptional(),
              })
              .exactOptional(),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
