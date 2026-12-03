import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      language: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      pageToken: v.optional(v.string()),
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
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      kind: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementUpdateMultipleRequest`.',
          ),
        ),
      ),
      updates: v.optional(
        v.pipe(
          v.array(AchievementUpdateRequestSchema),
          v.description('The individual achievement update requests.'),
        ),
      ),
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
    v.object({
      achievementId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      stepsToIncrement: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      requestId: v.optional(v.string()),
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
    v.object({
      achievementId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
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
    v.object({
      achievementId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      steps: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      achievementId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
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
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      applicationId: v.optional(v.string()),
      endPointType: v.optional(
        v.picklist(['END_POINT_TYPE_UNSPECIFIED', 'PROFILE_CREATION', 'PROFILE_SETTINGS']),
      ),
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
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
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
    v.object({
      applicationId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      language: v.optional(v.string()),
      platformType: v.optional(
        v.picklist(['PLATFORM_TYPE_UNSPECIFIED', 'ANDROID', 'IOS', 'WEB_APP']),
      ),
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
    v.object({
      applicationId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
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
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      language: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      pageToken: v.optional(v.string()),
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
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      language: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      pageToken: v.optional(v.string()),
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
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      language: v.optional(v.string()),
      currentTimeMillis: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The current time when this update was sent, in milliseconds, since 1970 UTC (Unix Epoch).',
          ),
        ),
      ),
      kind: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventRecordRequest`.',
          ),
        ),
      ),
      requestId: v.optional(
        v.pipe(
          v.string(),
          v.description('The request ID used to identify this attempt to record events.'),
        ),
      ),
      timePeriods: v.optional(
        v.pipe(
          v.array(EventPeriodUpdateSchema),
          v.description('A list of the time period updates being made in this request.'),
        ),
      ),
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
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      language: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      pageToken: v.optional(v.string()),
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
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      language: v.optional(v.string()),
      kind: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerScoreSubmissionList`.',
          ),
        ),
      ),
      scores: v.optional(
        v.pipe(v.array(ScoreSubmissionSchema), v.description('The score submissions.')),
      ),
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
    v.object({
      leaderboardId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      language: v.optional(v.string()),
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
    v.object({
      leaderboardId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      score: v.string(),
      language: v.optional(v.string()),
      scoreTag: v.optional(v.string()),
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
    v.object({
      leaderboardId: v.string(),
      collection: v.picklist(['SCORE_COLLECTION_UNSPECIFIED', 'PUBLIC', 'SOCIAL', 'FRIENDS']),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      timeSpan: v.picklist(['SCORE_TIME_SPAN_UNSPECIFIED', 'ALL_TIME', 'WEEKLY', 'DAILY']),
      language: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      pageToken: v.optional(v.string()),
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
    v.object({
      leaderboardId: v.string(),
      collection: v.picklist(['SCORE_COLLECTION_UNSPECIFIED', 'PUBLIC', 'SOCIAL', 'FRIENDS']),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      timeSpan: v.picklist(['SCORE_TIME_SPAN_UNSPECIFIED', 'ALL_TIME', 'WEEKLY', 'DAILY']),
      language: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      pageToken: v.optional(v.string()),
      resultsAbove: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      returnTopIfAbsent: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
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
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      applicationIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
    v.object({
      collection: v.picklist(['CONNECTED', 'VISIBLE', 'FRIENDS_ALL']),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      language: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      pageToken: v.optional(v.string()),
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
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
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
    v.object({
      playerId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      language: v.optional(v.string()),
      playerIdConsistencyToken: v.optional(v.string()),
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
    v.object({
      playerId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      language: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      pageToken: v.optional(v.string()),
      state: v.optional(v.picklist(['ALL', 'HIDDEN', 'REVEALED', 'UNLOCKED'])),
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
    v.object({
      playerId: v.string(),
      collection: v.picklist(['COLLECTION_UNSPECIFIED', 'ALL']),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      language: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      pageToken: v.optional(v.string()),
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
    v.object({
      playerId: v.string(),
      leaderboardId: v.string(),
      timeSpan: v.picklist(['SCORE_TIME_SPAN_UNSPECIFIED', 'ALL', 'ALL_TIME', 'WEEKLY', 'DAILY']),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      includeRankType: v.optional(
        v.picklist(['INCLUDE_RANK_TYPE_UNSPECIFIED', 'ALL', 'PUBLIC', 'SOCIAL', 'FRIENDS']),
      ),
      language: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      pageToken: v.optional(v.string()),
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
    v.object({
      playerId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      language: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      pageToken: v.optional(v.string()),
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
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      clientRevision: v.string(),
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
    v.object({
      snapshotId: v.string(),
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
      language: v.optional(v.string()),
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
    v.object({
      '$.xgafv': v.optional(v.picklist(['1', '2'])),
      access_token: v.optional(v.string()),
      alt: v.optional(v.picklist(['json', 'media', 'proto'])),
      callback: v.optional(v.string()),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      upload_protocol: v.optional(v.string()),
      uploadType: v.optional(v.string()),
    }),
  )
  .output(StatsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
