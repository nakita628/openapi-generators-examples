import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          controllableByUserId: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('Filter by sessions that a given user is allowed to remote control.'),
          ),
          deviceId: v.pipe(v.nullable(v.string()), v.description('Filter by device Id.')),
          activeWithinSeconds: v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('Optional. Filter by sessions that were active in the last n seconds.'),
          ),
        }),
      ),
    )
    .output(v.array(SessionInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsCapabilities: t.procedure
    .input(
      v.object({
        id: v.optional(v.pipe(v.nullable(v.string()), v.description('The session id.'))),
        playableMediaTypes: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'A list of playable media types, comma delimited. Audio, Video, Book, Photo.',
            ),
          ),
        ),
        supportedCommands: v.optional(
          v.pipe(
            v.nullable(v.array(GeneralCommandTypeSchema)),
            v.description('A list of supported remote control commands, comma delimited.'),
          ),
        ),
        supportsMediaControl: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Determines whether media can be played remotely..'),
        ),
        supportsSync: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Determines whether sync is supported.'),
        ),
        supportsPersistentIdentifier: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Determines whether the device supports a unique identifier.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsCapabilitiesFull: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.pipe(v.nullable(v.string()), v.description('The session id.')),
          AppStoreUrl: v.pipe(
            v.nullable(v.string()),
            v.description('Gets or sets the app store url.'),
          ),
          DeviceProfile: DeviceProfileSchema,
          IconUrl: v.pipe(v.nullable(v.string()), v.description('Gets or sets the icon url.')),
          MessageCallbackUrl: v.pipe(
            v.nullable(v.string()),
            v.description('Gets or sets the message callback url.'),
          ),
          PlayableMediaTypes: v.pipe(
            v.nullable(v.array(v.string())),
            v.description('Gets or sets the list of playable media types.'),
          ),
          SupportedCommands: v.pipe(
            v.nullable(v.array(GeneralCommandTypeSchema)),
            v.description('Gets or sets the list of supported commands.'),
          ),
          SupportsContentUploading: v.pipe(
            v.boolean(),
            v.description(
              'Gets or sets a value indicating whether session supports content uploading.',
            ),
          ),
          SupportsMediaControl: v.pipe(
            v.boolean(),
            v.description(
              'Gets or sets a value indicating whether session supports media control.',
            ),
          ),
          SupportsPersistentIdentifier: v.pipe(
            v.boolean(),
            v.description(
              'Gets or sets a value indicating whether session supports a persistent identifier.',
            ),
          ),
          SupportsSync: v.pipe(
            v.boolean(),
            v.description('Gets or sets a value indicating whether session supports sync.'),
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
  postSessionsPlaying: t.procedure.input(PlaybackStartInfoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSessionsPlayingPing: t.procedure
    .input(
      v.partial(
        v.object({
          playSessionId: v.pipe(v.nullable(v.string()), v.description('Playback session id.')),
        }),
      ),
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
      v.object({
        sessionId: v.optional(v.pipe(v.nullable(v.string()), v.description('The session id.'))),
        itemId: v.pipe(v.string(), v.description('The item id.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdCommand: t.procedure
    .input(
      v.object({
        sessionId: v.pipe(v.string(), v.description('The session id.')),
        Arguments: v.optional(v.nullable(v.record(v.string(), v.string()))),
        ControllingUserId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        Name: v.optional(GeneralCommandTypeSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdCommandCommand: t.procedure
    .input(
      v.object({
        sessionId: v.pipe(v.string(), v.description('The session id.')),
        command: GeneralCommandTypeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdMessage: t.procedure
    .input(
      v.object({
        sessionId: v.pipe(v.string(), v.description('The session id.')),
        text: v.pipe(v.string(), v.description('The message test.')),
        header: v.optional(v.pipe(v.nullable(v.string()), v.description('The message header.'))),
        timeoutMs: v.optional(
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
              ),
            ),
            v.description(
              'The message timeout. If omitted the user will have to confirm viewing the message.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdPlaying: t.procedure
    .input(
      v.object({
        sessionId: v.pipe(v.string(), v.description('The session id.')),
        playCommand: PlayCommandSchema,
        itemIds: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('The ids of the items to play, comma delimited.'),
        ),
        startPositionTicks: v.optional(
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
              ),
            ),
            v.description('The starting position of the first item.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdPlayingCommand: t.procedure
    .input(
      v.object({
        sessionId: v.pipe(v.string(), v.description('The session id.')),
        command: PlaystateCommandSchema,
        seekPositionTicks: v.optional(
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
              ),
            ),
            v.description('The optional position ticks.'),
          ),
        ),
        controllingUserId: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The optional controlling user id.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdSystemCommand: t.procedure
    .input(
      v.object({
        sessionId: v.pipe(v.string(), v.description('The session id.')),
        command: GeneralCommandTypeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdUserUserId: t.procedure
    .input(
      v.object({
        sessionId: v.pipe(v.string(), v.description('The session id.')),
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The user id.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSessionsSessionIdUserUserId: t.procedure
    .input(
      v.object({
        sessionId: v.pipe(v.string(), v.description('The session id.')),
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The user id.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdViewing: t.procedure
    .input(
      v.object({
        sessionId: v.pipe(v.string(), v.description('The session Id.')),
        itemType: v.pipe(v.string(), v.description('The type of item to browse to.')),
        itemId: v.pipe(v.string(), v.description('The Id of the item.')),
        itemName: v.pipe(v.string(), v.description('The name of the item.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
