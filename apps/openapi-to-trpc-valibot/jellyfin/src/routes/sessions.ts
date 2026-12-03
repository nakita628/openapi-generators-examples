import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.pipe(PlaybackStartInfoSchema, v.description('Class PlaybackStartInfo.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsPlayingPing: t.procedure
    .input(v.object({ playSessionId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsPlayingProgress: t.procedure
    .input(v.pipe(PlaybackProgressInfoSchema, v.description('Class PlaybackProgressInfo.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsPlayingStopped: t.procedure
    .input(v.pipe(PlaybackStopInfoSchema, v.description('Class PlaybackStopInfo.')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSessions: t.procedure
    .input(
      v.partial(
        v.object({
          controllableByUserId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          deviceId: v.string(),
          activeWithinSeconds: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.array(SessionInfoDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdCommand: t.procedure
    .input(v.object({ sessionId: v.string(), body: GeneralCommandSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdCommandCommand: t.procedure
    .input(
      v.object({
        sessionId: v.string(),
        command: v.pipe(
          GeneralCommandTypeSchema,
          v.description('This exists simply to identify a set of known commands.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdMessage: t.procedure
    .input(
      v.object({
        sessionId: v.string(),
        body: v.pipe(
          MessageCommandSchema,
          v.description('A command to display a message on a client.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdPlaying: t.procedure
    .input(
      v.object({
        sessionId: v.string(),
        playCommand: v.pipe(PlayCommandSchema, v.description('Enum PlayCommand.')),
        itemIds: v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        startPositionTicks: v.optional(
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
        mediaSourceId: v.optional(v.string()),
        audioStreamIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        subtitleStreamIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        startIndex: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdPlayingCommand: t.procedure
    .input(
      v.object({
        sessionId: v.string(),
        command: v.pipe(PlaystateCommandSchema, v.description('Enum PlaystateCommand.')),
        seekPositionTicks: v.optional(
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
        controllingUserId: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdSystemCommand: t.procedure
    .input(
      v.object({
        sessionId: v.string(),
        command: v.pipe(
          GeneralCommandTypeSchema,
          v.description('This exists simply to identify a set of known commands.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdUserUserId: t.procedure
    .input(
      v.object({
        sessionId: v.string(),
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSessionsSessionIdUserUserId: t.procedure
    .input(
      v.object({
        sessionId: v.string(),
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdViewing: t.procedure
    .input(
      v.object({
        sessionId: v.string(),
        itemType: v.pipe(BaseItemKindSchema, v.description('The base item kind.')),
        itemId: v.string(),
        itemName: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsCapabilities: t.procedure
    .input(
      v.object({
        id: v.optional(v.string()),
        playableMediaTypes: v.optional(v.array(MediaTypeSchema)),
        supportedCommands: v.optional(v.array(GeneralCommandTypeSchema)),
        supportsMediaControl: v.optional(v.boolean(), false),
        supportsPersistentIdentifier: v.optional(v.boolean(), true),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsCapabilitiesFull: t.procedure
    .input(
      v.object({
        id: v.optional(v.string()),
        body: v.pipe(ClientCapabilitiesDtoSchema, v.description('Client capabilities dto.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsLogout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSessionsViewing: t.procedure
    .input(v.object({ sessionId: v.optional(v.string()), itemId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
