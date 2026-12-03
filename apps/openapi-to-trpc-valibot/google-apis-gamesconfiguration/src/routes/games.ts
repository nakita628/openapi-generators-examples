import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        achievementId: v.string(),
      }),
    )
    .output(AchievementConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGamesV1configurationAchievementsAchievementId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        achievementId: v.string(),
        achievementType: v.optional(
          v.pipe(
            v.picklist(['ACHIEVEMENT_TYPE_UNSPECIFIED', 'STANDARD', 'INCREMENTAL']),
            v.description('The type of the achievement.'),
          ),
        ),
        draft: v.optional(
          v.pipe(
            AchievementConfigurationDetailSchema,
            v.description('The draft data of the achievement.'),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('The ID of the achievement.'))),
        initialState: v.optional(
          v.pipe(
            v.picklist(['INITIAL_STATE_UNSPECIFIED', 'HIDDEN', 'REVEALED']),
            v.description('The initial state of the achievement.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#achievementConfiguration`.',
            ),
          ),
        ),
        published: v.optional(
          v.pipe(
            AchievementConfigurationDetailSchema,
            v.description('The read-only published data of the achievement.'),
          ),
        ),
        stepsToUnlock: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Steps to unlock. Only applicable to incremental achievements.'),
          ),
        ),
        token: v.optional(v.pipe(v.string(), v.description('The token for this resource.'))),
      }),
    )
    .output(AchievementConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGamesV1configurationAchievementsAchievementId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        achievementId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesV1configurationApplicationsApplicationIdAchievements: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        applicationId: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(AchievementConfigurationListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGamesV1configurationApplicationsApplicationIdAchievements: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        applicationId: v.string(),
        achievementType: v.optional(
          v.pipe(
            v.picklist(['ACHIEVEMENT_TYPE_UNSPECIFIED', 'STANDARD', 'INCREMENTAL']),
            v.description('The type of the achievement.'),
          ),
        ),
        draft: v.optional(
          v.pipe(
            AchievementConfigurationDetailSchema,
            v.description('The draft data of the achievement.'),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('The ID of the achievement.'))),
        initialState: v.optional(
          v.pipe(
            v.picklist(['INITIAL_STATE_UNSPECIFIED', 'HIDDEN', 'REVEALED']),
            v.description('The initial state of the achievement.'),
          ),
        ),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#achievementConfiguration`.',
            ),
          ),
        ),
        published: v.optional(
          v.pipe(
            AchievementConfigurationDetailSchema,
            v.description('The read-only published data of the achievement.'),
          ),
        ),
        stepsToUnlock: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Steps to unlock. Only applicable to incremental achievements.'),
          ),
        ),
        token: v.optional(v.pipe(v.string(), v.description('The token for this resource.'))),
      }),
    )
    .output(AchievementConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesV1configurationApplicationsApplicationIdLeaderboards: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        applicationId: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(LeaderboardConfigurationListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGamesV1configurationApplicationsApplicationIdLeaderboards: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        applicationId: v.string(),
        draft: v.optional(
          v.pipe(
            LeaderboardConfigurationDetailSchema,
            v.description('The draft data of the leaderboard.'),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('The ID of the leaderboard.'))),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#leaderboardConfiguration`.',
            ),
          ),
        ),
        published: v.optional(
          v.pipe(
            LeaderboardConfigurationDetailSchema,
            v.description('The read-only published data of the leaderboard.'),
          ),
        ),
        scoreMax: v.optional(
          v.pipe(
            v.string(),
            v.description('Maximum score that can be posted to this leaderboard.'),
          ),
        ),
        scoreMin: v.optional(
          v.pipe(
            v.string(),
            v.description('Minimum score that can be posted to this leaderboard.'),
          ),
        ),
        scoreOrder: v.optional(
          v.picklist(['SCORE_ORDER_UNSPECIFIED', 'LARGER_IS_BETTER', 'SMALLER_IS_BETTER']),
        ),
        token: v.optional(v.pipe(v.string(), v.description('The token for this resource.'))),
      }),
    )
    .output(LeaderboardConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesV1configurationLeaderboardsLeaderboardId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        leaderboardId: v.string(),
      }),
    )
    .output(LeaderboardConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGamesV1configurationLeaderboardsLeaderboardId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        leaderboardId: v.string(),
        draft: v.optional(
          v.pipe(
            LeaderboardConfigurationDetailSchema,
            v.description('The draft data of the leaderboard.'),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.description('The ID of the leaderboard.'))),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#leaderboardConfiguration`.',
            ),
          ),
        ),
        published: v.optional(
          v.pipe(
            LeaderboardConfigurationDetailSchema,
            v.description('The read-only published data of the leaderboard.'),
          ),
        ),
        scoreMax: v.optional(
          v.pipe(
            v.string(),
            v.description('Maximum score that can be posted to this leaderboard.'),
          ),
        ),
        scoreMin: v.optional(
          v.pipe(
            v.string(),
            v.description('Minimum score that can be posted to this leaderboard.'),
          ),
        ),
        scoreOrder: v.optional(
          v.picklist(['SCORE_ORDER_UNSPECIFIED', 'LARGER_IS_BETTER', 'SMALLER_IS_BETTER']),
        ),
        token: v.optional(v.pipe(v.string(), v.description('The token for this resource.'))),
      }),
    )
    .output(LeaderboardConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGamesV1configurationLeaderboardsLeaderboardId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        leaderboardId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
