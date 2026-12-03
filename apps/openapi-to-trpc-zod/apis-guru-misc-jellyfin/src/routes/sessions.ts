import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        controllableByUserId: z
          .uuid()
          .nullable()
          .meta({
            description: 'Filter by sessions that a given user is allowed to remote control.',
          })
          .exactOptional(),
        deviceId: z
          .string()
          .nullable()
          .meta({ description: 'Filter by device Id.' })
          .exactOptional(),
        activeWithinSeconds: z
          .int32()
          .nullable()
          .meta({
            description: 'Optional. Filter by sessions that were active in the last n seconds.',
          })
          .exactOptional(),
      }),
    )
    .output(z.array(SessionInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsCapabilities: t.procedure
    .input(
      z.object({
        id: z.string().nullable().meta({ description: 'The session id.' }).exactOptional(),
        playableMediaTypes: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'A list of playable media types, comma delimited. Audio, Video, Book, Photo.',
          })
          .exactOptional(),
        supportedCommands: z
          .array(GeneralCommandTypeSchema)
          .nullable()
          .meta({ description: 'A list of supported remote control commands, comma delimited.' })
          .exactOptional(),
        supportsMediaControl: z
          .boolean()
          .default(false)
          .meta({ description: 'Determines whether media can be played remotely..' })
          .exactOptional(),
        supportsSync: z
          .boolean()
          .default(false)
          .meta({ description: 'Determines whether sync is supported.' })
          .exactOptional(),
        supportsPersistentIdentifier: z
          .boolean()
          .default(true)
          .meta({ description: 'Determines whether the device supports a unique identifier.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsCapabilitiesFull: t.procedure
    .input(
      z.object({
        id: z.string().nullable().meta({ description: 'The session id.' }).exactOptional(),
        AppStoreUrl: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the app store url.' })
          .exactOptional(),
        DeviceProfile: DeviceProfileSchema.exactOptional(),
        IconUrl: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the icon url.' })
          .exactOptional(),
        MessageCallbackUrl: z
          .string()
          .nullable()
          .meta({ description: 'Gets or sets the message callback url.' })
          .exactOptional(),
        PlayableMediaTypes: z
          .array(z.string())
          .nullable()
          .meta({ description: 'Gets or sets the list of playable media types.' })
          .exactOptional(),
        SupportedCommands: z
          .array(GeneralCommandTypeSchema)
          .nullable()
          .meta({ description: 'Gets or sets the list of supported commands.' })
          .exactOptional(),
        SupportsContentUploading: z
          .boolean()
          .meta({
            description:
              'Gets or sets a value indicating whether session supports content uploading.',
          })
          .exactOptional(),
        SupportsMediaControl: z
          .boolean()
          .meta({
            description: 'Gets or sets a value indicating whether session supports media control.',
          })
          .exactOptional(),
        SupportsPersistentIdentifier: z
          .boolean()
          .meta({
            description:
              'Gets or sets a value indicating whether session supports a persistent identifier.',
          })
          .exactOptional(),
        SupportsSync: z
          .boolean()
          .meta({ description: 'Gets or sets a value indicating whether session supports sync.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsLogout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSessionsPlaying: t.procedure.input(PlaybackStartInfoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSessionsPlayingPing: t.procedure
    .input(
      z.object({
        playSessionId: z
          .string()
          .nullable()
          .meta({ description: 'Playback session id.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsPlayingProgress: t.procedure.input(PlaybackProgressInfoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSessionsPlayingStopped: t.procedure.input(PlaybackStopInfoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSessionsViewing: t.procedure
    .input(
      z.object({
        sessionId: z.string().nullable().meta({ description: 'The session id.' }).exactOptional(),
        itemId: z.string().meta({ description: 'The item id.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdCommand: t.procedure
    .input(
      z.object({
        sessionId: z.string().meta({ description: 'The session id.' }),
        Arguments: z.record(z.string(), z.string()).nullable().exactOptional(),
        ControllingUserId: z.uuid().exactOptional(),
        Name: GeneralCommandTypeSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdCommandCommand: t.procedure
    .input(
      z.object({
        sessionId: z.string().meta({ description: 'The session id.' }),
        command: GeneralCommandTypeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdMessage: t.procedure
    .input(
      z.object({
        sessionId: z.string().meta({ description: 'The session id.' }),
        text: z.string().meta({ description: 'The message test.' }),
        header: z.string().nullable().meta({ description: 'The message header.' }).exactOptional(),
        timeoutMs: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({
            description:
              'The message timeout. If omitted the user will have to confirm viewing the message.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdPlaying: t.procedure
    .input(
      z.object({
        sessionId: z.string().meta({ description: 'The session id.' }),
        playCommand: PlayCommandSchema,
        itemIds: z
          .array(z.uuid())
          .meta({ description: 'The ids of the items to play, comma delimited.' }),
        startPositionTicks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({ description: 'The starting position of the first item.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdPlayingCommand: t.procedure
    .input(
      z.object({
        sessionId: z.string().meta({ description: 'The session id.' }),
        command: PlaystateCommandSchema,
        seekPositionTicks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .meta({ description: 'The optional position ticks.' })
          .exactOptional(),
        controllingUserId: z
          .string()
          .nullable()
          .meta({ description: 'The optional controlling user id.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdSystemCommand: t.procedure
    .input(
      z.object({
        sessionId: z.string().meta({ description: 'The session id.' }),
        command: GeneralCommandTypeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdUserUserId: t.procedure
    .input(
      z.object({
        sessionId: z.string().meta({ description: 'The session id.' }),
        userId: z.uuid().meta({ description: 'The user id.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSessionsSessionIdUserUserId: t.procedure
    .input(
      z.object({
        sessionId: z.string().meta({ description: 'The session id.' }),
        userId: z.uuid().meta({ description: 'The user id.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdViewing: t.procedure
    .input(
      z.object({
        sessionId: z.string().meta({ description: 'The session Id.' }),
        itemType: z.string().meta({ description: 'The type of item to browse to.' }),
        itemId: z.string().meta({ description: 'The Id of the item.' }),
        itemName: z.string().meta({ description: 'The name of the item.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
