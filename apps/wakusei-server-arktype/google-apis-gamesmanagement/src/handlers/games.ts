import { os } from '@orpc/server'
import { type } from 'arktype'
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
      'achievement_ids?': type('string[]').describe('The IDs of achievements to reset.'),
      'kind?': type('string').describe(
        'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#achievementResetMultipleForAllRequest`.',
      ),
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
    type({
      applicationId: type('string'),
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
    type({
      applicationId: type('string'),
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
      'event_ids?': type('string[]').describe('The IDs of events to reset.'),
      'kind?': type('string').describe(
        'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#eventsResetMultipleForAllRequest`.',
      ),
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
    type({
      eventId: type('string'),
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
    type({
      eventId: type('string'),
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
        'Uniquely identifies the type of this resource. Value is always the fixed string `gamesManagement#scoresResetMultipleForAllRequest`.',
      ),
      'leaderboard_ids?': type('string[]').describe('The IDs of leaderboards to reset.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
