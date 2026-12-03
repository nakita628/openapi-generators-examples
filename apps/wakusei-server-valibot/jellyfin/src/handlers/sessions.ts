import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BaseItemKindSchema,
  GeneralCommandTypeSchema,
  MediaTypeSchema,
  PlayCommandSchema,
  PlaybackProgressInfoSchema,
  PlaybackStartInfoSchema,
  PlaybackStopInfoSchema,
  PlaystateCommandSchema,
  SessionInfoDtoSchema,
} from '../components'

export const postSessionsPlaying = os
  .route({
    method: 'POST',
    path: '/Sessions/Playing',
    tags: ['Session'],
    summary: 'Reports playback has started within a session.',
    successStatus: 204,
    successDescription: 'Playback start recorded.',
  })
  .input(v.pipe(PlaybackStartInfoSchema, v.description('Class PlaybackStartInfo.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSessionsPlayingPing = os
  .route({
    method: 'POST',
    path: '/Sessions/Playing/Ping',
    tags: ['Session'],
    summary: 'Pings a playback session.',
    successStatus: 204,
    successDescription: 'Playback session pinged.',
  })
  .input(v.object({ playSessionId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSessionsPlayingProgress = os
  .route({
    method: 'POST',
    path: '/Sessions/Playing/Progress',
    tags: ['Session'],
    summary: 'Reports playback progress within a session.',
    successStatus: 204,
    successDescription: 'Playback progress recorded.',
  })
  .input(v.pipe(PlaybackProgressInfoSchema, v.description('Class PlaybackProgressInfo.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSessionsPlayingStopped = os
  .route({
    method: 'POST',
    path: '/Sessions/Playing/Stopped',
    tags: ['Session'],
    summary: 'Reports playback has stopped within a session.',
    successStatus: 204,
    successDescription: 'Playback stop recorded.',
  })
  .input(v.pipe(PlaybackStopInfoSchema, v.description('Class PlaybackStopInfo.')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSessions = os
  .route({
    method: 'GET',
    path: '/Sessions',
    tags: ['Session'],
    summary: 'Gets a list of sessions.',
    successDescription: 'List of sessions returned.',
  })
  .input(
    v.object({
      controllableByUserId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      deviceId: v.optional(v.string()),
      activeWithinSeconds: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.array(SessionInfoDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSessionsSessionIdCommand = os
  .route({
    method: 'POST',
    path: '/Sessions/{sessionId}/Command',
    tags: ['Session'],
    summary: 'Issues a full general command to a client.',
    successStatus: 204,
    successDescription: 'Full general command sent to session.',
  })
  .input(v.object({ sessionId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSessionsSessionIdCommandCommand = os
  .route({
    method: 'POST',
    path: '/Sessions/{sessionId}/Command/{command}',
    tags: ['Session'],
    summary: 'Issues a general command to a client.',
    successStatus: 204,
    successDescription: 'General command sent to session.',
  })
  .input(
    v.object({
      sessionId: v.string(),
      command: v.pipe(
        GeneralCommandTypeSchema,
        v.description('This exists simply to identify a set of known commands.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSessionsSessionIdMessage = os
  .route({
    method: 'POST',
    path: '/Sessions/{sessionId}/Message',
    tags: ['Session'],
    summary: 'Issues a command to a client to display a message to the user.',
    successStatus: 204,
    successDescription: 'Message sent.',
  })
  .input(v.object({ sessionId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSessionsSessionIdPlaying = os
  .route({
    method: 'POST',
    path: '/Sessions/{sessionId}/Playing',
    tags: ['Session'],
    summary: 'Instructs a session to play an item.',
    successStatus: 204,
    successDescription: 'Instruction sent to session.',
  })
  .input(
    v.object({
      sessionId: v.string(),
      playCommand: v.pipe(PlayCommandSchema, v.description('Enum PlayCommand.')),
      itemIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      ),
      startPositionTicks: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      mediaSourceId: v.optional(v.string()),
      audioStreamIndex: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      subtitleStreamIndex: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      startIndex: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSessionsSessionIdPlayingCommand = os
  .route({
    method: 'POST',
    path: '/Sessions/{sessionId}/Playing/{command}',
    tags: ['Session'],
    summary: 'Issues a playstate command to a client.',
    successStatus: 204,
    successDescription: 'Playstate command sent to session.',
  })
  .input(
    v.object({
      sessionId: v.string(),
      command: v.pipe(PlaystateCommandSchema, v.description('Enum PlaystateCommand.')),
      seekPositionTicks: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      controllingUserId: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSessionsSessionIdSystemCommand = os
  .route({
    method: 'POST',
    path: '/Sessions/{sessionId}/System/{command}',
    tags: ['Session'],
    summary: 'Issues a system command to a client.',
    successStatus: 204,
    successDescription: 'System command sent to session.',
  })
  .input(
    v.object({
      sessionId: v.string(),
      command: v.pipe(
        GeneralCommandTypeSchema,
        v.description('This exists simply to identify a set of known commands.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSessionsSessionIdUserUserId = os
  .route({
    method: 'POST',
    path: '/Sessions/{sessionId}/User/{userId}',
    tags: ['Session'],
    summary: 'Adds an additional user to a session.',
    successStatus: 204,
    successDescription: 'User added to session.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSessionsSessionIdUserUserId = os
  .route({
    method: 'DELETE',
    path: '/Sessions/{sessionId}/User/{userId}',
    tags: ['Session'],
    summary: 'Removes an additional user from a session.',
    successStatus: 204,
    successDescription: 'User removed from session.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSessionsSessionIdViewing = os
  .route({
    method: 'POST',
    path: '/Sessions/{sessionId}/Viewing',
    tags: ['Session'],
    summary: 'Instructs a session to browse to an item or view.',
    successStatus: 204,
    successDescription: 'Instruction sent to session.',
  })
  .input(
    v.object({
      sessionId: v.string(),
      itemType: v.pipe(BaseItemKindSchema, v.description('The base item kind.')),
      itemId: v.string(),
      itemName: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSessionsCapabilities = os
  .route({
    method: 'POST',
    path: '/Sessions/Capabilities',
    tags: ['Session'],
    summary: 'Updates capabilities for a device.',
    successStatus: 204,
    successDescription: 'Capabilities posted.',
  })
  .input(
    v.object({
      id: v.optional(v.string()),
      playableMediaTypes: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(MediaTypeSchema),
        ),
      ),
      supportedCommands: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(GeneralCommandTypeSchema),
        ),
      ),
      supportsMediaControl: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      supportsPersistentIdentifier: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSessionsCapabilitiesFull = os
  .route({
    method: 'POST',
    path: '/Sessions/Capabilities/Full',
    tags: ['Session'],
    summary: 'Updates capabilities for a device.',
    successStatus: 204,
    successDescription: 'Capabilities updated.',
  })
  .input(v.object({ id: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSessionsLogout = os
  .route({
    method: 'POST',
    path: '/Sessions/Logout',
    tags: ['Session'],
    summary: 'Reports that a session has ended.',
    successStatus: 204,
    successDescription: 'Session end reported to server.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSessionsViewing = os
  .route({
    method: 'POST',
    path: '/Sessions/Viewing',
    tags: ['Session'],
    summary: 'Reports that a session is viewing an item.',
    successStatus: 204,
    successDescription: 'Session reported to server.',
  })
  .input(v.object({ sessionId: v.optional(v.string()), itemId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
