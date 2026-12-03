import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AchievementResetAllResponseSchema,
  AchievementResetResponseSchema,
  HiddenPlayerListSchema,
  PlayerScoreResetAllResponseSchema,
  PlayerScoreResetResponseSchema,
} from '../components'

export const postGamesV1managementAchievementsReset = os
  .route({
    method: 'POST',
    path: '/games/v1management/achievements/reset',
    tags: ['achievements'],
    description:
      'Resets all achievements for the currently authenticated player for your application. This method is only accessible to whitelisted tester accounts for your application.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(AchievementResetAllResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGamesV1managementAchievementsResetAllForAllPlayers = os
  .route({
    method: 'POST',
    path: '/games/v1management/achievements/resetAllForAllPlayers',
    tags: ['achievements'],
    description:
      'Resets all draft achievements for all players. This method is only available to user accounts for your developer console.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGamesV1managementAchievementsResetMultipleForAllPlayers = os
  .route({
    method: 'POST',
    path: '/games/v1management/achievements/resetMultipleForAllPlayers',
    tags: ['achievements'],
    description:
      'Resets achievements with the given IDs for all players. This method is only available to user accounts for your developer console. Only draft achievements may be reset.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      achievement_ids: z
        .array(z.string())
        .meta({ description: 'The IDs of achievements to reset.' })
        .exactOptional(),
      kind: z
        .string()
        .meta({
          description:
            'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#achievementResetMultipleForAllRequest`.',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGamesV1managementAchievementsAchievementIdReset = os
  .route({
    method: 'POST',
    path: '/games/v1management/achievements/{achievementId}/reset',
    tags: ['achievements'],
    description:
      'Resets the achievement with the given ID for the currently authenticated player. This method is only accessible to whitelisted tester accounts for your application.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      achievementId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(AchievementResetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGamesV1managementAchievementsAchievementIdResetForAllPlayers = os
  .route({
    method: 'POST',
    path: '/games/v1management/achievements/{achievementId}/resetForAllPlayers',
    tags: ['achievements'],
    description:
      'Resets the achievement with the given ID for all players. This method is only available to user accounts for your developer console. Only draft achievements can be reset.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      achievementId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesV1managementApplicationsApplicationIdPlayersHidden = os
  .route({
    method: 'GET',
    path: '/games/v1management/applications/{applicationId}/players/hidden',
    tags: ['applications'],
    description:
      'Get the list of players hidden from the given application. This method is only available to user accounts for your developer console.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      applicationId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(HiddenPlayerListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGamesV1managementApplicationsApplicationIdPlayersHiddenPlayerId = os
  .route({
    method: 'POST',
    path: '/games/v1management/applications/{applicationId}/players/hidden/{playerId}',
    tags: ['players'],
    description:
      "Hide the given player's leaderboard scores from the given application. This method is only available to user accounts for your developer console.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      applicationId: z.string(),
      playerId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGamesV1managementApplicationsApplicationIdPlayersHiddenPlayerId = os
  .route({
    method: 'DELETE',
    path: '/games/v1management/applications/{applicationId}/players/hidden/{playerId}',
    tags: ['players'],
    description:
      "Unhide the given player's leaderboard scores from the given application. This method is only available to user accounts for your developer console.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      applicationId: z.string(),
      playerId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGamesV1managementEventsReset = os
  .route({
    method: 'POST',
    path: '/games/v1management/events/reset',
    tags: ['events'],
    description:
      'Resets all player progress on all events for the currently authenticated player. This method is only accessible to whitelisted tester accounts for your application.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGamesV1managementEventsResetAllForAllPlayers = os
  .route({
    method: 'POST',
    path: '/games/v1management/events/resetAllForAllPlayers',
    tags: ['events'],
    description:
      'Resets all draft events for all players. This method is only available to user accounts for your developer console.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGamesV1managementEventsResetMultipleForAllPlayers = os
  .route({
    method: 'POST',
    path: '/games/v1management/events/resetMultipleForAllPlayers',
    tags: ['events'],
    description:
      'Resets events with the given IDs for all players. This method is only available to user accounts for your developer console. Only draft events may be reset.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      event_ids: z
        .array(z.string())
        .meta({ description: 'The IDs of events to reset.' })
        .exactOptional(),
      kind: z
        .string()
        .meta({
          description:
            'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#eventsResetMultipleForAllRequest`.',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGamesV1managementEventsEventIdReset = os
  .route({
    method: 'POST',
    path: '/games/v1management/events/{eventId}/reset',
    tags: ['events'],
    description:
      'Resets all player progress on the event with the given ID for the currently authenticated player. This method is only accessible to whitelisted tester accounts for your application.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      eventId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGamesV1managementEventsEventIdResetForAllPlayers = os
  .route({
    method: 'POST',
    path: '/games/v1management/events/{eventId}/resetForAllPlayers',
    tags: ['events'],
    description:
      'Resets the event with the given ID for all players. This method is only available to user accounts for your developer console. Only draft events can be reset.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      eventId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGamesV1managementLeaderboardsLeaderboardIdScoresReset = os
  .route({
    method: 'POST',
    path: '/games/v1management/leaderboards/{leaderboardId}/scores/reset',
    tags: ['scores'],
    description:
      'Resets scores for the leaderboard with the given ID for the currently authenticated player. This method is only accessible to whitelisted tester accounts for your application.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      leaderboardId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(PlayerScoreResetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGamesV1managementLeaderboardsLeaderboardIdScoresResetForAllPlayers = os
  .route({
    method: 'POST',
    path: '/games/v1management/leaderboards/{leaderboardId}/scores/resetForAllPlayers',
    tags: ['scores'],
    description:
      'Resets scores for the leaderboard with the given ID for all players. This method is only available to user accounts for your developer console. Only draft leaderboards can be reset.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      leaderboardId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGamesV1managementScoresReset = os
  .route({
    method: 'POST',
    path: '/games/v1management/scores/reset',
    tags: ['scores'],
    description:
      'Resets all scores for all leaderboards for the currently authenticated players. This method is only accessible to whitelisted tester accounts for your application.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(PlayerScoreResetAllResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGamesV1managementScoresResetAllForAllPlayers = os
  .route({
    method: 'POST',
    path: '/games/v1management/scores/resetAllForAllPlayers',
    tags: ['scores'],
    description:
      'Resets scores for all draft leaderboards for all players. This method is only available to user accounts for your developer console.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGamesV1managementScoresResetMultipleForAllPlayers = os
  .route({
    method: 'POST',
    path: '/games/v1management/scores/resetMultipleForAllPlayers',
    tags: ['scores'],
    description:
      'Resets scores for the leaderboards with the given IDs for all players. This method is only available to user accounts for your developer console. Only draft leaderboards may be reset.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      kind: z
        .string()
        .meta({
          description:
            'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#scoresResetMultipleForAllRequest`.',
        })
        .exactOptional(),
      leaderboard_ids: z
        .array(z.string())
        .meta({ description: 'The IDs of leaderboards to reset.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
