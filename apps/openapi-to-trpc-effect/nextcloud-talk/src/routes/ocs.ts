import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          darkTheme: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarEmoji: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          emoji: Schema.String.annotate({ description: 'Emoji' }),
          color: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Color of the emoji' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarDark: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenMatrixAvatarSize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          size: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([64n, 512n]))),
          mxid: Schema.String,
          darkTheme: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionBanToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(BanSchema) }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBanToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          actorType: Schema.Literals(['users', 'guests', 'emails', 'ip']).annotate({
            description: 'Type of actor to ban, or `ip` when banning a clients remote address',
          }),
          actorId: Schema.String.annotate({
            description: 'Actor ID or the IP address or range in case of type `ip`',
          }),
          internalNote: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate(
            { description: 'Optional internal note (max. 4000 characters)' },
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: BanSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionBanTokenBanId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          banId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionBotToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(BotSchema) }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBotTokenBotId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          botId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(BotSchema) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionBotTokenBotId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          botId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(BotSchema) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          mode: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0n, 1n, 2n, 3n])))
            .annotate({ description: 'Mode of the breakout rooms' }),
          amount: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
              Schema.isLessThanOrEqualToBigInt(20n),
            )
            .annotate({
              description:
                'Number of breakout rooms - Constants {@see BreakoutRoom::MINIMUM_ROOM_AMOUNT} and {@see BreakoutRoom::MAXIMUM_ROOM_AMOUNT}',
            }),
          attendeeMap: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('[]')),
          ).annotate({ description: 'Mapping of the attendees to breakout rooms' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(RoomSchema) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenBroadcast: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          message: Schema.String.annotate({ description: 'Message to broadcast' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(RoomSchema) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenAttendees: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          attendeeMap: Schema.String.annotate({
            description:
              'JSON encoded mapping of the attendees to breakout rooms `array<int, int>`',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(RoomSchema) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRequestAssistance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRequestAssistance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRooms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(RoomSchema) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRooms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(RoomSchema) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenSwitch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          target: Schema.String.annotate({ description: 'Target breakout room' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionDashboardEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(DashboardEventSchema) }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenMutualEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(DashboardEventSchema) }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionCallToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(CallPeerSchema) }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionCallToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          flags: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
              Schema.isLessThanOrEqualToBigInt(15n),
            )
            .annotate({ description: 'New flags' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionCallToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          flags: Schema.NullOr(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
                Schema.isLessThanOrEqualToBigInt(15n),
              ),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({ description: 'In-Call flags' }),
          silent: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Join the call silently',
          }),
          recordingConsent: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'When the user ticked a checkbox and agreed with being recorded (Only needed when the `config => call => recording-consent` capability is set to {@see RecordingService::CONSENT_REQUIRED_YES} or the capability is {@see RecordingService::CONSENT_REQUIRED_OPTIONAL} and the conversation `recordingConsent` value is {@see RecordingService::CONSENT_REQUIRED_YES} )',
          }),
          silentFor: Schema.Array(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({ description: 'Send no call notification for previous participants' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionCallToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          all: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionCallTokenDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          format: Schema.Literal('csv').pipe(Schema.withDecodingDefault(Effect.succeed('csv'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionCallTokenFederation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          sessionId: Schema.String.annotate({
            description: 'Federated session id to update the flags with',
          }),
          flags: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
              Schema.isLessThanOrEqualToBigInt(15n),
            )
            .annotate({ description: 'New flags' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionCallTokenFederation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          sessionId: Schema.String.annotate({ description: 'Federated session id to join with' }),
          flags: Schema.NullOr(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
                Schema.isLessThanOrEqualToBigInt(15n),
              ),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({ description: 'In-Call flags' }),
          silent: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Join the call silently',
          }),
          recordingConsent: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Agreement to be recorded' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionCallTokenFederation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          sessionId: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionCallTokenRingAttendeeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          attendeeId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionCallTokenDialoutAttendeeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          attendeeId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionCallTokenNotificationState: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          lookIntoFuture: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0n, 1n]))),
          limit: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
              Schema.isLessThanOrEqualToBigInt(200n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100n))),
          lastKnownMessageId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          lastCommonReadId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          timeout: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
              Schema.isLessThanOrEqualToBigInt(30n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(30n))),
          setReadMarker: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))
            .pipe(Schema.withDecodingDefault(Effect.succeed(1n))),
          includeLastKnown: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          noStatusUpdate: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          markNotificationsAsRead: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))
            .pipe(Schema.withDecodingDefault(Effect.succeed(1n))),
          threadId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Array(ChatMessageWithParentSchema),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          message: Schema.String.annotate({ description: 'the message to send' }),
          actorDisplayName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('')),
          ).annotate({ description: 'for guests' }),
          referenceId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'for the message to be able to later identify it again',
          }),
          replyTo: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
            .annotate({ description: 'Parent id which this message is a reply to' }),
          replyToToken: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate(
            { description: 'Parent token to which reply is initiated' },
          ),
          silent: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'If sent silent the chat message will not create any notifications',
          }),
          threadTitle: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description:
              'Only supported when not replying, when given will create a thread (requires `threads` capability)',
          }),
          threadId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
            .annotate({
              description:
                'Thread id which this message is a reply to without quoting a specific message (ignored when $replyTo is given, also requires `threads` capability)',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.NullOr(ChatMessageWithParentSchema),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionChatToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: ChatMessageSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenSchedule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(ScheduledMessageSchema) }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenSchedule: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          message: Schema.String.annotate({ description: 'The message to send' }),
          sendAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'When to send the scheduled message' }),
          replyTo: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
            .annotate({ description: 'Parent id which this scheduled message is a reply to' }),
          silent: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'If sent silent the scheduled message will not create any notifications when sent',
          }),
          threadTitle: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description:
              'Only supported when not replying, when given will create a thread (requires `threads` capability)',
          }),
          threadId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
            .annotate({
              description:
                'Thread id without quoting a specific message (requires `threads` capability)',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: ScheduledMessageSchema }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          messageId: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          message: Schema.String.annotate({ description: 'The scheduled message to send' }),
          sendAt: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'When to send the scheduled message' }),
          silent: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'If sent silent the scheduled message will not create any notifications',
          }),
          threadTitle: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'The thread title if scheduled message is creating a thread',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: ScheduledMessageSchema }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          messageId: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Struct({}) }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenShare: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          objectType: Schema.String,
          lastKnownMessageId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          limit: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
              Schema.isLessThanOrEqualToBigInt(200n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100n))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Record(Schema.String, ChatMessageSchema),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenShare: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          objectType: Schema.String.annotate({ description: 'Type of the object' }),
          objectId: Schema.String.annotate({ description: 'ID of the object' }),
          metaData: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description:
              'Additional metadata, sample value: `{\\"type\\":\\"geo-location\\",\\"id\\":\\"geo:52.5450511,13.3741463\\",\\"name\\":\\"Nextcloud Berlin Office\\",\\"latitude\\":\\"52.5450511\\",\\"longitude\\":\\"13.3741463\\"}`',
          }),
          actorDisplayName: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('')),
          ).annotate({ description: 'Guest name' }),
          referenceId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'Reference ID',
          }),
          threadId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
            .annotate({
              description:
                'Thread id which this message is a reply to without quoting a specific message (also requires `threads` capability)',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.NullOr(ChatMessageWithParentSchema),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenSummarize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          fromMessageId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
            )
            .annotate({ description: 'Offset from where on the summary should be generated' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Struct({
              taskId: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              nextOffset: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
              ),
            }),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdContext: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          messageId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
          limit: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
              Schema.isLessThanOrEqualToBigInt(100n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(50n))),
          threadId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Array(ChatMessageWithParentSchema),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          messageId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
          message: Schema.String.annotate({ description: 'the message to send' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: ChatMessageWithParentSchema }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          messageId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: ChatMessageWithParentSchema }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          messageId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: ChatReminderSchema }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          messageId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
          timestamp: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .annotate({ description: 'Timestamp of the reminder' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: ChatReminderSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          messageId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Struct({ error: Schema.optionalKey(Schema.String) }),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatUpcomingReminders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Array(ChatReminderUpcomingSchema),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenRead: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          lastReadMessage: Schema.NullOr(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(-2n),
              ),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({
              description:
                'ID if the last read message (Optional only with `chat-read-last` capability)',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenRead: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenShareOverview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          limit: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
              Schema.isLessThanOrEqualToBigInt(20n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(7n))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Record(Schema.String, Schema.Array(ChatMessageSchema)),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          messageId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
          pinUntil: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
            .annotate({ description: 'Unix timestamp when to unpin the message' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.NullOr(ChatMessageWithParentSchema),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          messageId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.NullOr(ChatMessageWithParentSchema),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinSelf: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          messageId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenMentions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          search: Schema.String,
          limit: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(20n))),
          includeStatus: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Array(ChatMentionSuggestionSchema),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenAttachmentFolder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          fileNames: Schema.Array(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({ description: 'Desired filenames to probe' }),
          allowUpdate: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Allow recipients to modify shared files' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Struct({
              folder: Schema.String,
              renames: Schema.Array(Schema.Record(Schema.String, Schema.String)),
            }),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenAttachment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          filePath: Schema.String.annotate({
            description:
              'Path of the file relative to the user\'s home root (e.g. "Talk/Group Chat-abc123/Draft/uuid.jpg")',
          }),
          referenceId: Schema.String.annotate({
            description: 'Client-generated reference ID for the message',
          }),
          talkMetaData: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate(
            { description: 'JSON-encoded metadata (caption, messageType, silent, …)' },
          ),
          fileName: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description:
              'Desired final file name; the service resolves conflicts by appending " (1)", " (2)", … if already taken',
          }),
          allowUpdate: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Allow recipients to modify shared files' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Struct({
              renames: Schema.Array(Schema.Record(Schema.String, Schema.String)),
            }),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(ConversationTagSchema) }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          name: Schema.String.annotate({ description: 'Name of the tag' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: ConversationTagSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionTagsTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          tagId: Schema.String.check(Schema.isPattern(/^\d+$/)),
          name: Schema.String.annotate({ description: 'New name for the tag' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: ConversationTagSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionTagsTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          tagId: Schema.String.check(Schema.isPattern(/^\d+$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionTagsReorder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          orderedIds: Schema.Array(Schema.String).annotate({
            description: 'Ordered list of tag IDs',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(ConversationTagSchema) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionTagsTagIdCollapsed: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          tagId: Schema.String.check(Schema.isPattern(/^\d+$/)),
          collapsed: Schema.Boolean.annotate({
            description: 'Whether the tag should be collapsed',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: ConversationTagSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionFileFileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          fileId: Schema.String.check(Schema.isPattern(/^.+$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Struct({ token: Schema.String }),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionPublicshareShareToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          shareToken: Schema.String.check(Schema.isPattern(/^.+$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Struct({
              token: Schema.String,
              userId: Schema.String,
              userDisplayName: Schema.String,
            }),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionGuestTokenName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          displayName: Schema.String.annotate({ description: 'New display name' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionLanguages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Record(Schema.String, LiveTranscriptionLanguageSchema),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTranslationLanguages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Struct({
              originLanguages: Schema.Record(Schema.String, LiveTranscriptionLanguageSchema),
              targetLanguages: Schema.Record(Schema.String, LiveTranscriptionLanguageSchema),
              defaultTargetLanguageId: Schema.String,
            }),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          languageId: Schema.String.annotate({ description: 'the ID of the language to set' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenTargetLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          targetLanguageId: Schema.String.annotate({
            description: 'the ID of the language to set',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionMatrixAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Struct({
              canLink: Schema.Boolean,
              account: Schema.NullOr(MatrixAccountSchema),
              connected: Schema.Boolean,
              homeservers: Schema.Array(MatrixLinkHomeserverSchema),
            }),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionMatrixAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          password: Schema.String.annotate({ description: 'Matrix password' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: MatrixAccountSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionMatrixAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          homeserverId: Schema.String.annotate({ description: 'Id of the homeserver' }),
          user: Schema.String.annotate({ description: 'Matrix localpart or full user id' }),
          password: Schema.String.annotate({ description: 'Matrix password' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: MatrixAccountSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionMatrixAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionMatrixAccountCheck: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Struct({ account: MatrixAccountSchema, connected: Schema.Boolean }),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerification: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: MatrixVerificationSchema }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerification: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: MatrixVerificationSchema }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerification: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: MatrixVerificationSchema }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerification: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionMatrixAccountBackup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          recoveryKey: Schema.String.annotate({
            description: 'Recovery key as shown by Matrix clients',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Struct({
              restored: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                ),
            }),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryRooms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          search: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          limit: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(20n))),
          since: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Struct({
              rooms: Schema.Array(MatrixDirectoryRoomSchema),
              nextBatch: Schema.NullOr(Schema.String),
              total: Schema.NullOr(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                    Schema.isGreaterThanOrEqualToBigInt(0n),
                  ),
              ),
            }),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          search: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          limit: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10n))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Struct({
              users: Schema.Array(MatrixDirectoryUserSchema),
              limited: Schema.Boolean,
            }),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionMatrixInviteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          id: Schema.String.check(Schema.isPattern(/^\d+$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Struct({ token: Schema.NullOr(Schema.String) }),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionMatrixInviteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          id: Schema.String.check(Schema.isPattern(/^\d+$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionMatrixRoom: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'Name of the room, ignored for direct chats',
          }),
          topic: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'Topic of the room',
          }),
          invites: Schema.Array(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({ description: 'Matrix user ids to invite' }),
          direct: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Create a direct chat with the only invited user',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Struct({ token: Schema.NullOr(Schema.String) }),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionMatrixRoomJoin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          reference: Schema.String.annotate({
            description: 'Room alias like `#room:example.org`, room id or a matrix.to link',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Struct({ token: Schema.NullOr(Schema.String) }),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionBridgeToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: MatterbridgeWithProcessStateSchema }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionBridgeToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          enabled: Schema.Boolean.annotate({ description: 'If the bridge should be enabled' }),
          parts: MatterbridgeConfigFieldsSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed([])),
          ).annotate({ description: 'New parts' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: MatterbridgeProcessStateSchema }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionBridgeToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Boolean }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionBridgeTokenProcess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: MatterbridgeProcessStateSchema }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionPollToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          question: Schema.String.annotate({ description: 'Question of the poll' }),
          options: Schema.Array(Schema.String).annotate({ description: 'Options of the poll' }),
          resultMode: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))
            .annotate({ description: 'Mode how the results will be shown' }),
          maxVotes: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'Number of maximum votes per voter' }),
          draft: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Whether the poll should be saved as a draft (only allowed for moderators and with `talk-polls-drafts` capability)',
          }),
          threadId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
            .annotate({
              description:
                'Thread id which this poll should be posted into (also requires `threads` capability)',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: PollDraftSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionPollTokenDraftPollId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          pollId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          question: Schema.String.annotate({ description: 'Question of the poll' }),
          options: Schema.Array(Schema.String).annotate({ description: 'Options of the poll' }),
          resultMode: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))
            .annotate({ description: 'Mode how the results will be shown' }),
          maxVotes: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'Number of maximum votes per voter' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: PollDraftSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionPollTokenDrafts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(PollDraftSchema) }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionPollTokenPollId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          pollId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: PollSchema }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionPollTokenPollId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          pollId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
          optionIds: Schema.Array(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({ description: 'IDs of the selected options' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: PollSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionPollTokenPollId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          pollId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: PollSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdExportFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          pollId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
          format: Schema.Literals(['ods', 'csv']),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionPresetsRoom: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(ConversationPresetSchema) }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionPublicshareauth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          shareToken: Schema.String.annotate({ description: 'Token of the file share' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Struct({
              token: Schema.String,
              name: Schema.String,
              displayName: Schema.String,
            }),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          messageId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
          reaction: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Record(Schema.String, Schema.Array(ReactionSchema)),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          messageId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
          reaction: Schema.String.annotate({ description: 'Emoji to add' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Record(Schema.String, Schema.Array(ReactionSchema)),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          messageId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
          reaction: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Record(Schema.String, Schema.Array(ReactionSchema)),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRecordingToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          status: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'Type of the recording' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRecordingToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRecordingTokenNotification: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          timestamp: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenRetry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          taskId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .annotate({ description: 'ID of the failed task' }),
          timestamp: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .annotate({ description: 'Timestamp of the notification to be dismissed' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenShareChat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          fileId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .annotate({ description: 'ID of the file' }),
          timestamp: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .annotate({ description: 'Timestamp of the notification to be dismissed' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoom: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          noStatusUpdate: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          includeStatus: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          modifiedSince: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          includeLastMessage: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(RoomSchema) }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoom: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          roomType: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Type of the room' }),
          ),
          invite: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description:
              'User, group, … ID to invite Deprecated: Use the `$participants` array instead',
            jsonSchemaDeprecated: true,
          }),
          roomName: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description:
              'Name of the room, unless the legacy mode providing `$invite` and `$source` is used, the name must no longer be empty with the `conversation-creation-all` capability (Ignored if `$roomType` is {@see Room::TYPE_ONE_TO_ONE})',
          }),
          source: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description:
              "Source of the invite ID ('circles' to create a room with a circle, etc.) Deprecated: Use the `$participants` array instead",
            jsonSchemaDeprecated: true,
          }),
          objectType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description:
              'Type of the object (Ignored if `$roomType` is {@see Room::TYPE_ONE_TO_ONE})',
          }),
          objectId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description:
              'ID of the object (Ignored if `$roomType` is {@see Room::TYPE_ONE_TO_ONE})',
          }),
          password: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description:
              'The room password (only available with `conversation-creation-password` capability) (Ignored if `$roomType` is not {@see Room::TYPE_PUBLIC})',
          }),
          readOnly: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))
              .annotate({
                description:
                  'Read only state of the conversation (Default writable) (only available with `conversation-creation-all` capability)',
              }),
          ),
          listable: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([0n, 1n, 2n])))
              .annotate({
                description:
                  'Scope where the conversation is listable (Default not listable for anyone) (only available with `conversation-creation-all` capability)',
              }),
          ),
          messageExpiration: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
            .annotate({
              description:
                'Seconds after which messages will disappear, 0 disables expiration (Default 0) (only available with `conversation-creation-all` capability)',
            }),
          lobbyState: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))
              .annotate({
                description:
                  'Lobby state of the conversation (Default lobby is disabled) (only available with `conversation-creation-all` capability)',
              }),
          ),
          lobbyTimer: Schema.NullOr(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              ),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({
              description:
                'Timer when the lobby will be removed (Default null, will not be disabled automatically) (only available with `conversation-creation-all` capability)',
            }),
          sipEnabled: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([0n, 1n, 2n])))
              .annotate({
                description:
                  'Whether SIP dial-in shall be enabled (only available with `conversation-creation-all` capability)',
              }),
          ),
          permissions: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
                Schema.isLessThanOrEqualToBigInt(511n),
              )
              .annotate({
                description:
                  'Default permissions for participants (only available with `conversation-creation-all` capability)',
              }),
          ),
          recordingConsent: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))
              .annotate({
                description:
                  'Whether participants need to agree to a recording before joining a call (only available with `conversation-creation-all` capability)',
              }),
          ),
          mentionPermissions: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))
              .annotate({
                description:
                  'Who can mention at-all in the chat (only available with `conversation-creation-all` capability)',
              }),
          ),
          description: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description:
              'Description for the conversation (limited to 2.000 characters) (only available with `conversation-creation-all` capability)',
          }),
          emoji: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({
              description:
                'Emoji for the avatar of the conversation (only available with `conversation-creation-all` capability)',
            }),
          avatarColor: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({
              description:
                'Background color of the avatar (Only considered when an emoji was provided) (only available with `conversation-creation-all` capability)',
            }),
          participants: InvitationListSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed([])),
          ).annotate({
            description:
              'List of participants to add grouped by type (only available with `conversation-creation-all` capability)',
          }),
          owner: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description:
              'User ID that will be used as actor and made owner of the conversation. Required when the request is authenticated as external call service, otherwise ignored.',
          }),
          preset: Schema.NullOr(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({
              description:
                'Identifier of the preset that was used (only available with `conversation-preset` capability)',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionListedRoom: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          searchTerm: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(RoomSchema) }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRooms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(RoomSchema) }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          roomName: Schema.String.annotate({ description: 'New name' }),
          owner: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description:
              'User ID of an owner of the conversation that will be used as actor. Required when the request is authenticated as external call service, otherwise ignored.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomNoteToSelf: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenFavorite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenFavorite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenNotify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          level: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'New level' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenNotifyCalls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          level: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'New level' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenDescription: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          description: Schema.String.annotate({
            description:
              'New description for the conversation (limited to 2.000 characters, was 500 before Talk 21)',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          includeStatus: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(ParticipantSchema) }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          owner: Schema.String.annotate({
            description: 'User ID of an owner of the conversation that will be used as actor',
          }),
          participants: InvitationListSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed([])),
          ).annotate({
            description: 'List of participants the conversation should have grouped by type',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          newParticipant: Schema.String.annotate({ description: 'New participant' }),
          source: Schema.Literals([
            'users',
            'groups',
            'circles',
            'emails',
            'federated_users',
            'phones',
            'teams',
          ])
            .pipe(Schema.withDecodingDefault(Effect.succeed('users')))
            .annotate({ description: 'Source of the participant' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Struct({
              type: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
              ),
            }),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsParticipants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          includeStatus: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(ParticipantSchema) }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsSelf: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendees: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          attendeeId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenPublic: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          password: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description:
              'New password (only available with `conversation-creation-password` capability)',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenPublic: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenReadOnly: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          state: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))
            .annotate({ description: 'New read-only state' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenListable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          scope: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0n, 1n, 2n])))
            .annotate({ description: 'Scope where the room is listable' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenMentionPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          mentionPermissions: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))
            .annotate({ description: 'New mention permissions' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          password: Schema.String.annotate({ description: 'New password' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenArchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenArchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenPreserve: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenPreserve: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          tagIds: Schema.Array(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({ description: 'IDs of tags to assign (empty array to unassign all)' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportant: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportant: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenSensitive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenSensitive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsActive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          password: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'Password of the room',
          }),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description: 'Create a new session if necessary',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsActive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsState: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          state: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))
            .annotate({ description: 'of the room' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenModerators: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          attendeeId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .annotate({ description: 'ID of the attendee' }),
          participantType: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
            .annotate({
              description:
                'Level to promote the attendee to: owner (`1`) or moderator (`2`), `0` to only grant moderator permissions. Guests are promoted to guest moderator (`6`) and can never become owners.',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenModerators: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          attendeeId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
          participantType: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenPermissionsMode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          mode: Schema.Literals(['call', 'default']),
          permissions: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
              Schema.isLessThanOrEqualToBigInt(511n),
            )
            .annotate({ description: 'New permissions' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          attendeeId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .annotate({ description: 'ID of the attendee' }),
          method: Schema.Literals(['set', 'remove', 'add']).annotate({
            description: "Method of updating permissions ('set', 'remove', 'add')",
          }),
          permissions: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
              Schema.isLessThanOrEqualToBigInt(511n),
            )
            .annotate({ description: 'New permissions' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(ParticipantSchema) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesPermissionsAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          method: Schema.Literals(['set', 'remove', 'add']).annotate({
            description: "Method of updating permissions ('set', 'remove', 'add')",
          }),
          permissions: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
              Schema.isLessThanOrEqualToBigInt(511n),
            )
            .annotate({ description: 'New permissions' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenWebinarLobby: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          state: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0n, 1n])))
            .annotate({ description: 'New state' }),
          timer: Schema.NullOr(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              ),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({ description: 'Timer when the lobby will be removed' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenWebinarSip: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          state: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0n, 1n, 2n])))
            .annotate({ description: 'New state' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenRecordingConsent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          recordingConsent: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description:
                'New consent setting for the conversation (Only {@see RecordingService::CONSENT_REQUIRED_NO} and {@see RecordingService::CONSENT_REQUIRED_YES} are allowed here.)',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsResendInvitations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          attendeeId: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                ),
            ).annotate({ description: 'ID of the attendee' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenMessageExpiration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          seconds: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .annotate({ description: 'New time' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportEmails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          testRun: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'When set to true, the file is validated and no email is actually sent nor any participant added to the conversation',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Struct({
              invites: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                ),
              duplicates: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                ),
              invalid: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                    Schema.isGreaterThanOrEqualToBigInt(0n),
                  ),
              ),
              invalidLines: Schema.optionalKey(
                Schema.Array(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                      Schema.isGreaterThanOrEqualToBigInt(0n),
                    ),
                ),
              ),
              type: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                    Schema.isGreaterThanOrEqualToBigInt(-1n),
                    Schema.isLessThanOrEqualToBigInt(6n),
                  ),
              ),
            }),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenCapabilities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Union([CapabilitiesSchema, Schema.Unknown]),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenMeeting: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          calendarUri: Schema.String.annotate({
            description:
              "Last part of the calendar URI as seen by the participant e.g. 'personal' or 'company_shared_by_other_user'",
          }),
          start: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'Unix timestamp when the meeting starts' }),
          attendeeIds: Schema.NullOr(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({
              description:
                'List of attendee ids to invite, if null everyone will be invited, if empty array only the actor will receive the event',
            }),
          end: Schema.NullOr(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({
              description:
                'Unix timestamp when the meeting ends, falls back to 60 minutes after start',
            }),
          title: Schema.NullOr(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({
              description:
                'Title or summary of the event, falling back to the conversation name if none is given',
            }),
          description: Schema.NullOr(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({
              description:
                'Description of the event, falling back to the conversation description if none is given',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenMute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          muteUntil: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'Unix timestamp until notifications are muted' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenMute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionSettingsUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          key: Schema.Literals([
            'attachment_folder',
            'read_status_privacy',
            'typing_privacy',
            'play_sounds',
          ]).annotate({ description: 'Key to update' }),
          value: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
                Schema.String,
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
              ]),
            ).annotate({ description: 'New value for the key' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionSignalingSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v3').pipe(Schema.withDecodingDefault(Effect.succeed('v3'))),
          token: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: SignalingSettingsSchema }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionSignalingToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v3').pipe(Schema.withDecodingDefault(Effect.succeed('v3'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Array(
              Schema.Struct({
                type: Schema.String,
                data: Schema.Union([Schema.Array(SignalingSessionSchema), Schema.String]),
              }),
            ),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionSignalingToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v3').pipe(Schema.withDecodingDefault(Effect.succeed('v3'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          messages: Schema.String.annotate({ description: 'JSON encoded messages' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedTempUserAvatar: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedTempUserAvatar: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsRecent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          limit: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
              Schema.isLessThanOrEqualToBigInt(50n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(50n))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(ThreadInfoSchema) }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatSubscribedThreads: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          limit: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
              Schema.isLessThanOrEqualToBigInt(100n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100n))),
          offset: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(ThreadInfoSchema) }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          threadId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: ThreadInfoSchema }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          threadId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
          threadTitle: Schema.String.annotate({
            description: 'New thread title, must not be empty',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: ThreadInfoSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsMessageIdNotify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          messageId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
          level: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'New level' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: ThreadInfoSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          size: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([64n, 512n]))),
          cloudId: Schema.String,
          darkTheme: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeDark: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          size: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([64n, 512n]))),
          cloudId: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          size: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([64n, 512n]))),
          cloudId: Schema.String,
          darkTheme: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeDark: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          size: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([64n, 512n]))),
          cloudId: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionFederationInvitationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionFederationInvitationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionFederationInvitation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(FederationInviteSchema) }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenFederationActive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          sessionId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Federated session id to join with',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenFederationActive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          sessionId: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBotTokenMessage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          message: Schema.String.annotate({ description: 'The message to send' }),
          referenceId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'For the message to be able to later identify it again',
          }),
          replyTo: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
            .annotate({ description: 'Parent id which this message is a reply to' }),
          silent: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'If sent silent the chat message will not create any notifications',
          }),
          threadTitle: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description:
              'Only supported when not replying, when given will create a thread (requires `threads` capability)',
          }),
          threadId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
            .annotate({
              description:
                'Thread id which this message is a reply to without quoting a specific message (ignored when $replyTo is given, also requires `threads` capability)',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBotTokenReactionMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          messageId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          reaction: Schema.String.annotate({ description: 'Reaction to add' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionBotTokenReactionMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          messageId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          reaction: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBotAskFeatures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.annotate({ description: 'Conversation token' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: BotFeaturesSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionBotAdmin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(BotWithDetailsSchema) }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionCertificateExpiration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          host: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Struct({
              expiration_in_days: Schema.NullOr(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
              ),
            }),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionHostedsignalingserverRequesttrial: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          url: Schema.String.annotate({ description: 'Server URL' }),
          name: Schema.String.annotate({ description: 'Display name of the user' }),
          email: Schema.String.annotate({ description: 'Email of the user' }),
          language: Schema.String.annotate({ description: 'Language of the user' }),
          country: Schema.String.annotate({ description: 'Country of the user' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Record(Schema.String, Schema.Struct({})),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionHostedsignalingserverDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserver: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(MatrixHomeserverSchema) }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserver: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          serverName: Schema.String.annotate({
            description: 'Matrix server name, e.g. example.org',
          }),
          name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'Label shown to users',
          }),
          baseUrl: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'Optional client API base URL override',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: MatrixHomeserverSchema }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          id: Schema.String.check(Schema.isPattern(/^\d+$/)),
          name: Schema.NullOr(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({ description: 'New label' }),
          enabled: Schema.NullOr(Schema.Boolean)
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({ description: 'Whether users may link accounts on it' }),
          baseUrl: Schema.NullOr(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({ description: 'New client API base URL' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: MatrixHomeserverSchema }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          id: Schema.String.check(Schema.isPattern(/^\d+$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          id: Schema.String.check(Schema.isPattern(/^\d+$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: MatrixHomeserverSchema }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionBridgeVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Struct({ version: Schema.String }),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionBridge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Boolean }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRecordingWelcomeServerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          serverId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Struct({ version: Schema.Number }),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionSettingsSip: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          sipGroups: Schema.Array(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({ description: 'New SIP groups' }),
          dialInInfo: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'New dial info',
          }),
          sharedSecret: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate(
            { description: 'New shared secret' },
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionSignalingWelcomeServerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v3').pipe(Schema.withDecodingDefault(Effect.succeed('v3'))),
          serverId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Struct({
              version: Schema.String,
              warning: Schema.optionalKey(Schema.String),
              features: Schema.optionalKey(
                Schema.Array(Schema.String).check(Schema.isMinLength(1)),
              ),
            }),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRecordingBackend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenRequestUpload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          owner: Schema.String.annotate({ description: 'User that will own the recording file.' }),
          fileName: Schema.String.annotate({
            description:
              'Suggested file name of the recording. The extension must be one of the allowed recording formats.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Struct({
              token: Schema.String,
              password: Schema.String,
              fileName: Schema.String,
            }),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenStore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v1').pipe(Schema.withDecodingDefault(Effect.succeed('v1'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          owner: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'User that will own the recording file. `null` is actually not allowed and will always result in a "400 Bad Request". It\'s only allowed code-wise to handle requests where the post data exceeded the limits, so we can return a proper error instead of "500 Internal Server Error".',
            }),
          ),
          fileName: Schema.NullOr(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({
              description:
                'The sanitized file name returned by the request-upload request. When provided, no multipart `file` is expected.',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenPinPin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          pin: Schema.String.check(Schema.isPattern(/^\d{7,32}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenVerifyDialin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          pin: Schema.String.annotate({ description: 'PIN the participant used to dial-in' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomDirectDialIn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          phoneNumber: Schema.String.annotate({ description: 'Phone number that is called' }),
          caller: Schema.String.annotate({ description: 'Phone number of the person calling in' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenVerifyDialout: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          number: Schema.String.annotate({ description: 'E164 formatted phone number' }),
          options: Schema.Struct({
            actorId: Schema.optionalKey(Schema.String),
            actorType: Schema.optionalKey(Schema.String),
            attendeeId: Schema.optionalKey(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          })
            .pipe(Schema.withDecodingDefault(Effect.succeed({})))
            .annotate({ description: 'Additional details to verify the validity of the request' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenOpenDialIn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: RoomSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenRejectedDialout: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v4').pipe(Schema.withDecodingDefault(Effect.succeed('v4'))),
          token: Schema.String.check(Schema.isPattern(/^[a-z0-9]{4,30}$/)),
          callId: Schema.String,
          options: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.NullOr(Schema.Unknown) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionSignalingBackend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiVersion: Schema.Literal('v3').pipe(Schema.withDecodingDefault(Effect.succeed('v3'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Struct({
              type: Schema.String,
              error: Schema.optionalKey(
                Schema.Struct({ code: Schema.String, message: Schema.String }),
              ),
              auth: Schema.optionalKey(
                Schema.Struct({
                  version: Schema.String,
                  userid: Schema.optionalKey(Schema.String),
                  user: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
                }),
              ),
              room: Schema.optionalKey(
                Schema.Struct({
                  version: Schema.String,
                  roomid: Schema.optionalKey(Schema.String),
                  properties: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
                  permissions: Schema.optionalKey(Schema.Array(Schema.String)),
                  session: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
                }),
              ),
            }),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
