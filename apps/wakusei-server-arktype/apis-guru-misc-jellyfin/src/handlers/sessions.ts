import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'controllableByUserId?': type('string.uuid | null').describe(
        'Filter by sessions that a given user is allowed to remote control.',
      ),
      'deviceId?': type('string | null').describe('Filter by device Id.'),
      'activeWithinSeconds?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('Optional. Filter by sessions that were active in the last n seconds.'),
      ),
    }),
  )
  .output(type(SessionInfoSchema).array())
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
    type({
      'id?': type('string | null').describe('The session id.'),
      'playableMediaTypes?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        )
          .or('null')
          .describe('A list of playable media types, comma delimited. Audio, Video, Book, Photo.'),
      ),
      'supportedCommands?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(GeneralCommandTypeSchema).array(),
          ),
        )
          .or('null')
          .describe('A list of supported remote control commands, comma delimited.'),
      ),
      'supportsMediaControl?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Determines whether media can be played remotely..'),
      'supportsSync?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Determines whether sync is supported.'),
      'supportsPersistentIdentifier?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      )
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Determines whether the device supports a unique identifier.'),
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
    type({
      'id?': type('string | null').describe('The session id.'),
      'AppStoreUrl?': type('string | null').describe('Gets or sets the app store url.'),
      'DeviceProfile?': DeviceProfileSchema,
      'IconUrl?': type('string | null').describe('Gets or sets the icon url.'),
      'MessageCallbackUrl?': type('string | null').describe(
        'Gets or sets the message callback url.',
      ),
      'PlayableMediaTypes?': type('string[] | null').describe(
        'Gets or sets the list of playable media types.',
      ),
      'SupportedCommands?': type(type(GeneralCommandTypeSchema).array())
        .or('null')
        .describe('Gets or sets the list of supported commands.'),
      'SupportsContentUploading?': type('boolean').describe(
        'Gets or sets a value indicating whether session supports content uploading.',
      ),
      'SupportsMediaControl?': type('boolean').describe(
        'Gets or sets a value indicating whether session supports media control.',
      ),
      'SupportsPersistentIdentifier?': type('boolean').describe(
        'Gets or sets a value indicating whether session supports a persistent identifier.',
      ),
      'SupportsSync?': type('boolean').describe(
        'Gets or sets a value indicating whether session supports sync.',
      ),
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
  .input(type({ 'playSessionId?': type('string | null').describe('Playback session id.') }))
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
    type({
      'sessionId?': type('string | null').describe('The session id.'),
      itemId: type('string').describe('The item id.'),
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
    type({
      sessionId: type('string').describe('The session id.'),
      'Arguments?': type(type({ '[string]': 'string' })).or('null'),
      'ControllingUserId?': type('string.uuid'),
      'Name?': GeneralCommandTypeSchema,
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
    type({
      sessionId: type('string').describe('The session id.'),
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
    type({
      sessionId: type('string').describe('The session id.'),
      text: type('string').describe('The message test.'),
      'header?': type('string | null').describe('The message header.'),
      'timeoutMs?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe(
            'The message timeout. If omitted the user will have to confirm viewing the message.',
          ),
      ),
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
    type({
      sessionId: type('string').describe('The session id.'),
      playCommand: PlayCommandSchema,
      itemIds: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]')
        .describe('The ids of the items to play, comma delimited.'),
      'startPositionTicks?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('The starting position of the first item.'),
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
    type({
      sessionId: type('string').describe('The session id.'),
      command: PlaystateCommandSchema,
      'seekPositionTicks?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('The optional position ticks.'),
      ),
      'controllingUserId?': type('string | null').describe('The optional controlling user id.'),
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
    type({
      sessionId: type('string').describe('The session id.'),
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
    type({
      sessionId: type('string').describe('The session id.'),
      userId: type('string.uuid').describe('The user id.'),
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
    type({
      sessionId: type('string').describe('The session id.'),
      userId: type('string.uuid').describe('The user id.'),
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
    type({
      sessionId: type('string').describe('The session Id.'),
      itemType: type('string').describe('The type of item to browse to.'),
      itemId: type('string').describe('The Id of the item.'),
      itemName: type('string').describe('The name of the item.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
