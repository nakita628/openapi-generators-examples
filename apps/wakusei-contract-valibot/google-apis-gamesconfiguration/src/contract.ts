import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AchievementConfigurationDetailSchema,
  AchievementConfigurationListResponseSchema,
  AchievementConfigurationSchema,
  LeaderboardConfigurationDetailSchema,
  LeaderboardConfigurationListResponseSchema,
  LeaderboardConfigurationSchema,
} from './components'

export const contract = {
  getGamesV1configurationAchievementsAchievementId: oc
    .route({
      method: 'GET',
      path: '/games/v1configuration/achievements/{achievementId}',
      tags: ['achievementConfigurations'],
      description: 'Retrieves the metadata of the achievement configuration with the given ID.',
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
    .output(AchievementConfigurationSchema),
  putGamesV1configurationAchievementsAchievementId: oc
    .route({
      method: 'PUT',
      path: '/games/v1configuration/achievements/{achievementId}',
      tags: ['achievementConfigurations'],
      description: 'Update the metadata of the achievement configuration with the given ID.',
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
        achievementType: v.optional(
          v.pipe(
            v.picklist(['ACHIEVEMENT_TYPE_UNSPECIFIED', 'STANDARD', 'INCREMENTAL']),
            v.description('The type of the achievement.'),
          ),
        ),
        draft: v.optional(AchievementConfigurationDetailSchema),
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
        published: v.optional(AchievementConfigurationDetailSchema),
        stepsToUnlock: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Steps to unlock. Only applicable to incremental achievements.'),
          ),
        ),
        token: v.optional(v.pipe(v.string(), v.description('The token for this resource.'))),
      }),
    )
    .output(AchievementConfigurationSchema),
  deleteGamesV1configurationAchievementsAchievementId: oc
    .route({
      method: 'DELETE',
      path: '/games/v1configuration/achievements/{achievementId}',
      tags: ['achievementConfigurations'],
      description: 'Delete the achievement configuration with the given ID.',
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
    ),
  getGamesV1configurationApplicationsApplicationIdAchievements: oc
    .route({
      method: 'GET',
      path: '/games/v1configuration/applications/{applicationId}/achievements',
      tags: ['achievementConfigurations'],
      description: 'Returns a list of the achievement configurations in this application.',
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
    .output(AchievementConfigurationListResponseSchema),
  postGamesV1configurationApplicationsApplicationIdAchievements: oc
    .route({
      method: 'POST',
      path: '/games/v1configuration/applications/{applicationId}/achievements',
      tags: ['achievementConfigurations'],
      description: 'Insert a new achievement configuration in this application.',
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
        achievementType: v.optional(
          v.pipe(
            v.picklist(['ACHIEVEMENT_TYPE_UNSPECIFIED', 'STANDARD', 'INCREMENTAL']),
            v.description('The type of the achievement.'),
          ),
        ),
        draft: v.optional(AchievementConfigurationDetailSchema),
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
        published: v.optional(AchievementConfigurationDetailSchema),
        stepsToUnlock: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Steps to unlock. Only applicable to incremental achievements.'),
          ),
        ),
        token: v.optional(v.pipe(v.string(), v.description('The token for this resource.'))),
      }),
    )
    .output(AchievementConfigurationSchema),
  getGamesV1configurationApplicationsApplicationIdLeaderboards: oc
    .route({
      method: 'GET',
      path: '/games/v1configuration/applications/{applicationId}/leaderboards',
      tags: ['leaderboardConfigurations'],
      description: 'Returns a list of the leaderboard configurations in this application.',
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
    .output(LeaderboardConfigurationListResponseSchema),
  postGamesV1configurationApplicationsApplicationIdLeaderboards: oc
    .route({
      method: 'POST',
      path: '/games/v1configuration/applications/{applicationId}/leaderboards',
      tags: ['leaderboardConfigurations'],
      description: 'Insert a new leaderboard configuration in this application.',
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
        draft: v.optional(LeaderboardConfigurationDetailSchema),
        id: v.optional(v.pipe(v.string(), v.description('The ID of the leaderboard.'))),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#leaderboardConfiguration`.',
            ),
          ),
        ),
        published: v.optional(LeaderboardConfigurationDetailSchema),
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
    .output(LeaderboardConfigurationSchema),
  getGamesV1configurationLeaderboardsLeaderboardId: oc
    .route({
      method: 'GET',
      path: '/games/v1configuration/leaderboards/{leaderboardId}',
      tags: ['leaderboardConfigurations'],
      description: 'Retrieves the metadata of the leaderboard configuration with the given ID.',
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
      }),
    )
    .output(LeaderboardConfigurationSchema),
  putGamesV1configurationLeaderboardsLeaderboardId: oc
    .route({
      method: 'PUT',
      path: '/games/v1configuration/leaderboards/{leaderboardId}',
      tags: ['leaderboardConfigurations'],
      description: 'Update the metadata of the leaderboard configuration with the given ID.',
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
        draft: v.optional(LeaderboardConfigurationDetailSchema),
        id: v.optional(v.pipe(v.string(), v.description('The ID of the leaderboard.'))),
        kind: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Uniquely identifies the type of this resource. Value is always the fixed string `gamesConfiguration#leaderboardConfiguration`.',
            ),
          ),
        ),
        published: v.optional(LeaderboardConfigurationDetailSchema),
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
    .output(LeaderboardConfigurationSchema),
  deleteGamesV1configurationLeaderboardsLeaderboardId: oc
    .route({
      method: 'DELETE',
      path: '/games/v1configuration/leaderboards/{leaderboardId}',
      tags: ['leaderboardConfigurations'],
      description: 'Delete the leaderboard configuration with the given ID.',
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
      }),
    ),
}
