import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AchievementDefinitionsListResponseSchema,
  AchievementIncrementResponseSchema,
  AchievementRevealResponseSchema,
  AchievementSetStepsAtLeastResponseSchema,
  AchievementUnlockResponseSchema,
  AchievementUpdateMultipleResponseSchema,
  AchievementUpdateRequestSchema,
  ApplicationSchema,
  ApplicationVerifyResponseSchema,
  CategoryListResponseSchema,
  EndPointSchema,
  EventDefinitionListResponseSchema,
  EventPeriodUpdateSchema,
  EventUpdateResponseSchema,
  GetMultipleApplicationPlayerIdsResponseSchema,
  LeaderboardListResponseSchema,
  LeaderboardSchema,
  LeaderboardScoresSchema,
  MetagameConfigSchema,
  PlayerAchievementListResponseSchema,
  PlayerEventListResponseSchema,
  PlayerLeaderboardScoreListResponseSchema,
  PlayerListResponseSchema,
  PlayerSchema,
  PlayerScoreListResponseSchema,
  PlayerScoreResponseSchema,
  RevisionCheckResponseSchema,
  ScopedPlayerIdsSchema,
  ScoreSubmissionSchema,
  SnapshotListResponseSchema,
  SnapshotSchema,
  StatsResponseSchema,
} from '../components'

export const getGamesV1Achievements = os
  .route({
    method: 'GET',
    path: '/games/v1/achievements',
    tags: ['achievementDefinitions'],
    description: 'Lists all the achievement definitions for your application.',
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
      language: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(AchievementDefinitionsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGamesV1AchievementsUpdateMultiple = os
  .route({
    method: 'POST',
    path: '/games/v1/achievements/updateMultiple',
    tags: ['achievements'],
    description: 'Updates multiple achievements for the currently authenticated player.',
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
            'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementUpdateMultipleRequest`.',
        })
        .exactOptional(),
      updates: z
        .array(AchievementUpdateRequestSchema)
        .meta({ description: 'The individual achievement update requests.' })
        .exactOptional(),
    }),
  )
  .output(AchievementUpdateMultipleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGamesV1AchievementsAchievementIdIncrement = os
  .route({
    method: 'POST',
    path: '/games/v1/achievements/{achievementId}/increment',
    tags: ['achievements'],
    description:
      'Increments the steps of the achievement with the given ID for the currently authenticated player.',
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
      stepsToIncrement: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      requestId: z.string().exactOptional(),
    }),
  )
  .output(AchievementIncrementResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGamesV1AchievementsAchievementIdReveal = os
  .route({
    method: 'POST',
    path: '/games/v1/achievements/{achievementId}/reveal',
    tags: ['achievements'],
    description:
      'Sets the state of the achievement with the given ID to `REVEALED` for the currently authenticated player.',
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
  .output(AchievementRevealResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGamesV1AchievementsAchievementIdSetStepsAtLeast = os
  .route({
    method: 'POST',
    path: '/games/v1/achievements/{achievementId}/setStepsAtLeast',
    tags: ['achievements'],
    description:
      'Sets the steps for the currently authenticated player towards unlocking an achievement. If the steps parameter is less than the current number of steps that the player already gained for the achievement, the achievement is not modified.',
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
      steps: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(AchievementSetStepsAtLeastResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGamesV1AchievementsAchievementIdUnlock = os
  .route({
    method: 'POST',
    path: '/games/v1/achievements/{achievementId}/unlock',
    tags: ['achievements'],
    description: 'Unlocks this achievement for the currently authenticated player.',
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
  .output(AchievementUnlockResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGamesV1ApplicationsGetEndPoint = os
  .route({
    method: 'POST',
    path: '/games/v1/applications/getEndPoint',
    tags: ['applications'],
    description: 'Returns a URL for the requested end point type.',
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
      applicationId: z.string().exactOptional(),
      endPointType: z
        .enum(['END_POINT_TYPE_UNSPECIFIED', 'PROFILE_CREATION', 'PROFILE_SETTINGS'])
        .exactOptional(),
    }),
  )
  .output(EndPointSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGamesV1ApplicationsPlayed = os
  .route({
    method: 'POST',
    path: '/games/v1/applications/played',
    tags: ['applications'],
    description: 'Indicate that the currently authenticated user is playing your application.',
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

export const getGamesV1ApplicationsApplicationId = os
  .route({
    method: 'GET',
    path: '/games/v1/applications/{applicationId}',
    tags: ['applications'],
    description:
      'Retrieves the metadata of the application with the given ID. If the requested application is not available for the specified `platformType`, the returned response will not include any instance data.',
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
      language: z.string().exactOptional(),
      platformType: z
        .enum(['PLATFORM_TYPE_UNSPECIFIED', 'ANDROID', 'IOS', 'WEB_APP'])
        .exactOptional(),
    }),
  )
  .output(ApplicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesV1ApplicationsApplicationIdVerify = os
  .route({
    method: 'GET',
    path: '/games/v1/applications/{applicationId}/verify',
    tags: ['applications'],
    description:
      'Verifies the auth token provided with this request is for the application with the specified ID, and returns the ID of the player it was granted for.',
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
    }),
  )
  .output(ApplicationVerifyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesV1EventDefinitions = os
  .route({
    method: 'GET',
    path: '/games/v1/eventDefinitions',
    tags: ['events'],
    description: 'Returns a list of the event definitions in this application.',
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
      language: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(EventDefinitionListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesV1Events = os
  .route({
    method: 'GET',
    path: '/games/v1/events',
    tags: ['events'],
    description:
      'Returns a list showing the current progress on events in this application for the currently authenticated user.',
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
      language: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(PlayerEventListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGamesV1Events = os
  .route({
    method: 'POST',
    path: '/games/v1/events',
    tags: ['events'],
    description:
      'Records a batch of changes to the number of times events have occurred for the currently authenticated user of this application.',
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
      language: z.string().exactOptional(),
      currentTimeMillis: z
        .string()
        .meta({
          description:
            'The current time when this update was sent, in milliseconds, since 1970 UTC (Unix Epoch).',
        })
        .exactOptional(),
      kind: z
        .string()
        .meta({
          description:
            'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventRecordRequest`.',
        })
        .exactOptional(),
      requestId: z
        .string()
        .meta({ description: 'The request ID used to identify this attempt to record events.' })
        .exactOptional(),
      timePeriods: z
        .array(EventPeriodUpdateSchema)
        .meta({ description: 'A list of the time period updates being made in this request.' })
        .exactOptional(),
    }),
  )
  .output(EventUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesV1Leaderboards = os
  .route({
    method: 'GET',
    path: '/games/v1/leaderboards',
    tags: ['leaderboards'],
    description: 'Lists all the leaderboard metadata for your application.',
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
      language: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(LeaderboardListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGamesV1LeaderboardsScores = os
  .route({
    method: 'POST',
    path: '/games/v1/leaderboards/scores',
    tags: ['scores'],
    description: 'Submits multiple scores to leaderboards.',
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
      language: z.string().exactOptional(),
      kind: z
        .string()
        .meta({
          description:
            'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerScoreSubmissionList`.',
        })
        .exactOptional(),
      scores: z
        .array(ScoreSubmissionSchema)
        .meta({ description: 'The score submissions.' })
        .exactOptional(),
    }),
  )
  .output(PlayerScoreListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesV1LeaderboardsLeaderboardId = os
  .route({
    method: 'GET',
    path: '/games/v1/leaderboards/{leaderboardId}',
    tags: ['leaderboards'],
    description: 'Retrieves the metadata of the leaderboard with the given ID.',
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
      language: z.string().exactOptional(),
    }),
  )
  .output(LeaderboardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGamesV1LeaderboardsLeaderboardIdScores = os
  .route({
    method: 'POST',
    path: '/games/v1/leaderboards/{leaderboardId}/scores',
    tags: ['scores'],
    description: 'Submits a score to the specified leaderboard.',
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
      score: z.string(),
      language: z.string().exactOptional(),
      scoreTag: z.string().exactOptional(),
    }),
  )
  .output(PlayerScoreResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesV1LeaderboardsLeaderboardIdScoresCollection = os
  .route({
    method: 'GET',
    path: '/games/v1/leaderboards/{leaderboardId}/scores/{collection}',
    tags: ['scores'],
    description: 'Lists the scores in a leaderboard, starting from the top.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      leaderboardId: z.string(),
      collection: z.enum(['SCORE_COLLECTION_UNSPECIFIED', 'PUBLIC', 'SOCIAL', 'FRIENDS']),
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
      timeSpan: z.enum(['SCORE_TIME_SPAN_UNSPECIFIED', 'ALL_TIME', 'WEEKLY', 'DAILY']),
      language: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(LeaderboardScoresSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesV1LeaderboardsLeaderboardIdWindowCollection = os
  .route({
    method: 'GET',
    path: '/games/v1/leaderboards/{leaderboardId}/window/{collection}',
    tags: ['scores'],
    description: "Lists the scores in a leaderboard around (and including) a player's score.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      leaderboardId: z.string(),
      collection: z.enum(['SCORE_COLLECTION_UNSPECIFIED', 'PUBLIC', 'SOCIAL', 'FRIENDS']),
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
      timeSpan: z.enum(['SCORE_TIME_SPAN_UNSPECIFIED', 'ALL_TIME', 'WEEKLY', 'DAILY']),
      language: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      resultsAbove: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      returnTopIfAbsent: z.stringbool().exactOptional(),
    }),
  )
  .output(LeaderboardScoresSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesV1MetagameConfig = os
  .route({
    method: 'GET',
    path: '/games/v1/metagameConfig',
    tags: ['metagame'],
    description: 'Return the metagame configuration data for the calling application.',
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
  .output(MetagameConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesV1PlayersMeMultipleApplicationPlayerIds = os
  .route({
    method: 'GET',
    path: '/games/v1/players/me/multipleApplicationPlayerIds',
    tags: ['players'],
    description:
      'Get the application player ids for the currently authenticated player across all requested games by the same developer as the calling application. This will only return ids for players that actually have an id (scoped or otherwise) with that game.',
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
      applicationIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(GetMultipleApplicationPlayerIdsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesV1PlayersMePlayersCollection = os
  .route({
    method: 'GET',
    path: '/games/v1/players/me/players/{collection}',
    tags: ['players'],
    description: 'Get the collection of players for the currently authenticated user.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      collection: z.enum(['CONNECTED', 'VISIBLE', 'FRIENDS_ALL']),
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
      language: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(PlayerListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesV1PlayersMeScopedIds = os
  .route({
    method: 'GET',
    path: '/games/v1/players/me/scopedIds',
    tags: ['players'],
    description: 'Retrieves scoped player identifiers for currently authenticated user.',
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
  .output(ScopedPlayerIdsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesV1PlayersPlayerId = os
  .route({
    method: 'GET',
    path: '/games/v1/players/{playerId}',
    tags: ['players'],
    description:
      'Retrieves the Player resource with the given ID. To retrieve the player for the currently authenticated user, set `playerId` to `me`.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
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
      language: z.string().exactOptional(),
      playerIdConsistencyToken: z.string().exactOptional(),
    }),
  )
  .output(PlayerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesV1PlayersPlayerIdAchievements = os
  .route({
    method: 'GET',
    path: '/games/v1/players/{playerId}/achievements',
    tags: ['achievements'],
    description:
      "Lists the progress for all your application's achievements for the currently authenticated player.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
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
      language: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      state: z.enum(['ALL', 'HIDDEN', 'REVEALED', 'UNLOCKED']).exactOptional(),
    }),
  )
  .output(PlayerAchievementListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesV1PlayersPlayerIdCategoriesCollection = os
  .route({
    method: 'GET',
    path: '/games/v1/players/{playerId}/categories/{collection}',
    tags: ['metagame'],
    description:
      'List play data aggregated per category for the player corresponding to `playerId`.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      playerId: z.string(),
      collection: z.enum(['COLLECTION_UNSPECIFIED', 'ALL']),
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
      language: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(CategoryListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesV1PlayersPlayerIdLeaderboardsLeaderboardIdScoresTimeSpan = os
  .route({
    method: 'GET',
    path: '/games/v1/players/{playerId}/leaderboards/{leaderboardId}/scores/{timeSpan}',
    tags: ['scores'],
    description:
      "Get high scores, and optionally ranks, in leaderboards for the currently authenticated player. For a specific time span, `leaderboardId` can be set to `ALL` to retrieve data for all leaderboards in a given time span. `NOTE: You cannot ask for 'ALL' leaderboards and 'ALL' timeSpans in the same request; only one parameter may be set to 'ALL'.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      playerId: z.string(),
      leaderboardId: z.string(),
      timeSpan: z.enum(['SCORE_TIME_SPAN_UNSPECIFIED', 'ALL', 'ALL_TIME', 'WEEKLY', 'DAILY']),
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
      includeRankType: z
        .enum(['INCLUDE_RANK_TYPE_UNSPECIFIED', 'ALL', 'PUBLIC', 'SOCIAL', 'FRIENDS'])
        .exactOptional(),
      language: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(PlayerLeaderboardScoreListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesV1PlayersPlayerIdSnapshots = os
  .route({
    method: 'GET',
    path: '/games/v1/players/{playerId}/snapshots',
    tags: ['snapshots'],
    description:
      'Retrieves a list of snapshots created by your application for the player corresponding to the player ID.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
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
      language: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(SnapshotListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesV1RevisionsCheck = os
  .route({
    method: 'GET',
    path: '/games/v1/revisions/check',
    tags: ['revisions'],
    description: 'Checks whether the games client is out of date.',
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
      clientRevision: z.string(),
    }),
  )
  .output(RevisionCheckResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesV1SnapshotsSnapshotId = os
  .route({
    method: 'GET',
    path: '/games/v1/snapshots/{snapshotId}',
    tags: ['snapshots'],
    description: 'Retrieves the metadata for a given snapshot ID.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      snapshotId: z.string(),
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
      language: z.string().exactOptional(),
    }),
  )
  .output(SnapshotSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesV1Stats = os
  .route({
    method: 'GET',
    path: '/games/v1/stats',
    tags: ['stats'],
    description:
      'Returns engagement and spend statistics in this application for the currently authenticated user.',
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
  .output(StatsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
