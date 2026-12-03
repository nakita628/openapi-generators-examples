import { os } from '@orpc/server'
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
      ),
      deviceId: v.optional(v.pipe(v.nullable(v.string()), v.description('Filter by device Id.'))),
      activeWithinSeconds: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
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
          ),
          v.description('Optional. Filter by sessions that were active in the last n seconds.'),
        ),
      ),
    }),
  )
  .output(v.array(SessionInfoSchema))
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
      id: v.optional(v.pipe(v.nullable(v.string()), v.description('The session id.'))),
      playableMediaTypes: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ),
          ),
          v.description(
            'A list of playable media types, comma delimited. Audio, Video, Book, Photo.',
          ),
        ),
      ),
      supportedCommands: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(GeneralCommandTypeSchema),
              ),
            ),
          ),
          v.description('A list of supported remote control commands, comma delimited.'),
        ),
      ),
      supportsMediaControl: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Determines whether media can be played remotely..'),
        ),
      ),
      supportsSync: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description('Determines whether sync is supported.'),
        ),
      ),
      supportsPersistentIdentifier: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.description('Determines whether the device supports a unique identifier.'),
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
  .input(
    v.object({
      id: v.optional(v.pipe(v.nullable(v.string()), v.description('The session id.'))),
      AppStoreUrl: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the app store url.')),
      ),
      DeviceProfile: v.optional(DeviceProfileSchema),
      IconUrl: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the icon url.')),
      ),
      MessageCallbackUrl: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Gets or sets the message callback url.')),
      ),
      PlayableMediaTypes: v.optional(
        v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Gets or sets the list of playable media types.'),
        ),
      ),
      SupportedCommands: v.optional(
        v.pipe(
          v.nullable(v.array(GeneralCommandTypeSchema)),
          v.description('Gets or sets the list of supported commands.'),
        ),
      ),
      SupportsContentUploading: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether session supports content uploading.',
          ),
        ),
      ),
      SupportsMediaControl: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether session supports media control.'),
        ),
      ),
      SupportsPersistentIdentifier: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Gets or sets a value indicating whether session supports a persistent identifier.',
          ),
        ),
      ),
      SupportsSync: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Gets or sets a value indicating whether session supports sync.'),
        ),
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
  .input(
    v.object({
      playSessionId: v.optional(
        v.pipe(v.nullable(v.string()), v.description('Playback session id.')),
      ),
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
    v.object({
      sessionId: v.optional(v.pipe(v.nullable(v.string()), v.description('The session id.'))),
      itemId: v.pipe(v.string(), v.description('The item id.')),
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
      sessionId: v.pipe(v.string(), v.description('The session id.')),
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
    v.object({
      sessionId: v.pipe(v.string(), v.description('The session id.')),
      text: v.pipe(v.string(), v.description('The message test.')),
      header: v.optional(v.pipe(v.nullable(v.string()), v.description('The message header.'))),
      timeoutMs: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
          ),
          v.description(
            'The message timeout. If omitted the user will have to confirm viewing the message.',
          ),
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
    v.object({
      sessionId: v.pipe(v.string(), v.description('The session id.')),
      playCommand: PlayCommandSchema,
      itemIds: v.pipe(
        v.pipe(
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
        v.description('The ids of the items to play, comma delimited.'),
      ),
      startPositionTicks: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
          ),
          v.description('The starting position of the first item.'),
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
      sessionId: v.pipe(v.string(), v.description('The session id.')),
      command: PlaystateCommandSchema,
      seekPositionTicks: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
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
      sessionId: v.pipe(v.string(), v.description('The session id.')),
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
      sessionId: v.pipe(v.string(), v.description('The session Id.')),
      itemType: v.pipe(v.string(), v.description('The type of item to browse to.')),
      itemId: v.pipe(v.string(), v.description('The Id of the item.')),
      itemName: v.pipe(v.string(), v.description('The name of the item.')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
