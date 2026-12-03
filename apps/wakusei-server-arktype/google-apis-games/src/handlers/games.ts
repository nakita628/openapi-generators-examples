import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'language?': type('string'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'kind?': type('string').describe(
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#achievementUpdateMultipleRequest`.',
      ),
      'updates?': type(AchievementUpdateRequestSchema)
        .array()
        .describe('The individual achievement update requests.'),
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
    type({
      achievementId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      stepsToIncrement: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'requestId?': type('string'),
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
    type({
      achievementId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      achievementId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      steps: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      achievementId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'applicationId?': type('string'),
      'endPointType?': type(
        "'END_POINT_TYPE_UNSPECIFIED' | 'PROFILE_CREATION' | 'PROFILE_SETTINGS'",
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      applicationId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'language?': type('string'),
      'platformType?': type("'PLATFORM_TYPE_UNSPECIFIED' | 'ANDROID' | 'IOS' | 'WEB_APP'"),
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
    type({
      applicationId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'language?': type('string'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'language?': type('string'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'language?': type('string'),
      'currentTimeMillis?': type('string').describe(
        'The current time when this update was sent, in milliseconds, since 1970 UTC (Unix Epoch).',
      ),
      'kind?': type('string').describe(
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#eventRecordRequest`.',
      ),
      'requestId?': type('string').describe(
        'The request ID used to identify this attempt to record events.',
      ),
      'timePeriods?': type(EventPeriodUpdateSchema)
        .array()
        .describe('A list of the time period updates being made in this request.'),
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'language?': type('string'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'language?': type('string'),
      'kind?': type('string').describe(
        'Uniquely identifies the type of this resource. Value is always the fixed string `games#playerScoreSubmissionList`.',
      ),
      'scores?': type(ScoreSubmissionSchema).array().describe('The score submissions.'),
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
    type({
      leaderboardId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'language?': type('string'),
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
    type({
      leaderboardId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      score: type('string'),
      'language?': type('string'),
      'scoreTag?': type('string'),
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
    type({
      leaderboardId: type('string'),
      collection: type("'SCORE_COLLECTION_UNSPECIFIED' | 'PUBLIC' | 'SOCIAL' | 'FRIENDS'"),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      timeSpan: type("'SCORE_TIME_SPAN_UNSPECIFIED' | 'ALL_TIME' | 'WEEKLY' | 'DAILY'"),
      'language?': type('string'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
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
    type({
      leaderboardId: type('string'),
      collection: type("'SCORE_COLLECTION_UNSPECIFIED' | 'PUBLIC' | 'SOCIAL' | 'FRIENDS'"),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      timeSpan: type("'SCORE_TIME_SPAN_UNSPECIFIED' | 'ALL_TIME' | 'WEEKLY' | 'DAILY'"),
      'language?': type('string'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'resultsAbove?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'returnTopIfAbsent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'applicationIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
    type({
      collection: type("'CONNECTED' | 'VISIBLE' | 'FRIENDS_ALL'"),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'language?': type('string'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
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
    type({
      playerId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'language?': type('string'),
      'playerIdConsistencyToken?': type('string'),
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
    type({
      playerId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'language?': type('string'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'state?': type("'ALL' | 'HIDDEN' | 'REVEALED' | 'UNLOCKED'"),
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
    type({
      playerId: type('string'),
      collection: type("'COLLECTION_UNSPECIFIED' | 'ALL'"),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'language?': type('string'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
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
    type({
      playerId: type('string'),
      leaderboardId: type('string'),
      timeSpan: type("'SCORE_TIME_SPAN_UNSPECIFIED' | 'ALL' | 'ALL_TIME' | 'WEEKLY' | 'DAILY'"),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'includeRankType?': type(
        "'INCLUDE_RANK_TYPE_UNSPECIFIED' | 'ALL' | 'PUBLIC' | 'SOCIAL' | 'FRIENDS'",
      ),
      'language?': type('string'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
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
    type({
      playerId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'language?': type('string'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      clientRevision: type('string'),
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
    type({
      snapshotId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'language?': type('string'),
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
    type({
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(StatsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
