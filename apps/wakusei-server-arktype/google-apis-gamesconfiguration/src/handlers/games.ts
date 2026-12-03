import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AchievementConfigurationDetailSchema,
  AchievementConfigurationListResponseSchema,
  AchievementConfigurationSchema,
  LeaderboardConfigurationDetailSchema,
  LeaderboardConfigurationListResponseSchema,
  LeaderboardConfigurationSchema,
} from '../components'

export const getGamesV1configurationAchievementsAchievementId = os
  .route({
    method: 'GET',
    path: '/games/v1configuration/achievements/{achievementId}',
    tags: ['achievementConfigurations'],
    description: 'Retrieves the metadata of the achievement configuration with the given ID.',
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
  .output(AchievementConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGamesV1configurationAchievementsAchievementId = os
  .route({
    method: 'PUT',
    path: '/games/v1configuration/achievements/{achievementId}',
    tags: ['achievementConfigurations'],
    description: 'Update the metadata of the achievement configuration with the given ID.',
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
      'achievementType?': type(
        "'ACHIEVEMENT_TYPE_UNSPECIFIED' | 'STANDARD' | 'INCREMENTAL'",
      ).describe('The type of the achievement.'),
      'draft?': AchievementConfigurationDetailSchema,
      'id?': type('string').describe('The ID of the achievement.'),
      'initialState?': type("'INITIAL_STATE_UNSPECIFIED' | 'HIDDEN' | 'REVEALED'").describe(
        'The initial state of the achievement.',
      ),
      'kind?': type('string').describe(
        'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#achievementConfiguration`.',
      ),
      'published?': AchievementConfigurationDetailSchema,
      'stepsToUnlock?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Steps to unlock. Only applicable to incremental achievements.'),
      'token?': type('string').describe('The token for this resource.'),
    }),
  )
  .output(AchievementConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGamesV1configurationAchievementsAchievementId = os
  .route({
    method: 'DELETE',
    path: '/games/v1configuration/achievements/{achievementId}',
    tags: ['achievementConfigurations'],
    description: 'Delete the achievement configuration with the given ID.',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesV1configurationApplicationsApplicationIdAchievements = os
  .route({
    method: 'GET',
    path: '/games/v1configuration/applications/{applicationId}/achievements',
    tags: ['achievementConfigurations'],
    description: 'Returns a list of the achievement configurations in this application.',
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
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(AchievementConfigurationListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGamesV1configurationApplicationsApplicationIdAchievements = os
  .route({
    method: 'POST',
    path: '/games/v1configuration/applications/{applicationId}/achievements',
    tags: ['achievementConfigurations'],
    description: 'Insert a new achievement configuration in this application.',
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
      'achievementType?': type(
        "'ACHIEVEMENT_TYPE_UNSPECIFIED' | 'STANDARD' | 'INCREMENTAL'",
      ).describe('The type of the achievement.'),
      'draft?': AchievementConfigurationDetailSchema,
      'id?': type('string').describe('The ID of the achievement.'),
      'initialState?': type("'INITIAL_STATE_UNSPECIFIED' | 'HIDDEN' | 'REVEALED'").describe(
        'The initial state of the achievement.',
      ),
      'kind?': type('string').describe(
        'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#achievementConfiguration`.',
      ),
      'published?': AchievementConfigurationDetailSchema,
      'stepsToUnlock?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Steps to unlock. Only applicable to incremental achievements.'),
      'token?': type('string').describe('The token for this resource.'),
    }),
  )
  .output(AchievementConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesV1configurationApplicationsApplicationIdLeaderboards = os
  .route({
    method: 'GET',
    path: '/games/v1configuration/applications/{applicationId}/leaderboards',
    tags: ['leaderboardConfigurations'],
    description: 'Returns a list of the leaderboard configurations in this application.',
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
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
    }),
  )
  .output(LeaderboardConfigurationListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGamesV1configurationApplicationsApplicationIdLeaderboards = os
  .route({
    method: 'POST',
    path: '/games/v1configuration/applications/{applicationId}/leaderboards',
    tags: ['leaderboardConfigurations'],
    description: 'Insert a new leaderboard configuration in this application.',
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
      'draft?': LeaderboardConfigurationDetailSchema,
      'id?': type('string').describe('The ID of the leaderboard.'),
      'kind?': type('string').describe(
        'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#leaderboardConfiguration`.',
      ),
      'published?': LeaderboardConfigurationDetailSchema,
      'scoreMax?': type('string').describe('Maximum score that can be posted to this leaderboard.'),
      'scoreMin?': type('string').describe('Minimum score that can be posted to this leaderboard.'),
      'scoreOrder?': type("'SCORE_ORDER_UNSPECIFIED' | 'LARGER_IS_BETTER' | 'SMALLER_IS_BETTER'"),
      'token?': type('string').describe('The token for this resource.'),
    }),
  )
  .output(LeaderboardConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesV1configurationLeaderboardsLeaderboardId = os
  .route({
    method: 'GET',
    path: '/games/v1configuration/leaderboards/{leaderboardId}',
    tags: ['leaderboardConfigurations'],
    description: 'Retrieves the metadata of the leaderboard configuration with the given ID.',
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
    }),
  )
  .output(LeaderboardConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGamesV1configurationLeaderboardsLeaderboardId = os
  .route({
    method: 'PUT',
    path: '/games/v1configuration/leaderboards/{leaderboardId}',
    tags: ['leaderboardConfigurations'],
    description: 'Update the metadata of the leaderboard configuration with the given ID.',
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
      'draft?': LeaderboardConfigurationDetailSchema,
      'id?': type('string').describe('The ID of the leaderboard.'),
      'kind?': type('string').describe(
        'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#leaderboardConfiguration`.',
      ),
      'published?': LeaderboardConfigurationDetailSchema,
      'scoreMax?': type('string').describe('Maximum score that can be posted to this leaderboard.'),
      'scoreMin?': type('string').describe('Minimum score that can be posted to this leaderboard.'),
      'scoreOrder?': type("'SCORE_ORDER_UNSPECIFIED' | 'LARGER_IS_BETTER' | 'SMALLER_IS_BETTER'"),
      'token?': type('string').describe('The token for this resource.'),
    }),
  )
  .output(LeaderboardConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGamesV1configurationLeaderboardsLeaderboardId = os
  .route({
    method: 'DELETE',
    path: '/games/v1configuration/leaderboards/{leaderboardId}',
    tags: ['leaderboardConfigurations'],
    description: 'Delete the leaderboard configuration with the given ID.',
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
