import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(PlaybackStartInfoSchema.meta({ description: 'Class PlaybackStartInfo.' }))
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
  .input(z.object({ playSessionId: z.string() }))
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
  .input(PlaybackProgressInfoSchema.meta({ description: 'Class PlaybackProgressInfo.' }))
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
  .input(PlaybackStopInfoSchema.meta({ description: 'Class PlaybackStopInfo.' }))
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
    z.object({
      controllableByUserId: z.uuid().exactOptional(),
      deviceId: z.string().exactOptional(),
      activeWithinSeconds: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(SessionInfoDtoSchema))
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
  .input(z.object({ sessionId: z.string() }))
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
    z.object({
      sessionId: z.string(),
      command: GeneralCommandTypeSchema.meta({
        description: 'This exists simply to identify a set of known commands.',
      }),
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
  .input(z.object({ sessionId: z.string() }))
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
    z.object({
      sessionId: z.string(),
      playCommand: PlayCommandSchema.meta({ description: 'Enum PlayCommand.' }),
      itemIds: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()),
      ),
      startPositionTicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      mediaSourceId: z.string().exactOptional(),
      audioStreamIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      subtitleStreamIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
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
    z.object({
      sessionId: z.string(),
      command: PlaystateCommandSchema.meta({ description: 'Enum PlaystateCommand.' }),
      seekPositionTicks: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      controllingUserId: z.string().exactOptional(),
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
    z.object({
      sessionId: z.string(),
      command: GeneralCommandTypeSchema.meta({
        description: 'This exists simply to identify a set of known commands.',
      }),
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
  .input(z.object({ sessionId: z.string(), userId: z.uuid() }))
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
  .input(z.object({ sessionId: z.string(), userId: z.uuid() }))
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
    z.object({
      sessionId: z.string(),
      itemType: BaseItemKindSchema.meta({ description: 'The base item kind.' }),
      itemId: z.string(),
      itemName: z.string(),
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
    z.object({
      id: z.string().exactOptional(),
      playableMediaTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(MediaTypeSchema),
        )
        .exactOptional(),
      supportedCommands: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(GeneralCommandTypeSchema),
        )
        .exactOptional(),
      supportsMediaControl: z.stringbool().default(false).exactOptional(),
      supportsPersistentIdentifier: z.stringbool().default(true).exactOptional(),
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
  .input(z.object({ id: z.string().exactOptional() }))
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
  .input(z.object({ sessionId: z.string().exactOptional(), itemId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
