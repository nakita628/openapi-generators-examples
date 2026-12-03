import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BaseItemKindSchema,
  ClientCapabilitiesDtoSchema,
  GeneralCommandSchema,
  GeneralCommandTypeSchema,
  MediaTypeSchema,
  MessageCommandSchema,
  PlayCommandSchema,
  PlaybackProgressInfoSchema,
  PlaybackStartInfoSchema,
  PlaybackStopInfoSchema,
  PlaystateCommandSchema,
  SessionInfoDtoSchema,
} from '../components'

const t = initTRPC.create()

export const SessionsRouter = t.router({
  postSessionsPlaying: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        PlaybackStartInfoSchema.annotate({ description: 'Class PlaybackStartInfo.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsPlayingPing: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ playSessionId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsPlayingProgress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        PlaybackProgressInfoSchema.annotate({ description: 'Class PlaybackProgressInfo.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsPlayingStopped: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        PlaybackStopInfoSchema.annotate({ description: 'Class PlaybackStopInfo.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          controllableByUserId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          deviceId: Schema.optionalKey(Schema.String),
          activeWithinSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SessionInfoDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdCommand: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sessionId: Schema.String, body: GeneralCommandSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdCommandCommand: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.String,
          command: GeneralCommandTypeSchema.annotate({
            description: 'This exists simply to identify a set of known commands.',
          }),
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
          sessionId: Schema.String,
          body: MessageCommandSchema.annotate({
            description: 'A command to display a message on a client.',
          }),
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
          sessionId: Schema.String,
          playCommand: PlayCommandSchema.annotate({ description: 'Enum PlayCommand.' }),
          itemIds: Schema.Array(Schema.String.check(Schema.isUUID())),
          startPositionTicks: Schema.optionalKey(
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
          mediaSourceId: Schema.optionalKey(Schema.String),
          audioStreamIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          subtitleStreamIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          startIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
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
          sessionId: Schema.String,
          command: PlaystateCommandSchema.annotate({ description: 'Enum PlaystateCommand.' }),
          seekPositionTicks: Schema.optionalKey(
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
          controllingUserId: Schema.optionalKey(Schema.String),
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
          sessionId: Schema.String,
          command: GeneralCommandTypeSchema.annotate({
            description: 'This exists simply to identify a set of known commands.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdUserUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sessionId: Schema.String, userId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSessionsSessionIdUserUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sessionId: Schema.String, userId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdViewing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.String,
          itemType: BaseItemKindSchema.annotate({ description: 'The base item kind.' }),
          itemId: Schema.String,
          itemName: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsCapabilities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          playableMediaTypes: Schema.optionalKey(Schema.Array(MediaTypeSchema)),
          supportedCommands: Schema.optionalKey(Schema.Array(GeneralCommandTypeSchema)),
          supportsMediaControl: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          supportsPersistentIdentifier: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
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
          id: Schema.optionalKey(Schema.String),
          body: ClientCapabilitiesDtoSchema.annotate({ description: 'Client capabilities dto.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsLogout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSessionsViewing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sessionId: Schema.optionalKey(Schema.String), itemId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
