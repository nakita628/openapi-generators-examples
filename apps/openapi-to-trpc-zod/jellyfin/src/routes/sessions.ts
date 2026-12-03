import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(PlaybackStartInfoSchema.meta({ description: 'Class PlaybackStartInfo.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsPlayingPing: t.procedure
    .input(z.object({ playSessionId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsPlayingProgress: t.procedure
    .input(PlaybackProgressInfoSchema.meta({ description: 'Class PlaybackProgressInfo.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsPlayingStopped: t.procedure
    .input(PlaybackStopInfoSchema.meta({ description: 'Class PlaybackStopInfo.' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSessions: t.procedure
    .input(
      z.object({
        controllableByUserId: z.uuid().exactOptional(),
        deviceId: z.string().exactOptional(),
        activeWithinSeconds: z.int32().exactOptional(),
      }),
    )
    .output(z.array(SessionInfoDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdCommand: t.procedure
    .input(z.object({ sessionId: z.string(), body: GeneralCommandSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdCommandCommand: t.procedure
    .input(
      z.object({
        sessionId: z.string(),
        command: GeneralCommandTypeSchema.meta({
          description: 'This exists simply to identify a set of known commands.',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdMessage: t.procedure
    .input(
      z.object({
        sessionId: z.string(),
        body: MessageCommandSchema.meta({
          description: 'A command to display a message on a client.',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdPlaying: t.procedure
    .input(
      z.object({
        sessionId: z.string(),
        playCommand: PlayCommandSchema.meta({ description: 'Enum PlayCommand.' }),
        itemIds: z.array(z.uuid()),
        startPositionTicks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        mediaSourceId: z.string().exactOptional(),
        audioStreamIndex: z.int32().exactOptional(),
        subtitleStreamIndex: z.int32().exactOptional(),
        startIndex: z.int32().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdPlayingCommand: t.procedure
    .input(
      z.object({
        sessionId: z.string(),
        command: PlaystateCommandSchema.meta({ description: 'Enum PlaystateCommand.' }),
        seekPositionTicks: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        controllingUserId: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdSystemCommand: t.procedure
    .input(
      z.object({
        sessionId: z.string(),
        command: GeneralCommandTypeSchema.meta({
          description: 'This exists simply to identify a set of known commands.',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdUserUserId: t.procedure
    .input(z.object({ sessionId: z.string(), userId: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSessionsSessionIdUserUserId: t.procedure
    .input(z.object({ sessionId: z.string(), userId: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdViewing: t.procedure
    .input(
      z.object({
        sessionId: z.string(),
        itemType: BaseItemKindSchema.meta({ description: 'The base item kind.' }),
        itemId: z.string(),
        itemName: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsCapabilities: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        playableMediaTypes: z.array(MediaTypeSchema).exactOptional(),
        supportedCommands: z.array(GeneralCommandTypeSchema).exactOptional(),
        supportsMediaControl: z.boolean().default(false).exactOptional(),
        supportsPersistentIdentifier: z.boolean().default(true).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsCapabilitiesFull: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        body: ClientCapabilitiesDtoSchema.meta({ description: 'Client capabilities dto.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsLogout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSessionsViewing: t.procedure
    .input(z.object({ sessionId: z.string().exactOptional(), itemId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
