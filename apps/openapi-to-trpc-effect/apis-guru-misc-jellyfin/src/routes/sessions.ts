import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  DeviceProfileSchema,
  GeneralCommandTypeSchema,
  PlayCommandSchema,
  PlaybackProgressInfoSchema,
  PlaybackStartInfoSchema,
  PlaybackStopInfoSchema,
  PlaystateCommandSchema,
  SessionInfoSchema,
} from '../components'

const t = initTRPC.create()

export const SessionsRouter = t.router({
  getSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          controllableByUserId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Filter by sessions that a given user is allowed to remote control.',
            }),
          ),
          deviceId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Filter by device Id.' }),
          ),
          activeWithinSeconds: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. Filter by sessions that were active in the last n seconds.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SessionInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsCapabilities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The session id.' }),
          ),
          playableMediaTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'A list of playable media types, comma delimited. Audio, Video, Book, Photo.',
            }),
          ),
          supportedCommands: Schema.optionalKey(
            Schema.NullOr(Schema.Array(GeneralCommandTypeSchema)).annotate({
              description: 'A list of supported remote control commands, comma delimited.',
            }),
          ),
          supportsMediaControl: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Determines whether media can be played remotely..' }),
          supportsSync: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Determines whether sync is supported.' }),
          supportsPersistentIdentifier: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description: 'Determines whether the device supports a unique identifier.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsCapabilitiesFull: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The session id.' }),
          ),
          AppStoreUrl: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the app store url.',
            }),
          ),
          DeviceProfile: Schema.optionalKey(DeviceProfileSchema),
          IconUrl: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the icon url.' }),
          ),
          MessageCallbackUrl: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the message callback url.',
            }),
          ),
          PlayableMediaTypes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Gets or sets the list of playable media types.',
            }),
          ),
          SupportedCommands: Schema.optionalKey(
            Schema.NullOr(Schema.Array(GeneralCommandTypeSchema)).annotate({
              description: 'Gets or sets the list of supported commands.',
            }),
          ),
          SupportsContentUploading: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Gets or sets a value indicating whether session supports content uploading.',
            }),
          ),
          SupportsMediaControl: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Gets or sets a value indicating whether session supports media control.',
            }),
          ),
          SupportsPersistentIdentifier: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Gets or sets a value indicating whether session supports a persistent identifier.',
            }),
          ),
          SupportsSync: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Gets or sets a value indicating whether session supports sync.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsLogout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSessionsPlaying: t.procedure
    .input(Schema.toStandardSchemaV1(PlaybackStartInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsPlayingPing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          playSessionId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Playback session id.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsPlayingProgress: t.procedure
    .input(Schema.toStandardSchemaV1(PlaybackProgressInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsPlayingStopped: t.procedure
    .input(Schema.toStandardSchemaV1(PlaybackStopInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsViewing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The session id.' }),
          ),
          itemId: Schema.String.annotate({ description: 'The item id.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdCommand: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.String.annotate({ description: 'The session id.' }),
          Arguments: Schema.optionalKey(Schema.NullOr(Schema.Record(Schema.String, Schema.String))),
          ControllingUserId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          Name: Schema.optionalKey(GeneralCommandTypeSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdCommandCommand: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.String.annotate({ description: 'The session id.' }),
          command: GeneralCommandTypeSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdMessage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.String.annotate({ description: 'The session id.' }),
          text: Schema.String.annotate({ description: 'The message test.' }),
          header: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The message header.' }),
          ),
          timeoutMs: Schema.optionalKey(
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
                ),
            ).annotate({
              description:
                'The message timeout. If omitted the user will have to confirm viewing the message.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdPlaying: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.String.annotate({ description: 'The session id.' }),
          playCommand: PlayCommandSchema,
          itemIds: Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
            description: 'The ids of the items to play, comma delimited.',
          }),
          startPositionTicks: Schema.optionalKey(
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
                ),
            ).annotate({ description: 'The starting position of the first item.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdPlayingCommand: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.String.annotate({ description: 'The session id.' }),
          command: PlaystateCommandSchema,
          seekPositionTicks: Schema.optionalKey(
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
                ),
            ).annotate({ description: 'The optional position ticks.' }),
          ),
          controllingUserId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The optional controlling user id.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdSystemCommand: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.String.annotate({ description: 'The session id.' }),
          command: GeneralCommandTypeSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdUserUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.String.annotate({ description: 'The session id.' }),
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The user id.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSessionsSessionIdUserUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.String.annotate({ description: 'The session id.' }),
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'The user id.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdViewing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.String.annotate({ description: 'The session Id.' }),
          itemType: Schema.String.annotate({ description: 'The type of item to browse to.' }),
          itemId: Schema.String.annotate({ description: 'The Id of the item.' }),
          itemName: Schema.String.annotate({ description: 'The name of the item.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
