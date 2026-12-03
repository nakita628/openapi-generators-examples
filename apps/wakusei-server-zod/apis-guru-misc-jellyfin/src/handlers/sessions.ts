import { os } from '@orpc/server'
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
      controllableByUserId: z
        .uuid()
        .nullable()
        .meta({ description: 'Filter by sessions that a given user is allowed to remote control.' })
        .exactOptional(),
      deviceId: z.string().nullable().meta({ description: 'Filter by device Id.' }).exactOptional(),
      activeWithinSeconds: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({
              description: 'Optional. Filter by sessions that were active in the last n seconds.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(SessionInfoSchema))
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
      id: z.string().nullable().meta({ description: 'The session id.' }).exactOptional(),
      playableMediaTypes: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .nullable()
            .meta({
              description:
                'A list of playable media types, comma delimited. Audio, Video, Book, Photo.',
            }),
        )
        .exactOptional(),
      supportedCommands: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(GeneralCommandTypeSchema),
            )
            .nullable()
            .meta({ description: 'A list of supported remote control commands, comma delimited.' }),
        )
        .exactOptional(),
      supportsMediaControl: z
        .stringbool()
        .default(false)
        .meta({ description: 'Determines whether media can be played remotely..' })
        .exactOptional(),
      supportsSync: z
        .stringbool()
        .default(false)
        .meta({ description: 'Determines whether sync is supported.' })
        .exactOptional(),
      supportsPersistentIdentifier: z
        .stringbool()
        .default(true)
        .meta({ description: 'Determines whether the device supports a unique identifier.' })
        .exactOptional(),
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

export const postSessionsPlaying = os
  .route({
    method: 'POST',
    path: '/Sessions/Playing',
    tags: ['Playstate'],
    summary: 'Reports playback has started within a session.',
    successStatus: 204,
    successDescription: 'Playback start recorded.',
  })
  .input(PlaybackStartInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSessionsPlayingPing = os
  .route({
    method: 'POST',
    path: '/Sessions/Playing/Ping',
    tags: ['Playstate'],
    summary: 'Pings a playback session.',
    successStatus: 204,
    successDescription: 'Playback session pinged.',
  })
  .input(
    z.object({
      playSessionId: z
        .string()
        .nullable()
        .meta({ description: 'Playback session id.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSessionsPlayingProgress = os
  .route({
    method: 'POST',
    path: '/Sessions/Playing/Progress',
    tags: ['Playstate'],
    summary: 'Reports playback progress within a session.',
    successStatus: 204,
    successDescription: 'Playback progress recorded.',
  })
  .input(PlaybackProgressInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSessionsPlayingStopped = os
  .route({
    method: 'POST',
    path: '/Sessions/Playing/Stopped',
    tags: ['Playstate'],
    summary: 'Reports playback has stopped within a session.',
    successStatus: 204,
    successDescription: 'Playback stop recorded.',
  })
  .input(PlaybackStopInfoSchema)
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
  .input(
    z.object({
      sessionId: z.string().nullable().meta({ description: 'The session id.' }).exactOptional(),
      itemId: z.string().meta({ description: 'The item id.' }),
    }),
  )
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
  .input(
    z.object({
      sessionId: z.string().meta({ description: 'The session id.' }),
      Arguments: z.record(z.string(), z.string()).nullable().exactOptional(),
      ControllingUserId: z.uuid().exactOptional(),
      Name: GeneralCommandTypeSchema.exactOptional(),
    }),
  )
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
      sessionId: z.string().meta({ description: 'The session id.' }),
      command: GeneralCommandTypeSchema,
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
  .input(
    z.object({
      sessionId: z.string().meta({ description: 'The session id.' }),
      text: z.string().meta({ description: 'The message test.' }),
      header: z.string().nullable().meta({ description: 'The message header.' }).exactOptional(),
      timeoutMs: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.coerce
            .bigint()
            .pipe(z.int64())
            .nullable()
            .meta({
              description:
                'The message timeout. If omitted the user will have to confirm viewing the message.',
            }),
        )
        .exactOptional(),
    }),
  )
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
      sessionId: z.string().meta({ description: 'The session id.' }),
      playCommand: PlayCommandSchema,
      itemIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .meta({ description: 'The ids of the items to play, comma delimited.' }),
      startPositionTicks: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.coerce
            .bigint()
            .pipe(z.int64())
            .nullable()
            .meta({ description: 'The starting position of the first item.' }),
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
      sessionId: z.string().meta({ description: 'The session id.' }),
      command: PlaystateCommandSchema,
      seekPositionTicks: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.coerce
            .bigint()
            .pipe(z.int64())
            .nullable()
            .meta({ description: 'The optional position ticks.' }),
        )
        .exactOptional(),
      controllingUserId: z
        .string()
        .nullable()
        .meta({ description: 'The optional controlling user id.' })
        .exactOptional(),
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
      sessionId: z.string().meta({ description: 'The session id.' }),
      command: GeneralCommandTypeSchema,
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
    z.object({
      sessionId: z.string().meta({ description: 'The session id.' }),
      userId: z.uuid().meta({ description: 'The user id.' }),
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
    z.object({
      sessionId: z.string().meta({ description: 'The session id.' }),
      userId: z.uuid().meta({ description: 'The user id.' }),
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
    z.object({
      sessionId: z.string().meta({ description: 'The session Id.' }),
      itemType: z.string().meta({ description: 'The type of item to browse to.' }),
      itemId: z.string().meta({ description: 'The Id of the item.' }),
      itemName: z.string().meta({ description: 'The name of the item.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
