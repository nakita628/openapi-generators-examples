import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AchievementConfigurationDetailSchema,
  AchievementConfigurationListResponseSchema,
  AchievementConfigurationSchema,
  LeaderboardConfigurationDetailSchema,
  LeaderboardConfigurationListResponseSchema,
  LeaderboardConfigurationSchema,
} from '../components'

const t = initTRPC.create()

export const gamesRouter = t.router({
  getGamesV1configurationAchievementsAchievementId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        achievementId: z.string(),
      }),
    )
    .output(AchievementConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGamesV1configurationAchievementsAchievementId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        achievementId: z.string(),
        achievementType: z
          .enum(['ACHIEVEMENT_TYPE_UNSPECIFIED', 'STANDARD', 'INCREMENTAL'])
          .meta({ description: 'The type of the achievement.' })
          .exactOptional(),
        draft: AchievementConfigurationDetailSchema.meta({
          description: 'The draft data of the achievement.',
        }).exactOptional(),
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
        published: AchievementConfigurationDetailSchema.meta({
          description: 'The read-only published data of the achievement.',
        }).exactOptional(),
        stepsToUnlock: z
          .int32()
          .meta({ description: 'Steps to unlock. Only applicable to incremental achievements.' })
          .exactOptional(),
        token: z.string().meta({ description: 'The token for this resource.' }).exactOptional(),
      }),
    )
    .output(AchievementConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGamesV1configurationAchievementsAchievementId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        achievementId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesV1configurationApplicationsApplicationIdAchievements: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        applicationId: z.string(),
        maxResults: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(AchievementConfigurationListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGamesV1configurationApplicationsApplicationIdAchievements: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        applicationId: z.string(),
        achievementType: z
          .enum(['ACHIEVEMENT_TYPE_UNSPECIFIED', 'STANDARD', 'INCREMENTAL'])
          .meta({ description: 'The type of the achievement.' })
          .exactOptional(),
        draft: AchievementConfigurationDetailSchema.meta({
          description: 'The draft data of the achievement.',
        }).exactOptional(),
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
        published: AchievementConfigurationDetailSchema.meta({
          description: 'The read-only published data of the achievement.',
        }).exactOptional(),
        stepsToUnlock: z
          .int32()
          .meta({ description: 'Steps to unlock. Only applicable to incremental achievements.' })
          .exactOptional(),
        token: z.string().meta({ description: 'The token for this resource.' }).exactOptional(),
      }),
    )
    .output(AchievementConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesV1configurationApplicationsApplicationIdLeaderboards: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        applicationId: z.string(),
        maxResults: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(LeaderboardConfigurationListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGamesV1configurationApplicationsApplicationIdLeaderboards: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        applicationId: z.string(),
        draft: LeaderboardConfigurationDetailSchema.meta({
          description: 'The draft data of the leaderboard.',
        }).exactOptional(),
        id: z.string().meta({ description: 'The ID of the leaderboard.' }).exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#leaderboardConfiguration`.',
          })
          .exactOptional(),
        published: LeaderboardConfigurationDetailSchema.meta({
          description: 'The read-only published data of the leaderboard.',
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesV1configurationLeaderboardsLeaderboardId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        leaderboardId: z.string(),
      }),
    )
    .output(LeaderboardConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGamesV1configurationLeaderboardsLeaderboardId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        leaderboardId: z.string(),
        draft: LeaderboardConfigurationDetailSchema.meta({
          description: 'The draft data of the leaderboard.',
        }).exactOptional(),
        id: z.string().meta({ description: 'The ID of the leaderboard.' }).exactOptional(),
        kind: z
          .string()
          .meta({
            description:
              'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#leaderboardConfiguration`.',
          })
          .exactOptional(),
        published: LeaderboardConfigurationDetailSchema.meta({
          description: 'The read-only published data of the leaderboard.',
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGamesV1configurationLeaderboardsLeaderboardId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        leaderboardId: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
