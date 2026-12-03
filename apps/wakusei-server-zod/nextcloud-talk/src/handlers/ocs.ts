import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BanSchema,
  BotFeaturesSchema,
  BotSchema,
  BotWithDetailsSchema,
  CallPeerSchema,
  CapabilitiesSchema,
  ChatMentionSuggestionSchema,
  ChatMessageSchema,
  ChatMessageWithParentSchema,
  ChatReminderSchema,
  ChatReminderUpcomingSchema,
  ConversationPresetSchema,
  ConversationTagSchema,
  DashboardEventSchema,
  FederationInviteSchema,
  InvitationListSchema,
  LiveTranscriptionLanguageSchema,
  MatrixAccountSchema,
  MatrixDirectoryRoomSchema,
  MatrixDirectoryUserSchema,
  MatrixHomeserverSchema,
  MatrixLinkHomeserverSchema,
  MatrixVerificationSchema,
  MatterbridgeConfigFieldsSchema,
  MatterbridgeProcessStateSchema,
  MatterbridgeWithProcessStateSchema,
  OCSMetaSchema,
  ParticipantSchema,
  PollDraftSchema,
  PollSchema,
  ReactionSchema,
  RoomSchema,
  ScheduledMessageSchema,
  SignalingSessionSchema,
  SignalingSettingsSchema,
  ThreadInfoSchema,
} from '../components'

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatar = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/avatar',
    tags: ['avatar'],
    summary: 'Get the avatar of a room',
    successDescription: 'Room avatar returned',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      darkTheme: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatar = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/avatar',
    tags: ['avatar'],
    summary: 'Upload an avatar for a room',
    successDescription: 'Avatar uploaded successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatar = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/avatar',
    tags: ['avatar'],
    summary: 'Delete the avatar of a room',
    successDescription: 'Avatar removed successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarEmoji = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/avatar/emoji',
    tags: ['avatar'],
    summary: 'Set an emoji as avatar',
    successDescription: 'Avatar set successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      emoji: z.string().meta({ description: 'Emoji' }),
      color: z.string().nullable().meta({ description: 'Color of the emoji' }).exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarDark = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/avatar/dark',
    tags: ['avatar'],
    summary: 'Get the dark mode avatar of a room',
    successDescription: 'Room avatar returned',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenMatrixAvatarSize = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/matrix-avatar/{size}',
    tags: ['avatar'],
    summary:
      'Get the avatar of a Matrix user in a Matrix conversation, loaded with the Matrix account of the current user',
    successDescription: 'User avatar returned, or a placeholder when it is not available',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      size: z.coerce.bigint().pipe(z.union([z.literal(64n), z.literal(512n)])),
      mxid: z.string(),
      darkTheme: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionBanToken = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/ban/{token}',
    tags: ['ban'],
    summary: 'List the bans of a conversation',
    description: 'Required capability: `ban-v1`',
    successDescription: 'List all bans',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(BanSchema) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionBanToken = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/ban/{token}',
    tags: ['ban'],
    summary: 'Ban an actor or IP address',
    description: 'Required capability: `ban-v1`',
    successDescription: 'Ban successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      actorType: z
        .enum(['users', 'guests', 'emails', 'ip'])
        .meta({
          description: 'Type of actor to ban, or `ip` when banning a clients remote address',
        }),
      actorId: z
        .string()
        .meta({ description: 'Actor ID or the IP address or range in case of type `ip`' }),
      internalNote: z
        .string()
        .default('')
        .meta({ description: 'Optional internal note (max. 4000 characters)' })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: BanSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionBanTokenBanId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/ban/{token}/{banId}',
    tags: ['ban'],
    summary: 'Unban an actor or IP address',
    description: 'Required capability: `ban-v1`',
    successDescription: 'Unban successfully or not found',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      banId: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionBotToken = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/bot/{token}',
    tags: ['bot'],
    summary: 'List bots',
    successDescription: 'Bot list returned',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(BotSchema) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionBotTokenBotId = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/bot/{token}/{botId}',
    tags: ['bot'],
    summary: 'Enables a bot',
    successDescription: 'Bot already enabled',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      botId: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: BotSchema.nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionBotTokenBotId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/bot/{token}/{botId}',
    tags: ['bot'],
    summary: 'Disables a bot',
    successDescription: 'Bot disabled successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      botId: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: BotSchema.nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsToken = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/breakout-rooms/{token}',
    tags: ['breakout_room'],
    summary: 'Configure the breakout rooms',
    successDescription: 'Breakout rooms configured successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      mode: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.union([z.literal(0n), z.literal(1n), z.literal(2n), z.literal(3n)]))
        .meta({ description: 'Mode of the breakout rooms' }),
      amount: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n).max(20n))
        .meta({
          description:
            'Number of breakout rooms - Constants {@see BreakoutRoom::MINIMUM_ROOM_AMOUNT} and {@see BreakoutRoom::MAXIMUM_ROOM_AMOUNT}',
        }),
      attendeeMap: z
        .string()
        .default('[]')
        .meta({ description: 'Mapping of the attendees to breakout rooms' })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(RoomSchema) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsToken = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/breakout-rooms/{token}',
    tags: ['breakout_room'],
    summary: 'Remove the breakout rooms',
    successDescription: 'Breakout rooms removed successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenBroadcast = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/breakout-rooms/{token}/broadcast',
    tags: ['breakout_room'],
    summary: 'Broadcast a chat message to all breakout rooms',
    successStatus: 201,
    successDescription: 'Chat message broadcasted successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      message: z.string().meta({ description: 'Message to broadcast' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(RoomSchema) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenAttendees = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/breakout-rooms/{token}/attendees',
    tags: ['breakout_room'],
    summary: 'Apply an attendee map to the breakout rooms',
    successDescription: 'Attendee map applied successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      attendeeMap: z
        .string()
        .meta({
          description: 'JSON encoded mapping of the attendees to breakout rooms `array<int, int>`',
        }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(RoomSchema) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRequestAssistance = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/breakout-rooms/{token}/request-assistance',
    tags: ['breakout_room'],
    summary: 'Request assistance',
    successDescription: 'Assistance requested successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRequestAssistance = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/breakout-rooms/{token}/request-assistance',
    tags: ['breakout_room'],
    summary: 'Reset the request for assistance',
    successDescription: 'Request for assistance reset successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRooms = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/breakout-rooms/{token}/rooms',
    tags: ['breakout_room'],
    summary: 'Start the breakout rooms',
    successDescription: 'Breakout rooms started successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(RoomSchema) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRooms = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/breakout-rooms/{token}/rooms',
    tags: ['breakout_room'],
    summary: 'Stop the breakout rooms',
    successDescription: 'Breakout rooms stopped successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(RoomSchema) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenSwitch = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/breakout-rooms/{token}/switch',
    tags: ['breakout_room'],
    summary: 'Switch to another breakout room',
    successDescription: 'Switched to breakout room successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      target: z.string().meta({ description: 'Target breakout room' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionDashboardEvents = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/dashboard/events',
    tags: ['calendar_integration'],
    summary:
      'Get up to 10 rooms that have events in the next 7 days sorted by their start timestamp ascending',
    description: 'Required capability: `dashboard-event-rooms`',
    successDescription: 'A list of dashboard entries or an empty array',
  })
  .input(z.object({ apiVersion: z.literal('v4').default('v4') }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(DashboardEventSchema) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenMutualEvents = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/mutual-events',
    tags: ['calendar_integration'],
    summary: 'Get up to 3 events in the next 7 days sorted by their start timestamp ascending',
    description: 'Required capability: `mutual-calendar-events`',
    successDescription: 'A list of dashboard entries or an empty array',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(DashboardEventSchema) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionCallToken = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/call/{token}',
    tags: ['call'],
    summary: 'Get the peers for a call',
    successDescription: 'List of peers in the call returned',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(CallPeerSchema) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionCallToken = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/call/{token}',
    tags: ['call'],
    summary: 'Join a call',
    successDescription: 'Call joined successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      flags: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n).max(15n))
        .nullable()
        .default(null)
        .meta({ description: 'In-Call flags' })
        .exactOptional(),
      silent: z
        .boolean()
        .default(false)
        .meta({ description: 'Join the call silently' })
        .exactOptional(),
      recordingConsent: z
        .boolean()
        .default(false)
        .meta({
          description:
            'When the user ticked a checkbox and agreed with being recorded (Only needed when the `config => call => recording-consent` capability is set to {@see RecordingService::CONSENT_REQUIRED_YES} or the capability is {@see RecordingService::CONSENT_REQUIRED_OPTIONAL} and the conversation `recordingConsent` value is {@see RecordingService::CONSENT_REQUIRED_YES} )',
        })
        .exactOptional(),
      silentFor: z
        .array(z.string())
        .default([])
        .meta({ description: 'Send no call notification for previous participants' })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsSpreedApiApiVersionCallToken = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/call/{token}',
    tags: ['call'],
    summary: 'Update the in-call flags',
    successDescription: 'In-call flags updated successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      flags: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n).max(15n))
        .meta({ description: 'New flags' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionCallToken = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/call/{token}',
    tags: ['call'],
    summary: 'Leave a call',
    successDescription: 'Call left successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      all: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionCallTokenDownload = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/call/{token}/download',
    tags: ['call'],
    summary: 'Download the list of current call participants',
    description: 'Required capability: `download-call-participants`',
    successDescription: 'List of participants in the call downloaded in the requested format',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      format: z.literal('csv').default('csv').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionCallTokenFederation = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/call/{token}/federation',
    tags: ['call'],
    summary: 'Join call on the host server using the session id of the federated user',
    successDescription: 'Call joined successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      sessionId: z.string().meta({ description: 'Federated session id to join with' }),
      flags: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n).max(15n))
        .nullable()
        .default(null)
        .meta({ description: 'In-Call flags' })
        .exactOptional(),
      silent: z
        .boolean()
        .default(false)
        .meta({ description: 'Join the call silently' })
        .exactOptional(),
      recordingConsent: z
        .boolean()
        .default(false)
        .meta({ description: 'Agreement to be recorded' })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsSpreedApiApiVersionCallTokenFederation = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/call/{token}/federation',
    tags: ['call'],
    summary:
      'Update the in-call flags on the host server using the session id of the federated user',
    successDescription: 'In-call flags updated successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      sessionId: z.string().meta({ description: 'Federated session id to update the flags with' }),
      flags: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n).max(15n))
        .meta({ description: 'New flags' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionCallTokenFederation = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/call/{token}/federation',
    tags: ['call'],
    summary: 'Leave a call on the host server using the session id of the federated user',
    successDescription: 'Call left successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      sessionId: z.string(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionCallTokenRingAttendeeId = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/call/{token}/ring/{attendeeId}',
    tags: ['call'],
    summary: 'Ring an attendee',
    successDescription: 'Attendee rang successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      attendeeId: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionCallTokenDialoutAttendeeId = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/call/{token}/dialout/{attendeeId}',
    tags: ['call'],
    summary: 'Call a SIP dial-out attendee',
    successStatus: 201,
    successDescription: 'Dial-out initiated successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      attendeeId: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionCallTokenNotificationState = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/call/{token}/notification-state',
    tags: ['call'],
    summary: 'Check the expected state of a call notification',
    description: 'Required capability: `call-notification-state-api`',
    successDescription: 'Notification should be kept alive',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionChatToken = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}',
    tags: ['chat'],
    summary: 'Receives chat messages from the given room',
    description:
      '- Receiving the history ($lookIntoFuture=0): The next $limit messages after $lastKnownMessageId will be returned. The new $lastKnownMessageId for the follow up query is available as `X-Chat-Last-Given` header.\n- Looking into the future ($lookIntoFuture=1): If there are currently no messages the response will not be sent immediately. Instead, HTTP connection will be kept open waiting for new messages to arrive and, when they do, then the response will be sent. The connection will not be kept open indefinitely, though; the number of seconds to wait for new messages to arrive can be set using the timeout parameter; the default timeout is 30 seconds, maximum timeout is 60 seconds. If the timeout ends a successful but empty response will be sent. If messages have been returned (status=200) the new $lastKnownMessageId for the follow up query is available as `X-Chat-Last-Given` header.\nThe limit specifies the maximum number of messages that will be returned, although the actual number of returned messages could be lower if some messages are not visible to the participant. Note that if none of the messages are visible to the participant the returned number of messages will be 0, yet the status will still be 200. Also note that `X-Chat-Last-Given` may reference a message not visible and thus not returned, but it should be used nevertheless as the $lastKnownMessageId for the follow-up query.',
    successDescription: 'Messages returned',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      lookIntoFuture: z.coerce.bigint().pipe(z.union([z.literal(0n), z.literal(1n)])),
      limit: z.coerce.bigint().pipe(z.int64().min(1n).max(200n)).default(100n).exactOptional(),
      lastKnownMessageId: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
      lastCommonReadId: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
      timeout: z.coerce.bigint().pipe(z.int64().min(0n).max(30n)).default(30n).exactOptional(),
      setReadMarker: z.coerce
        .bigint()
        .pipe(z.union([z.literal(0n), z.literal(1n)]))
        .default(1n)
        .exactOptional(),
      includeLastKnown: z.coerce
        .bigint()
        .pipe(z.union([z.literal(0n), z.literal(1n)]))
        .default(0n)
        .exactOptional(),
      noStatusUpdate: z.coerce
        .bigint()
        .pipe(z.union([z.literal(0n), z.literal(1n)]))
        .default(0n)
        .exactOptional(),
      markNotificationsAsRead: z.coerce
        .bigint()
        .pipe(z.union([z.literal(0n), z.literal(1n)]))
        .default(1n)
        .exactOptional(),
      threadId: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
    }),
  )
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.array(ChatMessageWithParentSchema) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionChatToken = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}',
    tags: ['chat'],
    summary: 'Sends a new chat message to the given room',
    description:
      'The author and timestamp are automatically set to the current user/guest and time.',
    successStatus: 201,
    successDescription: 'Message sent successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      message: z.string().meta({ description: 'the message to send' }),
      actorDisplayName: z.string().default('').meta({ description: 'for guests' }).exactOptional(),
      referenceId: z
        .string()
        .default('')
        .meta({ description: 'for the message to be able to later identify it again' })
        .exactOptional(),
      replyTo: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n))
        .default(0n)
        .meta({ description: 'Parent id which this message is a reply to' })
        .exactOptional(),
      replyToToken: z
        .string()
        .default('')
        .meta({ description: 'Parent token to which reply is initiated' })
        .exactOptional(),
      silent: z
        .boolean()
        .default(false)
        .meta({ description: 'If sent silent the chat message will not create any notifications' })
        .exactOptional(),
      threadTitle: z
        .string()
        .default('')
        .meta({
          description:
            'Only supported when not replying, when given will create a thread (requires `threads` capability)',
        })
        .exactOptional(),
      threadId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .default(0n)
        .meta({
          description:
            'Thread id which this message is a reply to without quoting a specific message (ignored when $replyTo is given, also requires `threads` capability)',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: ChatMessageWithParentSchema.nullable() }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionChatToken = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}',
    tags: ['chat'],
    summary: 'Clear the chat history',
    successDescription: 'History cleared successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ChatMessageSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenSchedule = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/schedule',
    tags: ['chat'],
    summary: 'Get all scheduled messages of a given room and participant',
    description:
      'The author and timestamp are automatically set to the current user and time.\nRequired capability: `scheduled-messages`',
    successDescription: 'All scheduled messages for this room and participant',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(
    z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ScheduledMessageSchema) }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenSchedule = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/schedule',
    tags: ['chat'],
    summary: 'Schedules the sending of a new chat message to the given room',
    description:
      'The author and timestamp are automatically set to the current user and time.\nRequired capability: `scheduled-messages`',
    successStatus: 201,
    successDescription: 'Message scheduled successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      message: z.string().meta({ description: 'The message to send' }),
      sendAt: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'When to send the scheduled message' }),
      replyTo: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n))
        .default(0n)
        .meta({ description: 'Parent id which this scheduled message is a reply to' })
        .exactOptional(),
      silent: z
        .boolean()
        .default(false)
        .meta({
          description:
            'If sent silent the scheduled message will not create any notifications when sent',
        })
        .exactOptional(),
      threadTitle: z
        .string()
        .default('')
        .meta({
          description:
            'Only supported when not replying, when given will create a thread (requires `threads` capability)',
        })
        .exactOptional(),
      threadId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .default(0n)
        .meta({
          description:
            'Thread id without quoting a specific message (requires `threads` capability)',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ScheduledMessageSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMessageId = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/schedule/{messageId}',
    tags: ['chat'],
    summary: 'Update a scheduled message',
    description: 'Required capability: `scheduled-messages`',
    successStatus: 202,
    successDescription: 'Message updated successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      messageId: z.string().regex(/^[0-9]+$/),
      message: z.string().meta({ description: 'The scheduled message to send' }),
      sendAt: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'When to send the scheduled message' }),
      silent: z
        .boolean()
        .default(false)
        .meta({
          description: 'If sent silent the scheduled message will not create any notifications',
        })
        .exactOptional(),
      threadTitle: z
        .string()
        .default('')
        .meta({ description: 'The thread title if scheduled message is creating a thread' })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ScheduledMessageSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMessageId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/schedule/{messageId}',
    tags: ['chat'],
    summary: 'Delete a scheduled message',
    description: 'Required capability: `scheduled-messages`',
    successDescription: 'Message deleted',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      messageId: z.string().regex(/^[0-9]+$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.object({}) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenShare = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/share',
    tags: ['chat'],
    summary: 'Get objects that are shared in the room',
    description:
      'Federated conversations are supported with the `federated-shared-items` capability',
    successDescription: 'List of shared objects messages returned',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      objectType: z.string(),
      lastKnownMessageId: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().min(1n).max(200n)).default(100n).exactOptional(),
    }),
  )
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), ChatMessageSchema) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenShare = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/share',
    tags: ['chat'],
    summary: 'Sends a rich-object to the given room',
    description:
      'The author and timestamp are automatically set to the current user/guest and time.',
    successStatus: 201,
    successDescription: 'Object shared successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      objectType: z.string().meta({ description: 'Type of the object' }),
      objectId: z.string().meta({ description: 'ID of the object' }),
      metaData: z
        .string()
        .default('')
        .meta({
          description:
            'Additional metadata, sample value: `{\\"type\\":\\"geo-location\\",\\"id\\":\\"geo:52.5450511,13.3741463\\",\\"name\\":\\"Nextcloud Berlin Office\\",\\"latitude\\":\\"52.5450511\\",\\"longitude\\":\\"13.3741463\\"}`',
        })
        .exactOptional(),
      actorDisplayName: z.string().default('').meta({ description: 'Guest name' }).exactOptional(),
      referenceId: z.string().default('').meta({ description: 'Reference ID' }).exactOptional(),
      threadId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .default(0n)
        .meta({
          description:
            'Thread id which this message is a reply to without quoting a specific message (also requires `threads` capability)',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: ChatMessageWithParentSchema.nullable() }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenSummarize = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/summarize',
    tags: ['chat'],
    summary: 'Summarize the next bunch of chat messages from a given offset',
    description: 'Required capability: `chat-summary-api`',
    successStatus: 201,
    successDescription:
      'Summary was scheduled, use the returned taskId to get the status information and output from the TaskProcessing API: [OCS TaskProcessing API](https://docs.nextcloud.com/server/latest/developer_manual/client_apis/OCS/ocs-taskprocessing-api.html#fetch-a-task-by-id). If the response data contains nextOffset, not all messages could be handled in a single request. After receiving the response a second summary should be requested with the provided nextOffset.',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      fromMessageId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n))
        .meta({ description: 'Offset from where on the summary should be generated' }),
    }),
  )
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({
          taskId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          nextOffset: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .exactOptional(),
        }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdContext = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/{messageId}/context',
    tags: ['chat'],
    summary: 'Get the context of a message',
    successDescription: 'Message context returned',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      messageId: z.coerce.bigint().pipe(z.int64().min(0n)),
      limit: z.coerce.bigint().pipe(z.int64().min(0n).max(100n)).default(50n).exactOptional(),
      threadId: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
    }),
  )
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.array(ChatMessageWithParentSchema) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageId = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/{messageId}',
    tags: ['chat'],
    summary: 'Edit a chat message',
    successDescription: 'Message edited successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      messageId: z.coerce.bigint().pipe(z.int64().min(0n)),
      message: z.string().meta({ description: 'the message to send' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ChatMessageWithParentSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/{messageId}',
    tags: ['chat'],
    summary: 'Delete a chat message',
    successDescription: 'Message deleted successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      messageId: z.coerce.bigint().pipe(z.int64().min(0n)),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ChatMessageWithParentSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminder = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/{messageId}/reminder',
    tags: ['chat'],
    summary: 'Get the reminder for a chat message',
    successDescription: 'Reminder returned',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      messageId: z.coerce.bigint().pipe(z.int64().min(0n)),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ChatReminderSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminder = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/{messageId}/reminder',
    tags: ['chat'],
    summary: 'Set a reminder for a chat message',
    successStatus: 201,
    successDescription: 'Reminder created successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      messageId: z.coerce.bigint().pipe(z.int64().min(0n)),
      timestamp: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n))
        .meta({ description: 'Timestamp of the reminder' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ChatReminderSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminder = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/{messageId}/reminder',
    tags: ['chat'],
    summary: 'Delete a chat reminder',
    successDescription: 'Reminder deleted successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      messageId: z.coerce.bigint().pipe(z.int64().min(0n)),
    }),
  )
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.object({ error: z.string().exactOptional() }) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionChatUpcomingReminders = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/upcoming-reminders',
    tags: ['chat'],
    summary: 'Get all upcoming reminders',
    description: 'Required capability: `upcoming-reminders`',
    successDescription: 'Reminders returned',
  })
  .input(z.object({ apiVersion: z.literal('v1').default('v1') }))
  .output(
    z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ChatReminderUpcomingSchema) }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenRead = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/read',
    tags: ['chat'],
    summary: 'Set the read marker to a specific message',
    successDescription: 'Read marker set successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      lastReadMessage: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(-2n))
        .nullable()
        .default(null)
        .meta({
          description:
            'ID if the last read message (Optional only with `chat-read-last` capability)',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenRead = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/read',
    tags: ['chat'],
    summary: 'Mark a chat as unread',
    successDescription: 'Read marker set successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenShareOverview = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/share/overview',
    tags: ['chat'],
    summary: 'Get objects that are shared in the room overview',
    description:
      'Federated conversations are supported with the `federated-shared-items` capability',
    successDescription: 'List of shared objects messages of each type returned',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      limit: z.coerce.bigint().pipe(z.int64().min(1n).max(20n)).default(7n).exactOptional(),
    }),
  )
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.record(z.string(), z.array(ChatMessageSchema)),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPin = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/{messageId}/pin',
    tags: ['chat'],
    summary: 'Pin a message in a chat as a moderator',
    description: 'Required capability: `pinned-messages`',
    successDescription: 'Message was pinned successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      messageId: z.coerce.bigint().pipe(z.int64().min(0n)),
      pinUntil: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n))
        .default(0n)
        .meta({ description: 'Unix timestamp when to unpin the message' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: ChatMessageWithParentSchema.nullable() }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPin = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/{messageId}/pin',
    tags: ['chat'],
    summary: 'Unpin a message in a chat as a moderator',
    description: 'Required capability: `pinned-messages`',
    successDescription: 'Message is not pinned now',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      messageId: z.coerce.bigint().pipe(z.int64().min(0n)),
    }),
  )
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: ChatMessageWithParentSchema.nullable() }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinSelf = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/{messageId}/pin/self',
    tags: ['chat'],
    summary: 'Hide a message in a chat as a user',
    description: 'Required capability: `pinned-messages`',
    successDescription: 'Pinned message is now hidden',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      messageId: z.coerce.bigint().pipe(z.int64().min(0n)),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenMentions = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/mentions',
    tags: ['chat'],
    summary: 'Search for mentions',
    successDescription: 'List of mention suggestions returned',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      search: z.string(),
      limit: z.coerce.bigint().pipe(z.int64()).default(20n).exactOptional(),
      includeStatus: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.array(ChatMentionSuggestionSchema) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenAttachmentFolder = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/attachment/folder',
    tags: ['chat'],
    summary: 'Prepare the conversation attachment folder and probe filename conflicts',
    description:
      "Creates the caller's conversation subfolder (and the room share) if not yet present, then creates or returns a Draft folder for staging uploads. Simulates the rename-on-conflict logic for each requested filename without requiring the files to already exist.\nThe returned `folder` is the Draft path — a staging area that is NOT shared with the room, so other participants cannot see in-progress uploads or files from aborted messages. Files are moved into the shared subfolder atomically when the attachment endpoint is called.\nRecommended client flow: 1. Call this endpoint to obtain the Draft folder path and predicted final names. 2. Display the predicted names as accessibility placeholders immediately. 3. Upload each file to a random temporary name (e.g. a UUID) inside the returned Draft folder — do NOT upload to the predicted final name. 4. Call the attachment endpoint with the temp path as `filePath` and the original desired name as `fileName`. The server moves the file from Draft into the shared subfolder, resolves any conflicts, and posts the message.",
    successDescription: 'Draft folder path and rename map returned',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      fileNames: z
        .array(z.string())
        .default([])
        .meta({ description: 'Desired filenames to probe' })
        .exactOptional(),
      allowUpdate: z
        .boolean()
        .default(false)
        .meta({ description: 'Allow recipients to modify shared files' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({ folder: z.string(), renames: z.array(z.record(z.string(), z.string())) }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenAttachment = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/attachment',
    tags: ['chat'],
    summary: 'Post a file from the conversation Draft folder as a chat message',
    description:
      'The file must be inside the Draft folder returned by the probe endpoint. This endpoint moves the file from Draft into the shared conversation subfolder (resolving any name conflicts), creates the chat message, and returns the actual final filename. The subfolder is shared with the room via a folder-level TYPE_ROOM share — no per-file share is created, keeping the Share Overview clean.',
    successDescription: 'File moved from Draft and posted as chat message',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      filePath: z
        .string()
        .meta({
          description:
            'Path of the file relative to the user\'s home root (e.g. "Talk/Group Chat-abc123/Draft/uuid.jpg")',
        }),
      referenceId: z
        .string()
        .meta({ description: 'Client-generated reference ID for the message' }),
      talkMetaData: z
        .string()
        .default('')
        .meta({ description: 'JSON-encoded metadata (caption, messageType, silent, …)' })
        .exactOptional(),
      fileName: z
        .string()
        .default('')
        .meta({
          description:
            'Desired final file name; the service resolves conflicts by appending " (1)", " (2)", … if already taken',
        })
        .exactOptional(),
      allowUpdate: z
        .boolean()
        .default(false)
        .meta({ description: 'Allow recipients to modify shared files' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({ renames: z.array(z.record(z.string(), z.string())) }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionTags = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/tags',
    tags: ['conversation_tag'],
    summary: 'Get all conversation tags for the current user',
    description: 'Required capability: `conversation-tags`',
    successDescription: 'Tags returned',
  })
  .input(z.object({ apiVersion: z.literal('v4').default('v4') }))
  .output(
    z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ConversationTagSchema) }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionTags = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/tags',
    tags: ['conversation_tag'],
    summary: 'Create a new conversation tag',
    description: 'Required capability: `conversation-tags`',
    successStatus: 201,
    successDescription: 'Tag created',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      name: z.string().meta({ description: 'Name of the tag' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ConversationTagSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsSpreedApiApiVersionTagsTagId = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/tags/{tagId}',
    tags: ['conversation_tag'],
    summary: 'Update a conversation tag',
    description: 'Required capability: `conversation-tags`',
    successDescription: 'Tag updated',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      tagId: z.string().regex(/^\d+$/),
      name: z.string().meta({ description: 'New name for the tag' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ConversationTagSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionTagsTagId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/tags/{tagId}',
    tags: ['conversation_tag'],
    summary: 'Delete a conversation tag',
    description: 'Required capability: `conversation-tags`',
    successDescription: 'Tag deleted',
  })
  .input(z.object({ apiVersion: z.literal('v4').default('v4'), tagId: z.string().regex(/^\d+$/) }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsSpreedApiApiVersionTagsReorder = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/tags/reorder',
    tags: ['conversation_tag'],
    summary: 'Reorder conversation tags',
    description: 'Required capability: `conversation-tags`',
    successDescription: 'Tags reordered',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      orderedIds: z.array(z.string()).meta({ description: 'Ordered list of tag IDs' }),
    }),
  )
  .output(
    z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ConversationTagSchema) }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsSpreedApiApiVersionTagsTagIdCollapsed = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/tags/{tagId}/collapsed',
    tags: ['conversation_tag'],
    summary: 'Set the collapsed state of a conversation tag',
    description: 'Required capability: `conversation-tags`',
    successDescription: 'Collapsed state updated',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      tagId: z.string().regex(/^\d+$/),
      collapsed: z.boolean().meta({ description: 'Whether the tag should be collapsed' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ConversationTagSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionFileFileId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/file/{fileId}',
    tags: ['files_integration'],
    summary: 'Get the token of the room associated to the given file id',
    description:
      'This is the counterpart of self::getRoomByShareToken() for file ids instead of share tokens, although both return the same room token if the given file id and share token refer to the same file.\nIf there is no room associated to the given file id a new room is created; the new room is a public room associated with a "file" object with the given file id. Unlike normal rooms in which the owner is the user that created the room these are special rooms without owner (although self joined users with direct access to the file become persistent participants automatically when they join until they explicitly leave or no longer have access to the file).\nIn any case, to create or even get the token of the room, the file must be shared and the user must be the owner of a public share of the file (like a link share, for example) or have direct access to that file; an error is returned otherwise. A user has direct access to a file if they have access to it (or to an ancestor) through a user, group, circle or room share (but not through a link share, for example), or if they are the owner of such a file.',
    successDescription: 'Room token returned',
  })
  .input(z.object({ apiVersion: z.literal('v1').default('v1'), fileId: z.string().regex(/^.+$/) }))
  .output(
    z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.object({ token: z.string() }) }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionPublicshareShareToken = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/publicshare/{shareToken}',
    tags: ['files_integration'],
    summary: 'Returns the token of the room associated to the file of the given share token',
    description:
      'This is the counterpart of self::getRoomByFileId() for share tokens instead of file ids, although both return the same room token if the given file id and share token refer to the same file.\nIf there is no room associated to the file id of the given share token a new room is created; the new room is a public room associated with a "file" object with the file id of the given share token. Unlike normal rooms in which the owner is the user that created the room these are special rooms without owner (although self joined users with direct access to the file become persistent participants automatically when they join until they explicitly leave or no longer have access to the file).\nIn any case, to create or even get the token of the room, the file must be publicly shared (like a link share, for example); an error is returned otherwise.\nBesides the token of the room this also returns the current user ID and display name, if any; this is needed by the Talk sidebar to know the actual current user, as the public share page uses the incognito mode and thus logged-in users as seen as guests.',
    successDescription: 'Room token and user info returned',
  })
  .input(
    z.object({ apiVersion: z.literal('v1').default('v1'), shareToken: z.string().regex(/^.+$/) }),
  )
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({ token: z.string(), userId: z.string(), userDisplayName: z.string() }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionGuestTokenName = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/guest/{token}/name',
    tags: ['guest'],
    summary: 'Set the display name as a guest',
    successDescription: 'Display name updated successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      displayName: z.string().meta({ description: 'New display name' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionToken = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/live-transcription/{token}',
    tags: ['live_transcription'],
    summary: 'Enable the live transcription',
    successDescription: 'Live transcription enabled successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionToken = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/live-transcription/{token}',
    tags: ['live_transcription'],
    summary: 'Disable the live transcription',
    successDescription: 'Live transcription stopped successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionLanguages = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/live-transcription/languages',
    tags: ['live_transcription'],
    summary: 'Get available languages for live transcriptions',
    successDescription: 'Available languages got successfully',
  })
  .input(z.object({ apiVersion: z.literal('v1').default('v1') }))
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.record(z.string(), LiveTranscriptionLanguageSchema),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTranslationLanguages = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/live-transcription/translation-languages',
    tags: ['live_transcription'],
    summary: 'Get available languages for live translations',
    description:
      'The returned array provides a list of origin languages ("originLanguages") and a list of target languages ("targetLanguages"). Any origin language can be translated to any target language.\nThe origin language list can contain "detect_language" as a special value indicating auto-detection support.\nor translations are not supported.',
    successDescription: 'Available languages got successfully',
  })
  .input(z.object({ apiVersion: z.literal('v1').default('v1') }))
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({
          originLanguages: z.record(z.string(), LiveTranscriptionLanguageSchema),
          targetLanguages: z.record(z.string(), LiveTranscriptionLanguageSchema),
          defaultTargetLanguageId: z.string(),
        }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenLanguage = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/live-transcription/{token}/language',
    tags: ['live_transcription'],
    summary: 'Set language for live transcriptions',
    successDescription: 'Language set successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      languageId: z.string().meta({ description: 'the ID of the language to set' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenTargetLanguage = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/live-transcription/{token}/target-language',
    tags: ['live_transcription'],
    summary: 'Set target language for live translations',
    description:
      'Each participant can set the language in which they want to receive the translations.\nSetting the target language is possible only during a call and immediately enables the translations. Translations can be disabled by sending a null value as the language id.\ntranslations are not supported.',
    successDescription: 'Target language set successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      targetLanguageId: z.string().meta({ description: 'the ID of the language to set' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionMatrixAccount = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/account',
    tags: ['matrix_account'],
    summary: 'Get the linked Matrix account and the homeservers an account can be linked on',
    description:
      'The access token of the linked account is checked with the homeserver, the result is reused for 5 minutes.\nThe login types of the homeservers are reused for an hour.',
    successDescription: 'Account information returned',
  })
  .input(z.object({ apiVersion: z.literal('v1').default('v1') }))
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({
          canLink: z.boolean(),
          account: MatrixAccountSchema.nullable(),
          connected: z.boolean(),
          homeservers: z.array(MatrixLinkHomeserverSchema),
        }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixAccount = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/account',
    tags: ['matrix_account'],
    summary: 'Link a Matrix account with a password login, the password is not stored',
    successStatus: 201,
    successDescription: 'Account linked',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      homeserverId: z.string().meta({ description: 'Id of the homeserver' }),
      user: z.string().meta({ description: 'Matrix localpart or full user id' }),
      password: z.string().meta({ description: 'Matrix password' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: MatrixAccountSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsSpreedApiApiVersionMatrixAccount = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/account',
    tags: ['matrix_account'],
    summary: 'Log in again after the homeserver rejected the access token',
    successDescription: 'Logged in again',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      password: z.string().meta({ description: 'Matrix password' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: MatrixAccountSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionMatrixAccount = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/account',
    tags: ['matrix_account'],
    summary: 'Unlink the Matrix account and log Talk out on the homeserver',
    successDescription: 'Account unlinked',
  })
  .input(z.object({ apiVersion: z.literal('v1').default('v1') }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixAccountCheck = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/account/check',
    tags: ['matrix_account'],
    summary: 'Check the connection to the homeserver again',
    successDescription: 'Connection checked',
  })
  .input(z.object({ apiVersion: z.literal('v1').default('v1') }))
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({ account: MatrixAccountSchema, connected: z.boolean() }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerification = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/account/verification',
    tags: ['matrix_account'],
    summary:
      'Get the state of the verification, after checking the homeserver for answers of the other device',
    successDescription: 'Verification returned',
  })
  .input(z.object({ apiVersion: z.literal('v1').default('v1') }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: MatrixVerificationSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerification = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/account/verification',
    tags: ['matrix_account'],
    summary: 'Verify the device of Talk with another device of the user',
    description:
      'The other devices are asked to verify, the user accepts on one of them and compares the emoji. That device then cross-signs the device of Talk, so clients share the keys of encrypted rooms with it.',
    successStatus: 201,
    successDescription: 'Verification requested',
  })
  .input(z.object({ apiVersion: z.literal('v1').default('v1') }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: MatrixVerificationSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerification = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/account/verification',
    tags: ['matrix_account'],
    summary: 'Confirm that the emoji match the ones of the other device',
    successDescription: 'Verification confirmed',
  })
  .input(z.object({ apiVersion: z.literal('v1').default('v1') }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: MatrixVerificationSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerification = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/account/verification',
    tags: ['matrix_account'],
    summary: 'Cancel the verification, for example because the emoji do not match',
    successDescription: 'Verification cancelled',
  })
  .input(z.object({ apiVersion: z.literal('v1').default('v1') }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixAccountBackup = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/account/backup',
    tags: ['matrix_account'],
    summary: 'Restore the keys of encrypted messages from the key backup of the Matrix account',
    description:
      'The recovery key (security key) unlocks the key backup. The key of the backup is kept, so keys that are missing later are looked up in it.',
    successDescription: 'Keys restored',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      recoveryKey: z.string().meta({ description: 'Recovery key as shown by Matrix clients' }),
    }),
  )
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({
          restored: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(0n)),
        }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryRooms = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/directory/rooms',
    tags: ['matrix_room'],
    summary: 'Search the public room directory of the homeserver of the linked Matrix account',
    description: 'Spaces are left out, as they are not mirrored as conversations.',
    successDescription:
      'Rooms of the directory, `nextBatch` is null on the last page. `total` is the estimate of the homeserver for its whole directory, which does not take the search term into account, or null when it has none',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      search: z.string().default('').exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64()).default(20n).exactOptional(),
      since: z.string().default('').exactOptional(),
    }),
  )
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({
          rooms: z.array(MatrixDirectoryRoomSchema),
          nextBatch: z.string().nullable(),
          total: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(0n))
            .nullable(),
        }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryUsers = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/directory/users',
    tags: ['matrix_room'],
    summary: 'Search users in the user directory of the homeserver of the linked Matrix account',
    description:
      'The homeserver decides which users it finds, e.g. Synapse only finds users who share a room with the searching user or are in a public room unless `user_directory.search_all_users` is enabled.',
    successDescription: 'Users found, `limited` is true when the homeserver has more results',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      search: z.string().default('').exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64()).default(10n).exactOptional(),
    }),
  )
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({ users: z.array(MatrixDirectoryUserSchema), limited: z.boolean() }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixInviteId = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/invite/{id}',
    tags: ['matrix_room'],
    summary: 'Accept an invite to a Matrix room',
    successDescription:
      'Invite accepted, the token is null when the conversation is still created by another sync',
  })
  .input(z.object({ apiVersion: z.literal('v1').default('v1'), id: z.string().regex(/^\d+$/) }))
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.object({ token: z.string().nullable() }) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionMatrixInviteId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/invite/{id}',
    tags: ['matrix_room'],
    summary: 'Decline an invite to a Matrix room',
    successDescription: 'Invite declined',
  })
  .input(z.object({ apiVersion: z.literal('v1').default('v1'), id: z.string().regex(/^\d+$/) }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixRoom = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/room',
    tags: ['matrix_room'],
    summary: 'Create a Matrix room or a direct chat with a Matrix user',
    successStatus: 201,
    successDescription:
      'Room created, the token is null when the conversation is still created by another sync',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      name: z
        .string()
        .default('')
        .meta({ description: 'Name of the room, ignored for direct chats' })
        .exactOptional(),
      topic: z.string().default('').meta({ description: 'Topic of the room' }).exactOptional(),
      invites: z
        .array(z.string())
        .default([])
        .meta({ description: 'Matrix user ids to invite' })
        .exactOptional(),
      direct: z
        .boolean()
        .default(false)
        .meta({ description: 'Create a direct chat with the only invited user' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.object({ token: z.string().nullable() }) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixRoomJoin = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/room/join',
    tags: ['matrix_room'],
    summary: 'Join a Matrix room by its address',
    successDescription:
      'Room joined, the token is null when the conversation is still created by another sync',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      reference: z
        .string()
        .meta({ description: 'Room alias like `#room:example.org`, room id or a matrix.to link' }),
    }),
  )
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.object({ token: z.string().nullable() }) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionBridgeToken = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/bridge/{token}',
    tags: ['matterbridge'],
    summary: 'Get bridge information of one room',
    successDescription: 'Return list of configured bridges',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(
    z.object({ ocs: z.object({ meta: OCSMetaSchema, data: MatterbridgeWithProcessStateSchema }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsSpreedApiApiVersionBridgeToken = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/bridge/{token}',
    tags: ['matterbridge'],
    summary: 'Edit bridge information of one room',
    successDescription: 'Bridge edited successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      enabled: z.boolean().meta({ description: 'If the bridge should be enabled' }),
      parts: MatterbridgeConfigFieldsSchema.exactOptional(),
    }),
  )
  .output(
    z.object({ ocs: z.object({ meta: OCSMetaSchema, data: MatterbridgeProcessStateSchema }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionBridgeToken = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/bridge/{token}',
    tags: ['matterbridge'],
    summary: 'Delete bridge of one room',
    successDescription: 'Bridge deleted successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.boolean() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionBridgeTokenProcess = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/bridge/{token}/process',
    tags: ['matterbridge'],
    summary: 'Get bridge process information',
    successDescription: 'Return list of running processes',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(
    z.object({ ocs: z.object({ meta: OCSMetaSchema, data: MatterbridgeProcessStateSchema }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionPollToken = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/poll/{token}',
    tags: ['poll'],
    summary: 'Create a poll',
    successDescription: 'Draft created successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      question: z.string().meta({ description: 'Question of the poll' }),
      options: z.array(z.string()).meta({ description: 'Options of the poll' }),
      resultMode: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.union([z.literal(0n), z.literal(1n)]))
        .meta({ description: 'Mode how the results will be shown' }),
      maxVotes: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Number of maximum votes per voter' }),
      draft: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Whether the poll should be saved as a draft (only allowed for moderators and with `talk-polls-drafts` capability)',
        })
        .exactOptional(),
      threadId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .default(0n)
        .meta({
          description:
            'Thread id which this poll should be posted into (also requires `threads` capability)',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PollDraftSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionPollTokenDraftPollId = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/poll/{token}/draft/{pollId}',
    tags: ['poll'],
    summary: 'Modify a draft poll',
    description: 'Required capability: `edit-draft-poll`',
    successDescription: 'Draft modified successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      pollId: z.coerce.bigint().pipe(z.int64()),
      question: z.string().meta({ description: 'Question of the poll' }),
      options: z.array(z.string()).meta({ description: 'Options of the poll' }),
      resultMode: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.union([z.literal(0n), z.literal(1n)]))
        .meta({ description: 'Mode how the results will be shown' }),
      maxVotes: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Number of maximum votes per voter' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PollDraftSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionPollTokenDrafts = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/poll/{token}/drafts',
    tags: ['poll'],
    summary: 'Get all drafted polls',
    description: 'Required capability: `talk-polls-drafts`',
    successDescription: 'Poll returned',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(PollDraftSchema) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionPollTokenPollId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/poll/{token}/{pollId}',
    tags: ['poll'],
    summary: 'Get a poll',
    successDescription: 'Poll returned',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      pollId: z.coerce.bigint().pipe(z.int64().min(0n)),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PollSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionPollTokenPollId = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/poll/{token}/{pollId}',
    tags: ['poll'],
    summary: 'Vote on a poll',
    successDescription: 'Voted successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      pollId: z.coerce.bigint().pipe(z.int64().min(0n)),
      optionIds: z
        .array(
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
        )
        .default([])
        .meta({ description: 'IDs of the selected options' })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PollSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionPollTokenPollId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/poll/{token}/{pollId}',
    tags: ['poll'],
    summary: 'Close a poll',
    successDescription: 'Poll closed successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      pollId: z.coerce.bigint().pipe(z.int64().min(0n)),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PollSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdExportFormat = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/poll/{token}/{pollId}/export/{format}',
    tags: ['poll'],
    summary: 'Export poll results as a spreadsheet',
    successDescription: 'Poll exported successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      pollId: z.coerce.bigint().pipe(z.int64().min(0n)),
      format: z.enum(['ods', 'csv']),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionPresetsRoom = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/presets/room',
    tags: ['preset'],
    summary: 'Get the list of available presets',
    description:
      'Required capability: `conversation-presets`\nPresets come with 2 special presets: `forced` and `default`: - The default contains the before "presets" state by default, but administration can set different default values, which will then be preselected, but can still be changed by users. - If a parameter is listed in forced, the value will always be used, independent of the user selection or the value from the preset. So order of applying is: "default" preset > selected preset > user selection > "forced" preset',
    successDescription: 'Successfully got presets',
  })
  .input(z.object({ apiVersion: z.literal('v1').default('v1') }))
  .output(
    z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ConversationPresetSchema) }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionPublicshareauth = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/publicshareauth',
    tags: ['files_integration'],
    summary: 'Creates a new room for video verification (requesting the password of a share)',
    description:
      'The new room is a public room associated with a "share:password" object with the ID of the share token. Unlike normal rooms in which the owner is the user that created the room these are special rooms always created by a guest or user on behalf of a registered user, the sharer, who will be the owner of the room.\nThe share must have "send password by Talk" enabled; an error is returned otherwise.',
    successStatus: 201,
    successDescription: 'Room created successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      shareToken: z.string().meta({ description: 'Token of the file share' }),
    }),
  )
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({ token: z.string(), name: z.string(), displayName: z.string() }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/reaction/{token}/{messageId}',
    tags: ['reaction'],
    summary: 'Get a list of reactions for a message',
    successDescription: 'Reactions returned',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      messageId: z.coerce.bigint().pipe(z.int64().min(0n)),
      reaction: z.string().nullable().exactOptional(),
    }),
  )
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.array(ReactionSchema)) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageId = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/reaction/{token}/{messageId}',
    tags: ['reaction'],
    summary: 'Add a reaction to a message',
    successDescription: 'Reaction already existed',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      messageId: z.coerce.bigint().pipe(z.int64().min(0n)),
      reaction: z.string().meta({ description: 'Emoji to add' }),
    }),
  )
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.array(ReactionSchema)) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/reaction/{token}/{messageId}',
    tags: ['reaction'],
    summary: 'Delete a reaction from a message',
    successDescription: 'Reaction deleted successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      messageId: z.coerce.bigint().pipe(z.int64().min(0n)),
      reaction: z.string(),
    }),
  )
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.array(ReactionSchema)) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionRecordingToken = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/recording/{token}',
    tags: ['recording'],
    summary: 'Start the recording',
    description: 'Required capability: `recording-v1`',
    successDescription: 'Recording started successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      status: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Type of the recording' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionRecordingToken = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/recording/{token}',
    tags: ['recording'],
    summary: 'Stop the recording',
    description: 'Required capability: `recording-v1`',
    successDescription: 'Recording stopped successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionRecordingTokenNotification = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/recording/{token}/notification',
    tags: ['recording'],
    summary: 'Dismiss the store call recording notification',
    successDescription: 'Notification dismissed successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      timestamp: z.coerce.bigint().pipe(z.int64().min(0n)),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenRetry = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/recording/{token}/retry',
    tags: ['recording'],
    summary: 'Retry a failed transcription or summary of a call recording',
    successDescription: 'Task rescheduled successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      taskId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n))
        .meta({ description: 'ID of the failed task' }),
      timestamp: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n))
        .meta({ description: 'Timestamp of the notification to be dismissed' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenShareChat = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/recording/{token}/share-chat',
    tags: ['recording'],
    summary: 'Share the recorded file to the chat',
    successDescription: 'Recording shared to chat successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      fileId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n))
        .meta({ description: 'ID of the file' }),
      timestamp: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n))
        .meta({ description: 'Timestamp of the notification to be dismissed' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionRoom = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room',
    tags: ['room'],
    summary: 'Get all currently existent rooms which the user has joined',
    successDescription: 'Return list of rooms',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      noStatusUpdate: z.coerce
        .bigint()
        .pipe(z.union([z.literal(0n), z.literal(1n)]))
        .default(0n)
        .exactOptional(),
      includeStatus: z.stringbool().default(false).exactOptional(),
      modifiedSince: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
      includeLastMessage: z.stringbool().default(true).exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(RoomSchema) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionRoom = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room',
    tags: ['room'],
    summary: 'Create a room with a user, a group or a circle',
    description:
      'With the `conversation-creation-all` capability a lot of new options where introduced. Before that only `$roomType`, `$roomName`, `$objectType` and `$objectId` were supported all the time, and `$password` with the `conversation-creation-password` capability In case the `$roomType` is {@see Room::TYPE_ONE_TO_ONE} only the `$invite` or `$participants` parameter is supported.\nThe endpoint can also be used unauthenticated by an external call service by signing the request with its private key via the `x-nextcloud-talk-external-service-jwt` header.',
    successDescription: 'Room already existed',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      roomType: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Type of the room' })
        .exactOptional(),
      invite: z
        .string()
        .default('')
        .meta({
          description:
            'User, group, … ID to invite Deprecated: Use the `$participants` array instead',
          deprecated: true,
        })
        .exactOptional(),
      roomName: z
        .string()
        .default('')
        .meta({
          description:
            'Name of the room, unless the legacy mode providing `$invite` and `$source` is used, the name must no longer be empty with the `conversation-creation-all` capability (Ignored if `$roomType` is {@see Room::TYPE_ONE_TO_ONE})',
        })
        .exactOptional(),
      source: z
        .string()
        .default('')
        .meta({
          description:
            "Source of the invite ID ('circles' to create a room with a circle, etc.) Deprecated: Use the `$participants` array instead",
          deprecated: true,
        })
        .exactOptional(),
      objectType: z
        .string()
        .default('')
        .meta({
          description:
            'Type of the object (Ignored if `$roomType` is {@see Room::TYPE_ONE_TO_ONE})',
        })
        .exactOptional(),
      objectId: z
        .string()
        .default('')
        .meta({
          description: 'ID of the object (Ignored if `$roomType` is {@see Room::TYPE_ONE_TO_ONE})',
        })
        .exactOptional(),
      password: z
        .string()
        .default('')
        .meta({
          description:
            'The room password (only available with `conversation-creation-password` capability) (Ignored if `$roomType` is not {@see Room::TYPE_PUBLIC})',
        })
        .exactOptional(),
      readOnly: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.union([z.literal(0n), z.literal(1n)]))
        .meta({
          description:
            'Read only state of the conversation (Default writable) (only available with `conversation-creation-all` capability)',
        })
        .exactOptional(),
      listable: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.union([z.literal(0n), z.literal(1n), z.literal(2n)]))
        .meta({
          description:
            'Scope where the conversation is listable (Default not listable for anyone) (only available with `conversation-creation-all` capability)',
        })
        .exactOptional(),
      messageExpiration: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n))
        .default(0n)
        .meta({
          description:
            'Seconds after which messages will disappear, 0 disables expiration (Default 0) (only available with `conversation-creation-all` capability)',
        })
        .exactOptional(),
      lobbyState: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.union([z.literal(0n), z.literal(1n)]))
        .meta({
          description:
            'Lobby state of the conversation (Default lobby is disabled) (only available with `conversation-creation-all` capability)',
        })
        .exactOptional(),
      lobbyTimer: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n))
        .nullable()
        .default(null)
        .meta({
          description:
            'Timer when the lobby will be removed (Default null, will not be disabled automatically) (only available with `conversation-creation-all` capability)',
        })
        .exactOptional(),
      sipEnabled: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.union([z.literal(0n), z.literal(1n), z.literal(2n)]))
        .meta({
          description:
            'Whether SIP dial-in shall be enabled (only available with `conversation-creation-all` capability)',
        })
        .exactOptional(),
      permissions: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n).max(511n))
        .meta({
          description:
            'Default permissions for participants (only available with `conversation-creation-all` capability)',
        })
        .exactOptional(),
      recordingConsent: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.union([z.literal(0n), z.literal(1n)]))
        .meta({
          description:
            'Whether participants need to agree to a recording before joining a call (only available with `conversation-creation-all` capability)',
        })
        .exactOptional(),
      mentionPermissions: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.union([z.literal(0n), z.literal(1n)]))
        .meta({
          description:
            'Who can mention at-all in the chat (only available with `conversation-creation-all` capability)',
        })
        .exactOptional(),
      description: z
        .string()
        .default('')
        .meta({
          description:
            'Description for the conversation (limited to 2.000 characters) (only available with `conversation-creation-all` capability)',
        })
        .exactOptional(),
      emoji: z
        .string()
        .min(1)
        .nullable()
        .default(null)
        .meta({
          description:
            'Emoji for the avatar of the conversation (only available with `conversation-creation-all` capability)',
        })
        .exactOptional(),
      avatarColor: z
        .string()
        .min(1)
        .nullable()
        .default(null)
        .meta({
          description:
            'Background color of the avatar (Only considered when an emoji was provided) (only available with `conversation-creation-all` capability)',
        })
        .exactOptional(),
      participants: InvitationListSchema.exactOptional(),
      owner: z
        .string()
        .default('')
        .meta({
          description:
            'User ID that will be used as actor and made owner of the conversation. Required when the request is authenticated as external call service, otherwise ignored.',
        })
        .exactOptional(),
      preset: z
        .string()
        .nullable()
        .default(null)
        .meta({
          description:
            'Identifier of the preset that was used (only available with `conversation-preset` capability)',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionListedRoom = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/listed-room',
    tags: ['room'],
    summary: 'Get listed rooms with optional search term',
    successDescription: 'Return list of matching rooms',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      searchTerm: z.string().default('').exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(RoomSchema) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRooms = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/breakout-rooms',
    tags: ['room'],
    summary: 'Get breakout rooms',
    description:
      'All for moderators and in case of "free selection", or the assigned breakout room for other participants',
    successDescription: 'Breakout rooms returned',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(RoomSchema) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionRoomToken = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}',
    tags: ['room'],
    summary: 'Get a room',
    successDescription: 'Room returned',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsSpreedApiApiVersionRoomToken = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}',
    tags: ['room'],
    summary: 'Rename a room',
    description:
      'The endpoint can also be used unauthenticated by an external call service for its own conversations, by signing the request with its private key via the `x-nextcloud-talk-external-service-jwt` header.',
    successDescription: 'Room renamed successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      roomName: z.string().meta({ description: 'New name' }),
      owner: z
        .string()
        .default('')
        .meta({
          description:
            'User ID of an owner of the conversation that will be used as actor. Required when the request is authenticated as external call service, otherwise ignored.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomToken = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}',
    tags: ['room'],
    summary: 'Delete a room',
    successDescription: 'Room successfully deleted',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionRoomNoteToSelf = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/note-to-self',
    tags: ['room'],
    summary: 'Get the "Note to self" conversation for the user',
    description: 'It will be automatically created when it is currently missing',
    successDescription: 'Room returned successfully',
  })
  .input(z.object({ apiVersion: z.literal('v4').default('v4') }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenFavorite = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/favorite',
    tags: ['room'],
    summary: 'Add a room to the favorites',
    successDescription: 'Successfully added room to favorites',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenFavorite = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/favorite',
    tags: ['room'],
    summary: 'Remove a room from the favorites',
    successDescription: 'Successfully removed room from favorites',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenNotify = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/notify',
    tags: ['room'],
    summary: 'Update the notification level for a room',
    successDescription: 'Notification level updated successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      level: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'New level' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenNotifyCalls = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/notify-calls',
    tags: ['room'],
    summary: 'Update call notifications',
    successDescription: 'Call notification level updated successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      level: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'New level' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenDescription = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/description',
    tags: ['room'],
    summary: 'Update the description of a room',
    successDescription: 'Description updated successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      description: z
        .string()
        .meta({
          description:
            'New description for the conversation (limited to 2.000 characters, was 500 before Talk 21)',
        }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenObject = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/object',
    tags: ['room'],
    summary: 'Unbind a room from its object to prevent automatic retention',
    description: 'Required capability: `unbind-conversation`',
    successDescription: 'Room successfully unbound',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipants = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/participants',
    tags: ['room'],
    summary: 'Get a list of participants for a room',
    successDescription: 'Participants returned',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      includeStatus: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ParticipantSchema) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipants = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/participants',
    tags: ['room'],
    summary: 'Add a participant to a room',
    successDescription:
      'Participant successfully added, in Matrix conversations the user is invited and added once they accepted',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      newParticipant: z.string().meta({ description: 'New participant' }),
      source: z
        .enum(['users', 'groups', 'circles', 'emails', 'federated_users', 'phones', 'teams'])
        .default('users')
        .meta({ description: 'Source of the participant' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({
          type: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .exactOptional(),
        }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipants = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/participants',
    tags: ['room'],
    summary: 'Synchronize the participants of a conversation with the given list',
    description:
      'Only available for the external call service. Participants missing from the list are removed (except owners), participants new in the list are added.',
    successDescription: 'Participants synchronized successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      owner: z
        .string()
        .meta({
          description: 'User ID of an owner of the conversation that will be used as actor',
        }),
      participants: InvitationListSchema.exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsParticipants = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/breakout-rooms/participants',
    tags: ['room'],
    summary: 'Get the breakout room participants for a room',
    successDescription: 'Breakout room participants returned',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      includeStatus: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ParticipantSchema) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsSelf = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/participants/self',
    tags: ['room'],
    summary: 'Remove the current user from a room',
    successDescription: 'Participant removed successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendees = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/attendees',
    tags: ['room'],
    summary: 'Remove an attendee from a room',
    successDescription: 'Attendee removed successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      attendeeId: z.coerce.bigint().pipe(z.int64().min(0n)),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenPublic = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/public',
    tags: ['room'],
    summary: 'Allowed guests to join conversation',
    description:
      'Required capability: `conversation-creation-password` for `string $password` parameter',
    successDescription: 'Allowed guests successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      password: z
        .string()
        .default('')
        .meta({
          description:
            'New password (only available with `conversation-creation-password` capability)',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenPublic = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/public',
    tags: ['room'],
    summary: 'Disallowed guests to join conversation',
    successDescription: 'Room unpublished Disallowing guests successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenReadOnly = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/read-only',
    tags: ['room'],
    summary: 'Set read-only state of a room',
    successDescription: 'Read-only state updated successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      state: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.union([z.literal(0n), z.literal(1n)]))
        .meta({ description: 'New read-only state' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenListable = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/listable',
    tags: ['room'],
    summary: 'Make a room listable',
    successDescription: 'Made room listable successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      scope: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.union([z.literal(0n), z.literal(1n), z.literal(2n)]))
        .meta({ description: 'Scope where the room is listable' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenMentionPermissions = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/mention-permissions',
    tags: ['room'],
    summary: 'Update the mention permissions for a room',
    successDescription: 'Permissions updated successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      mentionPermissions: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.union([z.literal(0n), z.literal(1n)]))
        .meta({ description: 'New mention permissions' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenPassword = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/password',
    tags: ['room'],
    summary: 'Set a password for a room',
    successDescription: 'Password set successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      password: z.string().meta({ description: 'New password' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenArchive = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/archive',
    tags: ['room'],
    summary: 'Archive a conversation',
    description: 'Required capability: `archived-conversations-v2`',
    successDescription: 'Conversation was archived',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenArchive = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/archive',
    tags: ['room'],
    summary: 'Unarchive a conversation',
    description: 'Required capability: `archived-conversations-v2`',
    successDescription: 'Conversation was unarchived',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenPreserve = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/preserve',
    tags: ['room'],
    summary: 'Preserve a conversation',
    description:
      'While preserved the conversation can not be deleted, its chat history can not be cleared and the guests (public link) and joinable (listable) settings can not be changed.\nRequired capability: `preserve-conversation`',
    successDescription: 'Conversation was preserved',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenPreserve = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/preserve',
    tags: ['room'],
    summary: 'Stop preserving a conversation',
    description: 'Required capability: `preserve-conversation`',
    successDescription: 'Conversation is not preserved anymore',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenTags = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/tags',
    tags: ['room'],
    summary: 'Assign conversation tags',
    description: 'Required capability: `conversation-tags`',
    successDescription: 'Conversation tags updated',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      tagIds: z
        .array(z.string())
        .default([])
        .meta({ description: 'IDs of tags to assign (empty array to unassign all)' })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportant = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/important',
    tags: ['room'],
    summary: 'Mark a conversation as important (still sending notifications while on DND)',
    description: 'Required capability: `important-conversations`',
    successDescription: 'Conversation was marked as important',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportant = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/important',
    tags: ['room'],
    summary: 'Mark a conversation as unimportant (no longer sending notifications while on DND)',
    description: 'Required capability: `important-conversations`',
    successDescription: 'Conversation was marked as unimportant',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenSensitive = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/sensitive',
    tags: ['room'],
    summary:
      'Mark a conversation as sensitive (no last message is visible / no push preview is shown)',
    description: 'Required capability: `sensitive-conversations`',
    successDescription: 'Conversation was marked as sensitive',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenSensitive = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/sensitive',
    tags: ['room'],
    summary: 'Mark a conversation as insensitive (last message is visible / push preview is shown)',
    description: 'Required capability: `sensitive-conversations`',
    successDescription: 'Conversation was marked as insensitive',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsActive = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/participants/active',
    tags: ['room'],
    summary: 'Join a room',
    successDescription: 'Room joined successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      password: z
        .string()
        .default('')
        .meta({ description: 'Password of the room' })
        .exactOptional(),
      force: z
        .boolean()
        .default(true)
        .meta({ description: 'Create a new session if necessary' })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsActive = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/participants/active',
    tags: ['room'],
    summary: 'Leave a room',
    successDescription: 'Successfully left the room',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsState = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/participants/state',
    tags: ['room'],
    summary: 'Set active state for a session',
    successDescription: 'Session state set successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      state: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.union([z.literal(0n), z.literal(1n)]))
        .meta({ description: 'of the room' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenModerators = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/moderators',
    tags: ['room'],
    summary: 'Promote an attendee to moderator or owner',
    description: 'Required capability: `promote-demote-owner` for `int $participantType`',
    successDescription: 'Attendee promoted successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      attendeeId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n))
        .meta({ description: 'ID of the attendee' }),
      participantType: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .default(0n)
        .meta({
          description:
            'Level to promote the attendee to: owner (`1`) or moderator (`2`), `0` to only grant moderator permissions. Guests are promoted to guest moderator (`6`) and can never become owners.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenModerators = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/moderators',
    tags: ['room'],
    summary: 'Demote an attendee from moderator or owner',
    description: 'Required capability: `promote-demote-owner` for `int $participantType`',
    successDescription: 'Attendee demoted successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      attendeeId: z.coerce.bigint().pipe(z.int64().min(0n)),
      participantType: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenPermissionsMode = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/permissions/{mode}',
    tags: ['room'],
    summary: 'Update the permissions of a room',
    successDescription: 'Permissions updated successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      mode: z.enum(['call', 'default']),
      permissions: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n).max(511n))
        .meta({ description: 'New permissions' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesPermissions = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/attendees/permissions',
    tags: ['room'],
    summary: 'Update the permissions of an attendee',
    successDescription: 'Permissions updated successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      attendeeId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n))
        .meta({ description: 'ID of the attendee' }),
      method: z
        .enum(['set', 'remove', 'add'])
        .meta({ description: "Method of updating permissions ('set', 'remove', 'add')" }),
      permissions: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n).max(511n))
        .meta({ description: 'New permissions' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ParticipantSchema) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesPermissionsAll = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/attendees/permissions/all',
    tags: ['room'],
    summary: 'Update the permissions of all attendees',
    deprecated: true,
    successDescription: 'Permissions updated successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      method: z
        .enum(['set', 'remove', 'add'])
        .meta({ description: "Method of updating permissions ('set', 'remove', 'add')" }),
      permissions: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n).max(511n))
        .meta({ description: 'New permissions' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenWebinarLobby = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/webinar/lobby',
    tags: ['room'],
    summary: 'Update the lobby state for a room',
    successDescription: 'Lobby state updated successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      state: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.union([z.literal(0n), z.literal(1n)]))
        .meta({ description: 'New state' }),
      timer: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n))
        .nullable()
        .default(null)
        .meta({ description: 'Timer when the lobby will be removed' })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenWebinarSip = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/webinar/sip',
    tags: ['room'],
    summary: 'Update SIP enabled state',
    successDescription: 'SIP enabled state updated successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      state: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.union([z.literal(0n), z.literal(1n), z.literal(2n)]))
        .meta({ description: 'New state' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsSpreedApiApiVersionRoomTokenRecordingConsent = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/recording-consent',
    tags: ['room'],
    summary: 'Set recording consent requirement for this conversation',
    successDescription: 'Recording consent requirement set successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      recordingConsent: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'New consent setting for the conversation (Only {@see RecordingService::CONSENT_REQUIRED_NO} and {@see RecordingService::CONSENT_REQUIRED_YES} are allowed here.)',
        }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsResendInvitations = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/participants/resend-invitations',
    tags: ['room'],
    summary: 'Resend invitations',
    successDescription: 'Invitation resent successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      attendeeId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n))
        .nullable()
        .meta({ description: 'ID of the attendee' })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenMessageExpiration = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/message-expiration',
    tags: ['room'],
    summary: 'Update message expiration time',
    successDescription: 'Message expiration time updated successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      seconds: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(0n))
        .meta({ description: 'New time' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportEmails = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/import-emails',
    tags: ['room'],
    summary: 'Import a list of email attendees',
    description:
      'Content format is comma separated values: - Header line is required and must match `"email","name"` or `"email"` - One entry per line (e.g. `"John Doe","john@example.tld"`)\nRequired capability: `email-csv-import`',
    successDescription: 'All entries imported successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      testRun: z
        .boolean()
        .default(false)
        .meta({
          description:
            'When set to true, the file is validated and no email is actually sent nor any participant added to the conversation',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({
          invites: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(0n)),
          duplicates: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(0n)),
          invalid: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(0n))
            .exactOptional(),
          invalidLines: z
            .array(
              z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64().min(0n)),
            )
            .exactOptional(),
          type: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(-1n).max(6n))
            .exactOptional(),
        }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenCapabilities = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/capabilities',
    tags: ['room'],
    summary: 'Get capabilities for a room',
    description:
      'See "Capability handling in federated conversations" in https://github.com/nextcloud/spreed/issues/10680 to learn which capabilities should be considered from the local server or from the remote server.',
    successDescription: 'Get capabilities successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.union([CapabilitiesSchema, z.any()]) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenMeeting = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/meeting',
    tags: ['room'],
    summary: 'Schedule a meeting for a conversation',
    description: 'Required capability: `schedule-meeting`',
    successDescription: 'Meeting scheduled',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      calendarUri: z
        .string()
        .meta({
          description:
            "Last part of the calendar URI as seen by the participant e.g. 'personal' or 'company_shared_by_other_user'",
        }),
      start: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Unix timestamp when the meeting starts' }),
      attendeeIds: z
        .array(
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
        )
        .nullable()
        .default(null)
        .meta({
          description:
            'List of attendee ids to invite, if null everyone will be invited, if empty array only the actor will receive the event',
        })
        .exactOptional(),
      end: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .nullable()
        .default(null)
        .meta({
          description: 'Unix timestamp when the meeting ends, falls back to 60 minutes after start',
        })
        .exactOptional(),
      title: z
        .string()
        .nullable()
        .default(null)
        .meta({
          description:
            'Title or summary of the event, falling back to the conversation name if none is given',
        })
        .exactOptional(),
      description: z
        .string()
        .nullable()
        .default(null)
        .meta({
          description:
            'Description of the event, falling back to the conversation description if none is given',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenMute = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/mute',
    tags: ['room'],
    summary:
      'Mute chat notifications in a conversation until a specific time. Does not alter notification settings for the attendee.',
    description: 'Required capability: `mute-conversations`',
    successDescription: 'Conversation muted',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      muteUntil: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Unix timestamp until notifications are muted' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenMute = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/mute',
    tags: ['room'],
    summary:
      'Unmute chat notifications in a conversation, when they were muted before. Does not alter notification settings for the attendee.',
    description: 'Required capability: `mute-conversations`',
    successDescription: 'Conversation unmuted',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionSettingsUser = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/settings/user',
    tags: ['settings'],
    summary: 'Update user setting',
    successDescription: 'User setting updated successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      key: z
        .enum(['attachment_folder', 'read_status_privacy', 'typing_privacy', 'play_sounds'])
        .meta({ description: 'Key to update' }),
      value: z
        .xor([
          z.string(),
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
        ])
        .nullable()
        .meta({ description: 'New value for the key' })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionSignalingSettings = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/signaling/settings',
    tags: ['internal_signaling', 'external_signaling'],
    summary: 'Get the signaling settings',
    successDescription: 'Signaling settings returned',
  })
  .input(
    z.object({
      apiVersion: z.literal('v3').default('v3'),
      token: z.string().default('').exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: SignalingSettingsSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionSignalingToken = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/signaling/{token}',
    tags: ['internal_signaling'],
    summary: 'Get signaling messages',
    successDescription: 'Signaling messages returned',
  })
  .input(
    z.object({
      apiVersion: z.literal('v3').default('v3'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.array(
          z.object({
            type: z.string(),
            data: z.xor([z.array(SignalingSessionSchema), z.string()]),
          }),
        ),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionSignalingToken = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/signaling/{token}',
    tags: ['internal_signaling'],
    summary: 'Send signaling messages',
    successDescription: 'Signaling message sent successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v3').default('v3'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      messages: z.string().meta({ description: 'JSON encoded messages' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedTempUserAvatar = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/temp-user-avatar',
    tags: ['user_avatar'],
    summary: 'Upload your avatar as a user',
    successDescription: 'Avatar uploaded successfully',
  })
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedTempUserAvatar = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/temp-user-avatar',
    tags: ['user_avatar'],
    summary: 'Delete your avatar as a user',
    successDescription: 'Avatar deleted successfully',
  })
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsRecent = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/threads/recent',
    tags: ['thread'],
    summary: 'Get recent active threads in a conversation',
    description: 'Required capability: `threads`',
    successDescription: 'List of threads returned',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      limit: z.coerce.bigint().pipe(z.int64().min(1n).max(50n)).default(50n).exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ThreadInfoSchema) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionChatSubscribedThreads = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/subscribed-threads',
    tags: ['thread'],
    summary: 'Get subscribed threads for a user',
    description: 'Required capability: `threads`',
    successDescription: 'List of threads returned',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).default(100n).exactOptional(),
      offset: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ThreadInfoSchema) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/threads/{threadId}',
    tags: ['thread'],
    summary: 'Get thread info of a single thread',
    description: 'Required capability: `threads`',
    successDescription: 'Thread info returned',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      threadId: z.coerce.bigint().pipe(z.int64().min(0n)),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ThreadInfoSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadId = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/threads/{threadId}',
    tags: ['thread'],
    summary: 'Rename a thread',
    description: 'Required capability: `threads`',
    successDescription: 'Thread renamed successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      threadId: z.coerce.bigint().pipe(z.int64().min(0n)),
      threadTitle: z.string().meta({ description: 'New thread title, must not be empty' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ThreadInfoSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsMessageIdNotify = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/chat/{token}/threads/{messageId}/notify',
    tags: ['thread'],
    summary: 'Set notification level for a specific thread',
    description: 'Required capability: `threads`',
    successDescription: 'Successfully set notification level for thread',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      messageId: z.coerce.bigint().pipe(z.int64().min(0n)),
      level: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'New level' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ThreadInfoSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSize = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/proxy/new/user-avatar/{size}',
    tags: ['avatar'],
    summary: 'Get the avatar of a cloudId user when inviting users while creating a conversation',
    successDescription: 'User avatar returned',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      size: z.coerce.bigint().pipe(z.union([z.literal(64n), z.literal(512n)])),
      cloudId: z.string(),
      darkTheme: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeDark = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/proxy/new/user-avatar/{size}/dark',
    tags: ['avatar'],
    summary:
      'Get the dark mode avatar of a cloudId user when inviting users while creating a conversation',
    successDescription: 'User avatar returned',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      size: z.coerce.bigint().pipe(z.union([z.literal(64n), z.literal(512n)])),
      cloudId: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSize = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/proxy/{token}/user-avatar/{size}',
    tags: ['avatar'],
    summary: 'Get the avatar of a cloudId user',
    successDescription: 'User avatar returned',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      size: z.coerce.bigint().pipe(z.union([z.literal(64n), z.literal(512n)])),
      cloudId: z.string(),
      darkTheme: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeDark = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/proxy/{token}/user-avatar/{size}/dark',
    tags: ['avatar'],
    summary: 'Get the dark mode avatar of a cloudId user',
    successDescription: 'User avatar returned',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      size: z.coerce.bigint().pipe(z.union([z.literal(64n), z.literal(512n)])),
      cloudId: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionFederationInvitationId = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/federation/invitation/{id}',
    tags: ['federation'],
    summary: 'Accept a federation invites',
    description: '🚧 Draft: Still work in progress',
    successDescription: 'Invite accepted successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      id: z.coerce.bigint().pipe(z.int64().min(0n)),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionFederationInvitationId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/federation/invitation/{id}',
    tags: ['federation'],
    summary: 'Decline a federation invites',
    description: '🚧 Draft: Still work in progress',
    successDescription: 'Invite declined successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      id: z.coerce.bigint().pipe(z.int64().min(0n)),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionFederationInvitation = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/federation/invitation',
    tags: ['federation'],
    summary: 'Get a list of federation invites',
    description: '🚧 Draft: Still work in progress',
    successDescription: 'Get list of received federation invites successfully',
  })
  .input(z.object({ apiVersion: z.literal('v1').default('v1') }))
  .output(
    z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(FederationInviteSchema) }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenFederationActive = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/federation/active',
    tags: ['room'],
    summary: 'Join room on the host server using the session id of the federated user',
    description: 'The session id can be null only for requests from Talk < 20.',
    successDescription: 'Federated user joined the room',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      sessionId: z
        .string()
        .nullable()
        .meta({ description: 'Federated session id to join with' })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenFederationActive = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/federation/active',
    tags: ['room'],
    summary: 'Leave room on the host server using the session id of the federated user',
    successDescription: 'Successfully left the room',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      sessionId: z.string(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionBotTokenMessage = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/bot/{token}/message',
    tags: ['bot'],
    summary: 'Sends a new chat message to the given room',
    description:
      'The author and timestamp are automatically set to the current user/guest and time.',
    successStatus: 201,
    successDescription: 'Message sent successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      message: z.string().meta({ description: 'The message to send' }),
      referenceId: z
        .string()
        .default('')
        .meta({ description: 'For the message to be able to later identify it again' })
        .exactOptional(),
      replyTo: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .default(0n)
        .meta({ description: 'Parent id which this message is a reply to' })
        .exactOptional(),
      silent: z
        .boolean()
        .default(false)
        .meta({ description: 'If sent silent the chat message will not create any notifications' })
        .exactOptional(),
      threadTitle: z
        .string()
        .default('')
        .meta({
          description:
            'Only supported when not replying, when given will create a thread (requires `threads` capability)',
        })
        .exactOptional(),
      threadId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .default(0n)
        .meta({
          description:
            'Thread id which this message is a reply to without quoting a specific message (ignored when $replyTo is given, also requires `threads` capability)',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionBotTokenReactionMessageId = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/bot/{token}/reaction/{messageId}',
    tags: ['bot'],
    summary: 'Adds a reaction to a chat message',
    successDescription: 'Reaction already exists',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      messageId: z.coerce.bigint().pipe(z.int64()),
      reaction: z.string().meta({ description: 'Reaction to add' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionBotTokenReactionMessageId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/bot/{token}/reaction/{messageId}',
    tags: ['bot'],
    summary: 'Deletes a reaction from a chat message',
    successDescription: 'Reaction deleted successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      messageId: z.coerce.bigint().pipe(z.int64()),
      reaction: z.string(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionBotAskFeatures = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/bot/ask-features',
    tags: ['bot'],
    summary: 'Get the features that are enabled for the requesting bot',
    description:
      'Allows bots to check which features an administrator has enabled for them, without requiring administrator credentials. The request is signed with the shared bot secret like all other bot requests: the signature is computed over the random seed and the conversation token sent in the request body, which is used to look the bot up. Keeping the token in the signed body binds the request to the conversation, so the signature headers on their own cannot be replayed.\nRequired capability: `bot-features-api`',
    successDescription: 'Bot features returned',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().meta({ description: 'Conversation token' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: BotFeaturesSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionBotAdmin = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/bot/admin',
    tags: ['settings'],
    summary: 'List admin bots',
    description: 'This endpoint requires admin access',
    successDescription: 'Bot list returned',
  })
  .input(z.object({ apiVersion: z.literal('v1').default('v1') }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(BotWithDetailsSchema) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionCertificateExpiration = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/certificate/expiration',
    tags: ['settings'],
    summary:
      'Get the certificate expiration for a configured TURN, STUN, signaling or recording server',
    description: 'This endpoint requires admin access',
    successDescription: 'Certificate expiration returned',
  })
  .input(z.object({ apiVersion: z.literal('v1').default('v1'), host: z.string() }))
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({
          expiration_in_days: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .nullable(),
        }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionHostedsignalingserverRequesttrial = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/hostedsignalingserver/requesttrial',
    tags: ['hosted_signaling_server'],
    summary: 'Request a trial account',
    description: 'This endpoint requires admin access',
    successDescription: 'Trial requested successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      url: z.string().meta({ description: 'Server URL' }),
      name: z.string().meta({ description: 'Display name of the user' }),
      email: z.string().meta({ description: 'Email of the user' }),
      language: z.string().meta({ description: 'Language of the user' }),
      country: z.string().meta({ description: 'Country of the user' }),
    }),
  )
  .output(
    z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.object({})) }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionHostedsignalingserverDelete = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/hostedsignalingserver/delete',
    tags: ['hosted_signaling_server'],
    summary: 'Delete the account',
    description: 'This endpoint requires admin access',
    successStatus: 204,
    successDescription: 'Account deleted successfully',
  })
  .input(z.object({ apiVersion: z.literal('v1').default('v1') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserver = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/admin/homeserver',
    tags: ['matrix_admin'],
    summary: 'List configured homeservers',
    description: 'This endpoint requires admin access',
    successDescription: 'Homeservers returned',
  })
  .input(z.object({ apiVersion: z.literal('v1').default('v1') }))
  .output(
    z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(MatrixHomeserverSchema) }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserver = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/admin/homeserver',
    tags: ['matrix_admin'],
    summary: 'Add a homeserver (resolves .well-known and validates /versions)',
    description: 'This endpoint requires admin access',
    successStatus: 201,
    successDescription: 'Homeserver added',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      serverName: z.string().meta({ description: 'Matrix server name, e.g. example.org' }),
      name: z.string().default('').meta({ description: 'Label shown to users' }).exactOptional(),
      baseUrl: z
        .string()
        .default('')
        .meta({ description: 'Optional client API base URL override' })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: MatrixHomeserverSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverId = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/admin/homeserver/{id}',
    tags: ['matrix_admin'],
    summary: 'Update a homeserver',
    description: 'This endpoint requires admin access',
    successDescription: 'Homeserver updated',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      id: z.string().regex(/^\d+$/),
      name: z.string().nullable().default(null).meta({ description: 'New label' }).exactOptional(),
      enabled: z
        .boolean()
        .nullable()
        .default(null)
        .meta({ description: 'Whether users may link accounts on it' })
        .exactOptional(),
      baseUrl: z
        .string()
        .nullable()
        .default(null)
        .meta({ description: 'New client API base URL' })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: MatrixHomeserverSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/admin/homeserver/{id}',
    tags: ['matrix_admin'],
    summary: 'Remove a homeserver',
    description: 'This endpoint requires admin access',
    successDescription: 'Homeserver removed',
  })
  .input(z.object({ apiVersion: z.literal('v1').default('v1'), id: z.string().regex(/^\d+$/) }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdTest = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/matrix/admin/homeserver/{id}/test',
    tags: ['matrix_admin'],
    summary: 'Test the connection to a homeserver (re-fetches /versions)',
    description: 'This endpoint requires admin access',
    successDescription: 'Connection works',
  })
  .input(z.object({ apiVersion: z.literal('v1').default('v1'), id: z.string().regex(/^\d+$/) }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: MatrixHomeserverSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionBridgeVersion = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/bridge/version',
    tags: ['matterbridge'],
    summary: 'Get Matterbridge version',
    description: 'This endpoint requires admin access',
    successDescription: 'Bridge version returned',
  })
  .input(z.object({ apiVersion: z.literal('v1').default('v1') }))
  .output(
    z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.object({ version: z.string() }) }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionBridge = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/bridge',
    tags: ['matterbridge'],
    summary: 'Stop all bridges',
    description: 'This endpoint requires admin access',
    successDescription: 'All bridges stopped successfully',
  })
  .input(z.object({ apiVersion: z.literal('v1').default('v1') }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.boolean() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionRecordingWelcomeServerId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/recording/welcome/{serverId}',
    tags: ['settings'],
    summary: 'Get the welcome message of a recording server',
    description: 'This endpoint requires admin access',
    successDescription: 'Welcome message returned',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      serverId: z.coerce.bigint().pipe(z.int64().min(0n)),
    }),
  )
  .output(
    z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.object({ version: z.number() }) }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionSettingsSip = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/settings/sip',
    tags: ['settings'],
    summary: 'Update SIP bridge settings',
    description: 'This endpoint requires admin access',
    successDescription: 'Successfully set new SIP settings',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      sipGroups: z
        .array(z.string())
        .default([])
        .meta({ description: 'New SIP groups' })
        .exactOptional(),
      dialInInfo: z.string().default('').meta({ description: 'New dial info' }).exactOptional(),
      sharedSecret: z
        .string()
        .default('')
        .meta({ description: 'New shared secret' })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionSignalingWelcomeServerId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/signaling/welcome/{serverId}',
    tags: ['settings'],
    summary: 'Get the welcome message from a signaling server',
    description:
      'Only available for logged-in users because guests can not use the apps right now.\nThis endpoint requires admin access',
    successDescription: 'Welcome message returned',
  })
  .input(
    z.object({
      apiVersion: z.literal('v3').default('v3'),
      serverId: z.coerce.bigint().pipe(z.int64().min(0n)),
    }),
  )
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({
          version: z.string(),
          warning: z.string().exactOptional(),
          features: z.array(z.string()).min(1).exactOptional(),
        }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionRecordingBackend = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/recording/backend',
    tags: ['recording'],
    summary: 'Update the recording status as a backend',
    successDescription: 'Recording status updated successfully',
  })
  .input(z.object({ apiVersion: z.literal('v1').default('v1') }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenRequestUpload = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/recording/{token}/request-upload',
    tags: ['recording'],
    summary: 'Request a temporary upload share for a recording',
    description:
      'Creates a password-protected public link share with create-only permissions on the per-room recording folder, so the recording backend can upload a large recording via the chunked public WebDAV API.\nChunked uploading works the same way as it does for clients, documented in https://docs.nextcloud.com/server/latest/developer_manual/client_apis/WebDAV/chunking.html#chunked-upload-v2\n- Base URL: `public.php/dav/uploads/$SHARETOKEN` - HTTP user: share token - HTTP password: share password\nAfter the upload and assembling is finished call the `/api/{apiVersion}/recording/{token}/store` endpoint {@see self::store()} and provide the file name, to trigger the notification for the moderator.\nRequired capability: `recording-chunked-upload`',
    successDescription: 'Upload share created successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      owner: z.string().meta({ description: 'User that will own the recording file.' }),
      fileName: z
        .string()
        .meta({
          description:
            'Suggested file name of the recording. The extension must be one of the allowed recording formats.',
        }),
    }),
  )
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({ token: z.string(), password: z.string(), fileName: z.string() }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenStore = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/recording/{token}/store',
    tags: ['recording'],
    summary: 'Store the recording',
    description:
      'When a `fileName` is provided the recording is expected to have been uploaded already through a share requested with {@see self::requestUpload()}, and only the post-processing is run. Otherwise the recording is read from the multipart `file` upload.\nRequired capability: `recording-v1`',
    successDescription: 'Recording stored successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v1').default('v1'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      owner: z
        .string()
        .nullable()
        .meta({
          description:
            'User that will own the recording file. `null` is actually not allowed and will always result in a "400 Bad Request". It\'s only allowed code-wise to handle requests where the post data exceeded the limits, so we can return a proper error instead of "500 Internal Server Error".',
        })
        .exactOptional(),
      fileName: z
        .string()
        .nullable()
        .default(null)
        .meta({
          description:
            'The sanitized file name returned by the request-upload request. When provided, no multipart `file` is expected.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsSpreedApiApiVersionRoomTokenPinPin = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/pin/{pin}',
    tags: ['room'],
    summary: 'Verify a dial-in PIN (SIP bridge)',
    successDescription: 'Participant returned',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      pin: z.string().regex(/^\d{7,32}$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenVerifyDialin = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/verify-dialin',
    tags: ['room'],
    summary: 'Verify a dial-in PIN (SIP bridge)',
    successDescription: 'Participant returned',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      pin: z.string().meta({ description: 'PIN the participant used to dial-in' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionRoomDirectDialIn = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/direct-dial-in',
    tags: ['room'],
    summary: 'Direct dial-in (SIP bridge)',
    description: 'Required capability: `sip-direct-dialin`',
    successDescription: 'Call conversation created',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      phoneNumber: z.string().meta({ description: 'Phone number that is called' }),
      caller: z.string().meta({ description: 'Phone number of the person calling in' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenVerifyDialout = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/verify-dialout',
    tags: ['room'],
    summary: 'Verify a dial-out number (SIP bridge)',
    successDescription: 'Participant created successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      number: z.string().meta({ description: 'E164 formatted phone number' }),
      options: z
        .object({
          actorId: z.string().exactOptional(),
          actorType: z.string().exactOptional(),
          attendeeId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .exactOptional(),
        })
        .default({})
        .meta({ description: 'Additional details to verify the validity of the request' })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionRoomTokenOpenDialIn = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/open-dial-in',
    tags: ['room'],
    summary: 'Create a guest by their dial-in',
    successDescription: 'Participant created successfully',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RoomSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenRejectedDialout = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/room/{token}/rejected-dialout',
    tags: ['room'],
    summary: 'Reset call ID of a dial-out participant when the SIP gateway rejected it',
    successDescription: 'Call ID reset',
  })
  .input(
    z.object({
      apiVersion: z.literal('v4').default('v4'),
      token: z.string().regex(/^[a-z0-9]{4,30}$/),
      callId: z.string(),
      options: z.string().exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsSpreedApiApiVersionSignalingBackend = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/spreed/api/{apiVersion}/signaling/backend',
    tags: ['signaling'],
    summary: 'Backend API to query information required for standalone signaling servers',
    description:
      'See sections "Backend validation" in https://nextcloud-spreed-signaling.readthedocs.io/en/latest/standalone-signaling-api-v1/#backend-requests',
    successDescription: 'Always, sorry about that',
  })
  .input(z.object({ apiVersion: z.literal('v3').default('v3') }))
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({
          type: z.string(),
          error: z.object({ code: z.string(), message: z.string() }).exactOptional(),
          auth: z
            .object({
              version: z.string(),
              userid: z.string().exactOptional(),
              user: z.record(z.string(), z.object({})).exactOptional(),
            })
            .exactOptional(),
          room: z
            .object({
              version: z.string(),
              roomid: z.string().exactOptional(),
              properties: z.record(z.string(), z.object({})).exactOptional(),
              permissions: z.array(z.string()).exactOptional(),
              session: z.record(z.string(), z.object({})).exactOptional(),
            })
            .exactOptional(),
        }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
