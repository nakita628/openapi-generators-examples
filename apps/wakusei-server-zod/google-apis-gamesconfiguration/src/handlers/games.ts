import { os } from '@orpc/server'
import * as z from 'zod'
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
      achievementType: z
        .enum(['ACHIEVEMENT_TYPE_UNSPECIFIED', 'STANDARD', 'INCREMENTAL'])
        .meta({ description: 'The type of the achievement.' })
        .exactOptional(),
      draft: AchievementConfigurationDetailSchema.exactOptional(),
      id: z.string().meta({ description: 'The ID of the achievement.' }).exactOptional(),
      initialState: z
        .enum(['INITIAL_STATE_UNSPECIFIED', 'HIDDEN', 'REVEALED'])
        .meta({ description: 'The initial state of the achievement.' })
        .exactOptional(),
      kind: z
        .string()
        .meta({
          description:
            'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#achievementConfiguration`.',
        })
        .exactOptional(),
      published: AchievementConfigurationDetailSchema.exactOptional(),
      stepsToUnlock: z
        .int32()
        .meta({ description: 'Steps to unlock. Only applicable to incremental achievements.' })
        .exactOptional(),
      token: z.string().meta({ description: 'The token for this resource.' }).exactOptional(),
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

export const getGamesV1configurationApplicationsApplicationIdAchievements = os
  .route({
    method: 'GET',
    path: '/games/v1configuration/applications/{applicationId}/achievements',
    tags: ['achievementConfigurations'],
    description: 'Returns a list of the achievement configurations in this application.',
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
      achievementType: z
        .enum(['ACHIEVEMENT_TYPE_UNSPECIFIED', 'STANDARD', 'INCREMENTAL'])
        .meta({ description: 'The type of the achievement.' })
        .exactOptional(),
      draft: AchievementConfigurationDetailSchema.exactOptional(),
      id: z.string().meta({ description: 'The ID of the achievement.' }).exactOptional(),
      initialState: z
        .enum(['INITIAL_STATE_UNSPECIFIED', 'HIDDEN', 'REVEALED'])
        .meta({ description: 'The initial state of the achievement.' })
        .exactOptional(),
      kind: z
        .string()
        .meta({
          description:
            'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#achievementConfiguration`.',
        })
        .exactOptional(),
      published: AchievementConfigurationDetailSchema.exactOptional(),
      stepsToUnlock: z
        .int32()
        .meta({ description: 'Steps to unlock. Only applicable to incremental achievements.' })
        .exactOptional(),
      token: z.string().meta({ description: 'The token for this resource.' }).exactOptional(),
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
      draft: LeaderboardConfigurationDetailSchema.exactOptional(),
      id: z.string().meta({ description: 'The ID of the leaderboard.' }).exactOptional(),
      kind: z
        .string()
        .meta({
          description:
            'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#leaderboardConfiguration`.',
        })
        .exactOptional(),
      published: LeaderboardConfigurationDetailSchema.exactOptional(),
      scoreMax: z
        .string()
        .meta({ description: 'Maximum score that can be posted to this leaderboard.' })
        .exactOptional(),
      scoreMin: z
        .string()
        .meta({ description: 'Minimum score that can be posted to this leaderboard.' })
        .exactOptional(),
      scoreOrder: z
        .enum(['SCORE_ORDER_UNSPECIFIED', 'LARGER_IS_BETTER', 'SMALLER_IS_BETTER'])
        .exactOptional(),
      token: z.string().meta({ description: 'The token for this resource.' }).exactOptional(),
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
      draft: LeaderboardConfigurationDetailSchema.exactOptional(),
      id: z.string().meta({ description: 'The ID of the leaderboard.' }).exactOptional(),
      kind: z
        .string()
        .meta({
          description:
            'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#leaderboardConfiguration`.',
        })
        .exactOptional(),
      published: LeaderboardConfigurationDetailSchema.exactOptional(),
      scoreMax: z
        .string()
        .meta({ description: 'Maximum score that can be posted to this leaderboard.' })
        .exactOptional(),
      scoreMin: z
        .string()
        .meta({ description: 'Minimum score that can be posted to this leaderboard.' })
        .exactOptional(),
      scoreOrder: z
        .enum(['SCORE_ORDER_UNSPECIFIED', 'LARGER_IS_BETTER', 'SMALLER_IS_BETTER'])
        .exactOptional(),
      token: z.string().meta({ description: 'The token for this resource.' }).exactOptional(),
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
