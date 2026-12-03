import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          achievementId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AchievementConfigurationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGamesV1configurationAchievementsAchievementId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          achievementId: Schema.String,
          achievementType: Schema.optionalKey(
            Schema.Literals(['ACHIEVEMENT_TYPE_UNSPECIFIED', 'STANDARD', 'INCREMENTAL']).annotate({
              description: 'The type of the achievement.',
            }),
          ),
          draft: Schema.optionalKey(
            AchievementConfigurationDetailSchema.annotate({
              description: 'The draft data of the achievement.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the achievement.' }),
          ),
          initialState: Schema.optionalKey(
            Schema.Literals(['INITIAL_STATE_UNSPECIFIED', 'HIDDEN', 'REVEALED']).annotate({
              description: 'The initial state of the achievement.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#achievementConfiguration`.',
            }),
          ),
          published: Schema.optionalKey(
            AchievementConfigurationDetailSchema.annotate({
              description: 'The read-only published data of the achievement.',
            }),
          ),
          stepsToUnlock: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Steps to unlock. Only applicable to incremental achievements.',
            }),
          ),
          token: Schema.optionalKey(
            Schema.String.annotate({ description: 'The token for this resource.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AchievementConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGamesV1configurationAchievementsAchievementId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          achievementId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesV1configurationApplicationsApplicationIdAchievements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          applicationId: Schema.String,
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AchievementConfigurationListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGamesV1configurationApplicationsApplicationIdAchievements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          applicationId: Schema.String,
          achievementType: Schema.optionalKey(
            Schema.Literals(['ACHIEVEMENT_TYPE_UNSPECIFIED', 'STANDARD', 'INCREMENTAL']).annotate({
              description: 'The type of the achievement.',
            }),
          ),
          draft: Schema.optionalKey(
            AchievementConfigurationDetailSchema.annotate({
              description: 'The draft data of the achievement.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the achievement.' }),
          ),
          initialState: Schema.optionalKey(
            Schema.Literals(['INITIAL_STATE_UNSPECIFIED', 'HIDDEN', 'REVEALED']).annotate({
              description: 'The initial state of the achievement.',
            }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#achievementConfiguration`.',
            }),
          ),
          published: Schema.optionalKey(
            AchievementConfigurationDetailSchema.annotate({
              description: 'The read-only published data of the achievement.',
            }),
          ),
          stepsToUnlock: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Steps to unlock. Only applicable to incremental achievements.',
            }),
          ),
          token: Schema.optionalKey(
            Schema.String.annotate({ description: 'The token for this resource.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AchievementConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesV1configurationApplicationsApplicationIdLeaderboards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          applicationId: Schema.String,
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LeaderboardConfigurationListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGamesV1configurationApplicationsApplicationIdLeaderboards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          applicationId: Schema.String,
          draft: Schema.optionalKey(
            LeaderboardConfigurationDetailSchema.annotate({
              description: 'The draft data of the leaderboard.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the leaderboard.' }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#leaderboardConfiguration`.',
            }),
          ),
          published: Schema.optionalKey(
            LeaderboardConfigurationDetailSchema.annotate({
              description: 'The read-only published data of the leaderboard.',
            }),
          ),
          scoreMax: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Maximum score that can be posted to this leaderboard.',
            }),
          ),
          scoreMin: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Minimum score that can be posted to this leaderboard.',
            }),
          ),
          scoreOrder: Schema.optionalKey(
            Schema.Literals(['SCORE_ORDER_UNSPECIFIED', 'LARGER_IS_BETTER', 'SMALLER_IS_BETTER']),
          ),
          token: Schema.optionalKey(
            Schema.String.annotate({ description: 'The token for this resource.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LeaderboardConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGamesV1configurationLeaderboardsLeaderboardId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          leaderboardId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LeaderboardConfigurationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGamesV1configurationLeaderboardsLeaderboardId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          leaderboardId: Schema.String,
          draft: Schema.optionalKey(
            LeaderboardConfigurationDetailSchema.annotate({
              description: 'The draft data of the leaderboard.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the leaderboard.' }),
          ),
          kind: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#leaderboardConfiguration`.',
            }),
          ),
          published: Schema.optionalKey(
            LeaderboardConfigurationDetailSchema.annotate({
              description: 'The read-only published data of the leaderboard.',
            }),
          ),
          scoreMax: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Maximum score that can be posted to this leaderboard.',
            }),
          ),
          scoreMin: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Minimum score that can be posted to this leaderboard.',
            }),
          ),
          scoreOrder: Schema.optionalKey(
            Schema.Literals(['SCORE_ORDER_UNSPECIFIED', 'LARGER_IS_BETTER', 'SMALLER_IS_BETTER']),
          ),
          token: Schema.optionalKey(
            Schema.String.annotate({ description: 'The token for this resource.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LeaderboardConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGamesV1configurationLeaderboardsLeaderboardId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          leaderboardId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
