import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AddBlockedTermResponseSchema,
  AddSuspiciousStatusToChatUserResponseSchema,
  BanUserResponseSchema,
  CheckAutoModStatusResponseSchema,
  CheckUserSubscriptionResponseSchema,
  CreateChannelStreamScheduleSegmentResponseSchema,
  CreateClipFromVODResponseSchema,
  CreateClipResponseSchema,
  CreateConduitsBodySchema,
  CreateConduitsResponseSchema,
  CreateCustomRewardsResponseSchema,
  CreateEventSubSubscriptionBodySchema,
  CreateEventSubSubscriptionResponseSchema,
  CreateExtensionSecretResponseSchema,
  CreateGuestStarSessionResponseSchema,
  CreatePollBodySchema,
  CreatePollResponseSchema,
  CreatePredictionBodySchema,
  CreatePredictionResponseSchema,
  CreateStreamMarkerBodySchema,
  CreateStreamMarkerResponseSchema,
  DeleteVideosResponseSchema,
  EndGuestStarSessionResponseSchema,
  EndPollBodySchema,
  EndPollResponseSchema,
  EndPredictionBodySchema,
  EndPredictionResponseSchema,
  GetAdScheduleResponseSchema,
  GetAllStreamTagsResponseSchema,
  GetAuthorizationByUserResponseSchema,
  GetAutoModSettingsResponseSchema,
  GetBannedUsersResponseSchema,
  GetBitsLeaderboardResponseSchema,
  GetBlockedTermsResponseSchema,
  GetBroadcasterSubscriptionsResponseSchema,
  GetChannelChatBadgesResponseSchema,
  GetChannelEditorsResponseSchema,
  GetChannelEmotesResponseSchema,
  GetChannelFollowersResponseSchema,
  GetChannelGuestStarSettingsResponseSchema,
  GetChannelInformationResponseSchema,
  GetChannelStreamScheduleResponseSchema,
  GetChannelTeamsResponseSchema,
  GetCharityCampaignDonationsResponseSchema,
  GetCharityCampaignResponseSchema,
  GetChatSettingsResponseSchema,
  GetChattersResponseSchema,
  GetCheermotesResponseSchema,
  GetClipsDownloadResponseSchema,
  GetClipsResponseSchema,
  GetConduitShardsResponseSchema,
  GetConduitsResponseSchema,
  GetContentClassificationLabelsResponseSchema,
  GetCreatorGoalsResponseSchema,
  GetCustomPowerUpResponseSchema,
  GetCustomRewardRedemptionResponseSchema,
  GetCustomRewardResponseSchema,
  GetDropsEntitlementsResponseSchema,
  GetEmoteSetsResponseSchema,
  GetEventSubSubscriptionsResponseSchema,
  GetExtensionAnalyticsResponseSchema,
  GetExtensionBitsProductsResponseSchema,
  GetExtensionConfigurationSegmentResponseSchema,
  GetExtensionLiveChannelsResponseSchema,
  GetExtensionSecretsResponseSchema,
  GetExtensionTransactionsResponseSchema,
  GetExtensionsResponseSchema,
  GetFollowedChannelsResponseSchema,
  GetFollowedStreamsResponseSchema,
  GetGameAnalyticsResponseSchema,
  GetGamesResponseSchema,
  GetGlobalChatBadgesResponseSchema,
  GetGlobalEmotesResponseSchema,
  GetGuestStarInvitesResponseSchema,
  GetGuestStarSessionResponseSchema,
  GetHypeTrainStatusResponseSchema,
  GetModeratedChannelsResponseSchema,
  GetModeratorsResponseSchema,
  GetPinnedChatMessageResponseSchema,
  GetPollsResponseSchema,
  GetPredictionsResponseSchema,
  GetReleasedExtensionsResponseSchema,
  GetSharedChatSessionResponseSchema,
  GetShieldModeStatusResponseSchema,
  GetStreamKeyResponseSchema,
  GetStreamMarkersResponseSchema,
  GetStreamTagsResponseSchema,
  GetStreamsResponseSchema,
  GetTeamsResponseSchema,
  GetTopGamesResponseSchema,
  GetUnbanRequestsResponseSchema,
  GetUserActiveExtensionsResponseSchema,
  GetUserBlockListResponseSchema,
  GetUserChatColorResponseSchema,
  GetUserEmotesResponseSchema,
  GetUserExtensionsResponseSchema,
  GetUsersResponseSchema,
  GetVIPsResponseSchema,
  GetVideosResponseSchema,
  ManageHeldAutoModMessagesBodySchema,
  RemoveSuspiciousStatusFromChatUserResponseSchema,
  ResolveUnbanRequestsResponseSchema,
  SearchCategoriesResponseSchema,
  SearchChannelsResponseSchema,
  SendChatMessageBodySchema,
  SendChatMessageResponseSchema,
  SendExtensionPubSubMessageBodySchema,
  SetExtensionConfigurationSegmentBodySchema,
  SnoozeNextAdResponseSchema,
  StartARaidResponseSchema,
  StartCommercialBodySchema,
  StartCommercialResponseSchema,
  UpdateAutoModSettingsResponseSchema,
  UpdateChannelStreamScheduleSegmentResponseSchema,
  UpdateChatSettingsResponseSchema,
  UpdateConduitShardsBodySchema,
  UpdateConduitShardsResponseSchema,
  UpdateConduitsBodySchema,
  UpdateConduitsResponseSchema,
  UpdateCustomRewardResponseSchema,
  UpdateDropsEntitlementsBodySchema,
  UpdateDropsEntitlementsResponseSchema,
  UpdateExtensionBitsProductBodySchema,
  UpdateExtensionBitsProductResponseSchema,
  UpdateRedemptionStatusResponseSchema,
  UpdateShieldModeStatusResponseSchema,
  UpdateUserExtensionsBodySchema,
  UpdateUserExtensionsResponseSchema,
  UpdateUserResponseSchema,
  WarnChatUserResponseSchema,
} from './components'

export const contract = {
  postChannelsCommercial: oc
    .route({
      method: 'POST',
      path: '/channels/commercial',
      tags: ['Ads'],
      summary: 'Starts a commercial on the specified channel.',
      description:
        'Starts a commercial on the specified channel.\n\n**NOTE**: Only partners and affiliates may run commercials and they must be streaming live at the time.\n\n**NOTE**: Only the broadcaster may start a commercial; the broadcaster’s editors and moderators may not start commercials on behalf of the broadcaster.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:edit:commercial** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **channel:edit:commercial** scope for the user represented by the `broadcaster_id` query parameter.',
      successDescription: 'Successfully started the commercial.',
    })
    .input(StartCommercialBodySchema)
    .output(StartCommercialResponseSchema),
  getChannelsAds: oc
    .route({
      method: 'GET',
      path: '/channels/ads',
      tags: ['Ads'],
      summary: 'Returns ad schedule related information.',
      description:
        'This endpoint returns ad schedule related information, including snooze, when the last ad was run, when the next ad is scheduled, and if the channel is currently in pre-roll free time. Note that a new ad cannot be run until 8 minutes after running a previous ad.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:ads** scope. The user ID associated with the token must match the `broadcaster_id` in the query parameter.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **channel:read:ads** scope for the user represented by the `broadcaster_id` query parameter.',
      successDescription: 'Returns the ad schedule information for the channel.',
    })
    .input(v.object({ broadcaster_id: v.string() }))
    .output(GetAdScheduleResponseSchema),
  postChannelsAdsScheduleSnooze: oc
    .route({
      method: 'POST',
      path: '/channels/ads/schedule/snooze',
      tags: ['Ads'],
      summary: 'Pushes back the timestamp of the upcoming automatic mid-roll ad by 5 minutes.',
      description:
        'If available, pushes back the timestamp of the upcoming automatic mid-roll ad by 5 minutes. This endpoint duplicates the snooze functionality in the creator dashboard’s Ads Manager.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:ads** scope. The user ID associated with the token must match the `broadcaster_id` in the query parameter.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **channel:manage:ads** scope for the user represented by the `broadcaster_id` query parameter.',
      successDescription:
        'User’s next ad is successfully snoozed. Their _snooze\\_count_ is decremented and _snooze\\_refresh\\_time_ and _next\\_ad\\_at_ are both updated.',
    })
    .input(v.object({ broadcaster_id: v.string() }))
    .output(SnoozeNextAdResponseSchema),
  getAnalyticsExtensions: oc
    .route({
      method: 'GET',
      path: '/analytics/extensions',
      tags: ['Analytics'],
      summary: 'Gets an analytics report for one or more extensions.',
      description:
        'Gets an analytics report for one or more extensions. The response contains the URLs used to download the reports (CSV files). [Learn More](https://dev.twitch.tv/docs/insights)\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **analytics:read:extensions** scope.',
      successDescription: "Successfully retrieved the broadcaster's analytics reports.",
    })
    .input(
      v.object({
        extension_id: v.optional(v.string()),
        type: v.optional(v.literal('overview_v2')),
        started_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        ended_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        after: v.optional(v.string()),
      }),
    )
    .output(GetExtensionAnalyticsResponseSchema),
  getAnalyticsGames: oc
    .route({
      method: 'GET',
      path: '/analytics/games',
      tags: ['Analytics'],
      summary: 'Gets an analytics report for one or more games.',
      description:
        'Gets an analytics report for one or more games. The response contains the URLs used to download the reports (CSV files). [Learn more](https://dev.twitch.tv/docs/insights)\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **analytics:read:games** scope.',
      successDescription: 'Successfully retrieved the broadcaster’s analytics reports.',
    })
    .input(
      v.object({
        game_id: v.optional(v.string()),
        type: v.optional(v.literal('overview_v2')),
        started_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        ended_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        after: v.optional(v.string()),
      }),
    )
    .output(GetGameAnalyticsResponseSchema),
  getBitsLeaderboard: oc
    .route({
      method: 'GET',
      path: '/bits/leaderboard',
      tags: ['Bits'],
      summary: 'Gets the Bits leaderboard for the authenticated broadcaster.',
      description:
        'Gets the Bits leaderboard for the authenticated broadcaster.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **bits:read** scope.',
      successDescription: 'Successfully retrieved the broadcaster’s Bits leaderboard.',
    })
    .input(
      v.object({
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        period: v.optional(v.picklist(['day', 'week', 'month', 'year', 'all'])),
        started_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        user_id: v.optional(v.string()),
      }),
    )
    .output(GetBitsLeaderboardResponseSchema),
  getBitsCheermotes: oc
    .route({
      method: 'GET',
      path: '/bits/cheermotes',
      tags: ['Bits'],
      summary: 'Gets a list of Cheermotes that users can use to cheer Bits.',
      description:
        'Gets a list of Cheermotes that users can use to cheer Bits in any Bits-enabled channel’s chat room. Cheermotes are animated emotes that viewers can assign Bits to.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      successDescription: 'Successfully retrieved the Cheermotes.',
    })
    .input(v.object({ broadcaster_id: v.optional(v.string()) }))
    .output(GetCheermotesResponseSchema),
  getBitsCustomPowerUps: oc
    .route({
      method: 'GET',
      path: '/bits/custom_power_ups',
      tags: ['Bits'],
      summary: 'NEW Gets a list of custom Power-ups that the specified broadcaster created.',
      description:
        'NEW Gets a list of custom Power-ups that the specified broadcaster created.\n\n**NOTE**: A channel may offer a maximum of 50 custom Power-ups, which includes both enabled and disabled Power-ups.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **bits:read** scope.',
      successDescription: 'Successfully retrieved the broadcaster’s list of custom Power-ups.',
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(GetCustomPowerUpResponseSchema),
  getExtensionsTransactions: oc
    .route({
      method: 'GET',
      path: '/extensions/transactions',
      tags: ['Bits'],
      summary: 'Gets an extension’s list of transactions.',
      description:
        'Gets an extension’s list of transactions. A transaction records the exchange of a currency (for example, Bits) for a digital product.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens).',
      successDescription: 'Successfully retrieved the list of transactions.',
    })
    .input(
      v.object({
        extension_id: v.string(),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        after: v.optional(v.string()),
      }),
    )
    .output(GetExtensionTransactionsResponseSchema),
  getChannels: oc
    .route({
      method: 'GET',
      path: '/channels',
      tags: ['Channels'],
      summary: 'Gets information about one or more channels.',
      description:
        'Gets information about one or more channels.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      successDescription: 'Successfully retrieved the list of channels.',
    })
    .input(
      v.object({
        broadcaster_id: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    )
    .output(GetChannelInformationResponseSchema),
  patchChannels: oc
    .route({
      method: 'PATCH',
      path: '/channels',
      tags: ['Channels'],
      summary: 'Updates a channel’s properties.',
      description:
        'Updates a channel’s properties.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:broadcast** scope.\n\n__Request Body:__\n\nAll fields are optional, but you must specify at least one field.',
      successStatus: 204,
      successDescription:
        'Successfully updated the channel’s properties.\n\n__Examples__\n\n_Request:_\n\n```bash\ncurl -X PATCH \'https://api.twitch.tv/helix/channels?broadcaster_id=41245072\' \\\n-H \'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx\' \\\n-H \'Client-Id: wbmytr93xzw8zbg0p1izqyzzc5mbiz\' \\\n-H \'Content-Type: application/json\' \\\n--data-raw \'{"game_id":"33214", "title":"there are helicopters in the game? REASON TO PLAY FORTNITE found", "broadcaster_language":"en", "tags":["LevelingUp"]}\'\n```\n\nSet CCLs for a Channel\n\n```bash\ncurl -X PATCH\n\'https://api.twitch.tv/helix/channels?broadcaster_id=41245072\' \\\n-H \'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx\' \\\n-H \'Client-Id: wbmytr93xzw8zbg0p1izqyzzc5mbiz\' \\\n-H \'Content-Type: application/json\' \\\n--data-raw \'{ \n    "game_id": "SomeGameID",\n    "content_classification_labels": [\n       {"id": "Gambling", "is_enabled": true}, \n       {"id": "DrugsIntoxication", "is_enabled": false}  \n     ],\n    "is_branded_content": true\n}\'\n```',
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        game_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the game that the user plays. The game is not updated if the ID isn’t a game ID that Twitch recognizes. To unset this field, use “0” or “” (an empty string).',
            ),
          ),
        ),
        broadcaster_language: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user’s preferred language. Set the value to an ISO 639-1 two-letter language code (for example, _en_ for English). Set to “other” if the user’s preferred language is not a Twitch supported language. The language isn’t updated if the language code isn’t a Twitch supported language.',
            ),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The title of the user’s stream. You may not set this field to an empty string.',
            ),
          ),
        ),
        delay: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The number of seconds you want your broadcast buffered before streaming it live. The delay helps ensure fairness during competitive play. Only users with Partner status may set this field. The maximum delay is 900 seconds (15 minutes).',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A list of channel-defined tags to apply to the channel. To remove all tags from the channel, set tags to an empty array. Tags help identify the content that the channel streams. [Learn More](https://help.twitch.tv/s/article/guide-to-tags)  \n  \nA channel may specify a maximum of 10 tags. Each tag is limited to a maximum of 25 characters and may not be an empty string or contain spaces or special characters.',
            ),
          ),
        ),
        content_classification_labels: v.optional(
          v.pipe(
            v.array(
              v.object({
                id: v.pipe(
                  v.picklist([
                    'DebatedSocialIssuesAndPolitics',
                    'DrugsIntoxication',
                    'SexualThemes',
                    'ViolentGraphic',
                    'Gambling',
                    'ProfanityVulgarity',
                  ]),
                  v.description(
                    'ID of the [Content Classification Labels](https://help.twitch.tv/s/article/content-classification-labels) that must be added/removed from the channel. Can be one of the following values:  \n  \n* DebatedSocialIssuesAndPolitics\n* DrugsIntoxication\n* SexualThemes\n* ViolentGraphic\n* Gambling\n* ProfanityVulgarity',
                  ),
                ),
                is_enabled: v.pipe(
                  v.boolean(),
                  v.description(
                    'Boolean flag indicating whether the label should be enabled (true) or disabled for the channel.',
                  ),
                ),
              }),
            ),
            v.description(
              'List of labels that should be set as the Channel’s CCLs.  \n**Note:** To clear CCLs for a channel, set all `is_enabled` for all possible CCLs to `false`',
            ),
          ),
        ),
        is_branded_content: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Boolean flag indicating if the channel has branded content.'),
          ),
        ),
      }),
    ),
  getChannelsEditors: oc
    .route({
      method: 'GET',
      path: '/channels/editors',
      tags: ['Channels'],
      summary: 'Gets the broadcaster’s list editors.',
      description:
        'Gets the broadcaster’s list editors.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:editors** scope.',
      successDescription: "Successfully retrieved the broadcaster's list of editors.",
    })
    .input(v.object({ broadcaster_id: v.string() }))
    .output(GetChannelEditorsResponseSchema),
  getChannelsFollowed: oc
    .route({
      method: 'GET',
      path: '/channels/followed',
      tags: ['Channels'],
      summary:
        'Gets a list of broadcasters that the specified user follows. You can also use this endpoint to see whether a user follows a specific broadcaster.',
      description:
        'Gets a list of broadcasters that the specified user follows. You can also use this endpoint to see whether a user follows a specific broadcaster.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:read:follows** scope.',
      successDescription: "Successfully retrieved the broadcaster's list of followers.",
    })
    .input(
      v.object({
        user_id: v.string(),
        broadcaster_id: v.optional(v.string()),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        after: v.optional(v.string()),
      }),
    )
    .output(GetFollowedChannelsResponseSchema),
  getChannelsFollowers: oc
    .route({
      method: 'GET',
      path: '/channels/followers',
      tags: ['Channels'],
      summary:
        'Gets a list of users that follow the specified broadcaster. You can also use this endpoint to see whether a specific user follows the broadcaster.',
      description:
        'Gets a list of users that follow the specified broadcaster. You can also use this endpoint to see whether a specific user follows the broadcaster.\n\n__Authorization:__\n\n* Requires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:read:followers** scope.\n* The ID in the broadcaster\\_id query parameter must match the user ID in the access token or the user ID in the access token must be a moderator for the specified broadcaster.\n\nThis endpoint will return specific follower information only if both of the above are true. If a scope is not provided or the user isn’t the broadcaster or a moderator for the specified channel, only the total follower count will be included in the response.',
      successDescription: 'Successfully retrieved the broadcaster’s list of followers.',
    })
    .input(
      v.object({
        user_id: v.optional(v.string()),
        broadcaster_id: v.string(),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        after: v.optional(v.string()),
      }),
    )
    .output(GetChannelFollowersResponseSchema),
  getChannelPointsCustomRewards: oc
    .route({
      method: 'GET',
      path: '/channel_points/custom_rewards',
      tags: ['Channel Points'],
      summary: 'Gets a list of custom rewards that the specified broadcaster created.',
      description:
        'Gets a list of custom rewards that the specified broadcaster created.\n\n**NOTE**: A channel may offer a maximum of 50 rewards, which includes both enabled and disabled rewards.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:redemptions** or **channel:manage:redemptions** scope.',
      successDescription: 'Successfully retrieved the broadcaster’s list of custom rewards.',
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        only_manageable_rewards: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(GetCustomRewardResponseSchema),
  postChannelPointsCustomRewards: oc
    .route({
      method: 'POST',
      path: '/channel_points/custom_rewards',
      tags: ['Channel Points'],
      summary: 'Creates a Custom Reward in the broadcaster’s channel.',
      description:
        'Creates a Custom Reward in the broadcaster’s channel. The maximum number of custom rewards per channel is 50, which includes both enabled and disabled rewards.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:redemptions** scope.',
      successDescription: 'Successfully created the custom reward.',
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        title: v.pipe(
          v.string(),
          v.description(
            'The custom reward’s title. The title may contain a maximum of 45 characters and it must be unique amongst all of the broadcaster’s custom rewards.',
          ),
        ),
        cost: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The cost of the reward, in Channel Points. The minimum is 1 point.'),
        ),
        prompt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The prompt shown to the viewer when they redeem the reward. Specify a prompt if `is_user_input_required` is **true**. The prompt is limited to a maximum of 200 characters.',
            ),
          ),
        ),
        is_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that determines whether the reward is enabled. Viewers see only enabled rewards. The default is **true**.',
            ),
          ),
        ),
        background_color: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color to use for the reward. Specify the color using Hex format (for example, #9147FF).',
            ),
          ),
        ),
        is_user_input_required: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that determines whether the user needs to enter information when redeeming the reward. See the `prompt` field. The default is **false**.',
            ),
          ),
        ),
        is_max_per_stream_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that determines whether to limit the maximum number of redemptions allowed per live stream (see the `max_per_stream` field). The default is **false**.',
            ),
          ),
        ),
        max_per_stream: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The maximum number of redemptions allowed per live stream. Applied only if `is_max_per_stream_enabled` is **true**. The minimum value is 1.',
            ),
          ),
        ),
        is_max_per_user_per_stream_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that determines whether to limit the maximum number of redemptions allowed per user per stream (see the `max_per_user_per_stream` field). The default is **false**.',
            ),
          ),
        ),
        max_per_user_per_stream: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The maximum number of redemptions allowed per user per stream. Applied only if `is_max_per_user_per_stream_enabled` is **true**. The minimum value is 1.',
            ),
          ),
        ),
        is_global_cooldown_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that determines whether to apply a cooldown period between redemptions (see the `global_cooldown_seconds` field for the duration of the cooldown period). The default is **false**.',
            ),
          ),
        ),
        global_cooldown_seconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The cooldown period, in seconds. Applied only if the `is_global_cooldown_enabled` field is **true**. The minimum value is 1; however, the minimum value is 60 for it to be shown in the Twitch UX.',
            ),
          ),
        ),
        should_redemptions_skip_request_queue: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that determines whether redemptions should be set to FULFILLED status immediately when a reward is redeemed. If **false**, status is set to UNFULFILLED and follows the normal request queue process. The default is **false**.',
            ),
          ),
        ),
      }),
    )
    .output(CreateCustomRewardsResponseSchema),
  deleteChannelPointsCustomRewards: oc
    .route({
      method: 'DELETE',
      path: '/channel_points/custom_rewards',
      tags: ['Channel Points'],
      summary: 'Deletes a custom reward that the broadcaster created.',
      description:
        'Deletes a custom reward that the broadcaster created.\n\nThe app used to create the reward is the only app that may delete it. If the reward’s redemption status is UNFULFILLED at the time the reward is deleted, its redemption status is marked as FULFILLED.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:redemptions** scope.',
      successStatus: 204,
      successDescription:
        "Successfully deleted the custom reward.\n\n__Examples__\n\n_Request:_\n\nDeletes the specified custom reward.\n\n```bash\ncurl -X DELETE 'https://api.twitch.tv/helix/channel_points/custom_rewards?broadcaster_id=274637212&id=b045196d-9ce7-4a27-a9b9-279ed341ab28' \\\n-H 'Client-Id: gx2pv4208cff0ig9ou7nk3riccffxt' \\\n-H 'Authorization: Bearer vjxv3i0l4zxru966wsnwji51tmpkj2'\n```",
    })
    .input(v.object({ broadcaster_id: v.string(), id: v.string() })),
  patchChannelPointsCustomRewards: oc
    .route({
      method: 'PATCH',
      path: '/channel_points/custom_rewards',
      tags: ['Channel Points'],
      summary: 'Updates a custom reward.',
      description:
        'Updates a custom reward. The app used to create the reward is the only app that may update the reward.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:redemptions** scope.\n\n__Request Body:__\n\nThe body of the request should contain only the fields you’re updating.',
      successDescription: 'Successfully updated the custom reward.',
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        id: v.string(),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The reward’s title. The title may contain a maximum of 45 characters and it must be unique amongst all of the broadcaster’s custom rewards.',
            ),
          ),
        ),
        prompt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The prompt shown to the viewer when they redeem the reward. Specify a prompt if `is_user_input_required` is **true**. The prompt is limited to a maximum of 200 characters.',
            ),
          ),
        ),
        cost: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The cost of the reward, in channel points. The minimum is 1 point.'),
          ),
        ),
        background_color: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The background color to use for the reward. Specify the color using Hex format (for example, \\\\#00E5CB).',
            ),
          ),
        ),
        is_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that indicates whether the reward is enabled. Set to **true** to enable the reward. Viewers see only enabled rewards.',
            ),
          ),
        ),
        is_user_input_required: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that determines whether users must enter information to redeem the reward. Set to **true** if user input is required. See the `prompt` field.',
            ),
          ),
        ),
        is_max_per_stream_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that determines whether to limit the maximum number of redemptions allowed per live stream (see the `max_per_stream` field). Set to **true** to limit redemptions.',
            ),
          ),
        ),
        max_per_stream: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The maximum number of redemptions allowed per live stream. Applied only if `is_max_per_stream_enabled` is **true**. The minimum value is 1.',
            ),
          ),
        ),
        is_max_per_user_per_stream_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that determines whether to limit the maximum number of redemptions allowed per user per stream (see `max_per_user_per_stream`). The minimum value is 1\\. Set to **true** to limit redemptions.',
            ),
          ),
        ),
        max_per_user_per_stream: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The maximum number of redemptions allowed per user per stream. Applied only if `is_max_per_user_per_stream_enabled` is **true**.',
            ),
          ),
        ),
        is_global_cooldown_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that determines whether to apply a cooldown period between redemptions. Set to **true** to apply a cooldown period. For the duration of the cooldown period, see `global_cooldown_seconds`.',
            ),
          ),
        ),
        global_cooldown_seconds: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The cooldown period, in seconds. Applied only if `is_global_cooldown_enabled` is **true**. The minimum value is 1; however, for it to be shown in the Twitch UX, the minimum value is 60.',
            ),
          ),
        ),
        is_paused: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that determines whether to pause the reward. Set to **true** to pause the reward. Viewers can’t redeem paused rewards..',
            ),
          ),
        ),
        should_redemptions_skip_request_queue: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that determines whether redemptions should be set to FULFILLED status immediately when a reward is redeemed. If **false**, status is set to UNFULFILLED and follows the normal request queue process.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateCustomRewardResponseSchema),
  getChannelPointsCustomRewardsRedemptions: oc
    .route({
      method: 'GET',
      path: '/channel_points/custom_rewards/redemptions',
      tags: ['Channel Points'],
      summary: 'Gets a list of redemptions for a custom reward.',
      description:
        'Gets a list of redemptions for the specified custom reward. The app used to create the reward is the only app that may get the redemptions.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:redemptions** or **channel:manage:redemptions** scope.',
      successDescription: 'Successfully retrieved the list of redeemed custom rewards.',
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        reward_id: v.string(),
        status: v.optional(v.picklist(['CANCELED', 'FULFILLED', 'UNFULFILLED'])),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        sort: v.optional(v.picklist(['OLDEST', 'NEWEST'])),
        after: v.optional(v.string()),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(GetCustomRewardRedemptionResponseSchema),
  patchChannelPointsCustomRewardsRedemptions: oc
    .route({
      method: 'PATCH',
      path: '/channel_points/custom_rewards/redemptions',
      tags: ['Channel Points'],
      summary: 'Updates a redemption’s status.',
      description:
        'Updates a redemption’s status. You may update a redemption only if its status is UNFULFILLED. The app used to create the reward is the only app that may update the redemption.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:redemptions** scope.',
      successDescription: 'Successfully updated the redemption’s status.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        broadcaster_id: v.string(),
        reward_id: v.string(),
        status: v.pipe(
          v.picklist(['CANCELED', 'FULFILLED']),
          v.description(
            'The status to set the redemption to. Possible values are:  \n  \n* CANCELED\n* FULFILLED\n  \nSetting the status to CANCELED refunds the user’s channel points.',
          ),
        ),
      }),
    )
    .output(UpdateRedemptionStatusResponseSchema),
  getCharityCampaigns: oc
    .route({
      method: 'GET',
      path: '/charity/campaigns',
      tags: ['Charity'],
      summary: 'Gets information about the broadcaster’s active charity campaign.',
      description:
        'Gets information about the charity campaign that a broadcaster is running. For example, the campaign’s fundraising goal and the current amount of donations.\n\nTo receive events when progress is made towards the campaign’s goal or the broadcaster changes the fundraising goal, subscribe to the [channel.charity\\_campaign.progress](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#channelcharity%5Fcampaignprogress) subscription type.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:charity** scope.',
      successDescription:
        'Successfully retrieved information about the broadcaster’s active charity campaign.',
    })
    .input(v.object({ broadcaster_id: v.string() }))
    .output(GetCharityCampaignResponseSchema),
  getCharityDonations: oc
    .route({
      method: 'GET',
      path: '/charity/donations',
      tags: ['Charity'],
      summary:
        'Gets the list of donations that users have made to the broadcaster’s active charity campaign.',
      description:
        'Gets the list of donations that users have made to the broadcaster’s active charity campaign.\n\nTo receive events as donations occur, subscribe to the [channel.charity\\_campaign.donate](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#channelcharity%5Fcampaigndonate) subscription type.\n\n__Authorization:__\n\nRequires a user access token that includes the **channel:read:charity** scope.',
      successDescription:
        'Successfully retrieved the list of donations that users contributed to the broadcaster’s charity campaign.',
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        after: v.optional(v.string()),
      }),
    )
    .output(GetCharityCampaignDonationsResponseSchema),
  getChatChatters: oc
    .route({
      method: 'GET',
      path: '/chat/chatters',
      tags: ['Chat'],
      summary: 'Gets the list of users that are connected to the broadcaster’s chat session.',
      description:
        'Gets the list of users that are connected to the broadcaster’s chat session.\n\n**NOTE**: There is a delay between when users join and leave a chat and when the list is updated accordingly.\n\nTo determine whether a user is a moderator or VIP, use the [Get Moderators](https://dev.twitch.tv/docs/api/reference#get-moderators) and [Get VIPs](https://dev.twitch.tv/docs/api/reference#get-vips) endpoints. You can check the roles of up to 100 users.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:read:chatters** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:read:chatters** scope for the user represented by the `moderator_id` query parameter.',
      successDescription: 'Successfully retrieved the broadcaster’s list of chatters.',
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        after: v.optional(v.string()),
      }),
    )
    .output(GetChattersResponseSchema),
  getChatEmotes: oc
    .route({
      method: 'GET',
      path: '/chat/emotes',
      tags: ['Chat'],
      summary: 'Gets the broadcaster’s list of custom emotes.',
      description:
        'Gets the broadcaster’s list of custom emotes. Broadcasters create these custom emotes for users who subscribe to or follow the channel or cheer Bits in the channel’s chat window. [Learn More](https://dev.twitch.tv/docs/irc/emotes)\n\nFor information about the custom emotes, see [subscriber emotes](https://help.twitch.tv/s/article/subscriber-emote-guide), [Bits tier emotes](https://help.twitch.tv/s/article/custom-bit-badges-guide?language=bg#slots), and [follower emotes](https://blog.twitch.tv/en/2021/06/04/kicking-off-10-years-with-our-biggest-emote-update-ever/).\n\n**NOTE:** With the exception of custom follower emotes, users may use custom emotes in any Twitch chat.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      successDescription: "Successfully retrieved broadcaster's list of custom emotes.",
    })
    .input(v.object({ broadcaster_id: v.string() }))
    .output(GetChannelEmotesResponseSchema),
  getChatEmotesGlobal: oc
    .route({
      method: 'GET',
      path: '/chat/emotes/global',
      tags: ['Chat'],
      summary: 'Gets all global emotes.',
      description:
        'Gets the list of [global emotes](https://www.twitch.tv/creatorcamp/en/learn-the-basics/emotes/). Global emotes are Twitch-created emotes that users can use in any Twitch chat.\n\n[Learn More](https://dev.twitch.tv/docs/irc/emotes)\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).\n\n__Request Query Parameters:__\n\nNone',
      successDescription: "Successfully retrieved Twitch's list of global emotes.",
    })
    .output(GetGlobalEmotesResponseSchema),
  getChatEmotesSet: oc
    .route({
      method: 'GET',
      path: '/chat/emotes/set',
      tags: ['Chat'],
      summary: 'Gets emotes for one or more specified emote sets.',
      description:
        'Gets emotes for one or more specified emote sets.\n\nAn emote set groups emotes that have a similar context. For example, Twitch places all the subscriber emotes that a broadcaster uploads for their channel in the same emote set.\n\n[Learn More](https://dev.twitch.tv/docs/irc/emotes)\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      successDescription: 'Successfully retrieved the emotes for the specified emote sets.',
    })
    .input(
      v.object({
        emote_set_id: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    )
    .output(GetEmoteSetsResponseSchema),
  getChatBadges: oc
    .route({
      method: 'GET',
      path: '/chat/badges',
      tags: ['Chat'],
      summary: 'Gets the broadcaster’s list of custom chat badges.',
      description:
        'Gets the broadcaster’s list of custom chat badges. The list is empty if the broadcaster hasn’t created custom chat badges. For information about custom badges, see [subscriber badges](https://help.twitch.tv/s/article/subscriber-badge-guide) and [Bits badges](https://help.twitch.tv/s/article/custom-bit-badges-guide).\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      successDescription: 'Successfully retrieved the broadcaster’s custom chat badges.',
    })
    .input(v.object({ broadcaster_id: v.string() }))
    .output(GetChannelChatBadgesResponseSchema),
  getChatBadgesGlobal: oc
    .route({
      method: 'GET',
      path: '/chat/badges/global',
      tags: ['Chat'],
      summary: 'Gets Twitch’s list of chat badges.',
      description:
        'Gets Twitch’s list of chat badges, which users may use in any channel’s chat room. For information about chat badges, see [Twitch Chat Badges Guide](https://help.twitch.tv/s/article/twitch-chat-badges-guide).\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).\n\n__Request Query Parameters:__\n\nNone',
      successDescription: 'Successfully retrieved the list of global chat badges.',
    })
    .output(GetGlobalChatBadgesResponseSchema),
  getChatSettings: oc
    .route({
      method: 'GET',
      path: '/chat/settings',
      tags: ['Chat'],
      summary: 'Gets the broadcaster’s chat settings.',
      description:
        'Gets the broadcaster’s chat settings.\n\nFor an overview of chat settings, see [Chat Commands for Broadcasters and Moderators](https://help.twitch.tv/s/article/chat-commands#AllMods) and [Moderator Preferences](https://help.twitch.tv/s/article/setting-up-moderation-for-your-twitch-channel#modpreferences).\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      successDescription: 'Successfully retrieved the broadcaster’s chat settings.',
    })
    .input(v.object({ broadcaster_id: v.string(), moderator_id: v.optional(v.string()) }))
    .output(GetChatSettingsResponseSchema),
  patchChatSettings: oc
    .route({
      method: 'PATCH',
      path: '/chat/settings',
      tags: ['Chat'],
      summary: 'Updates the broadcaster’s chat settings.',
      description:
        'Updates the broadcaster’s chat settings.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:chat\\_settings** scope. The user ID associated with the token must match the `moderator_id` in the query parameter.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:manage:chat\\_settings** scope for the user represented by the `moderator_id` query parameter.\n\n__Request Body:__\n\nAll fields are optional. Specify only those fields that you want to update.\n\nTo set the `slow_mode_wait_time` or `follower_mode_duration` field to its default value, set the corresponding `slow_mode` or `follower_mode` field to **true** (and don’t include the `slow_mode_wait_time` or `follower_mode_duration` field).\n\nTo set the `slow_mode_wait_time`, `follower_mode_duration`, or `non_moderator_chat_delay_duration` field’s value, you must set the corresponding `slow_mode`, `follower_mode`, or `non_moderator_chat_delay` field to **true**.\n\nTo remove the `slow_mode_wait_time`, `follower_mode_duration`, or `non_moderator_chat_delay_duration` field’s value, set the corresponding `slow_mode`, `follower_mode`, or `non_moderator_chat_delay` field to **false** (and don’t include the `slow_mode_wait_time`, `follower_mode_duration`, or `non_moderator_chat_delay_duration` field).',
      successDescription: 'Successfully updated the broadcaster’s chat settings.',
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        emote_mode: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that determines whether chat messages must contain only emotes.  \n  \nSet to **true** if only emotes are allowed; otherwise, **false**. The default is **false**.',
            ),
          ),
        ),
        follower_mode: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that determines whether the broadcaster restricts the chat room to followers only.  \n  \nSet to **true** if the broadcaster restricts the chat room to followers only; otherwise, **false**. The default is **true**.  \n  \nTo specify how long users must follow the broadcaster before being able to participate in the chat room, see the `follower_mode_duration` field.',
            ),
          ),
        ),
        follower_mode_duration: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The length of time, in minutes, that users must follow the broadcaster before being able to participate in the chat room. Set only if `follower_mode` is **true**. Possible values are: 0 (no restriction) through 129600 (3 months). The default is 0.',
            ),
          ),
        ),
        non_moderator_chat_delay: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that determines whether the broadcaster adds a short delay before chat messages appear in the chat room. This gives chat moderators and bots a chance to remove them before viewers can see the message.  \n  \nSet to **true** if the broadcaster applies a delay; otherwise, **false**. The default is **false**.  \n  \nTo specify the length of the delay, see the `non_moderator_chat_delay_duration` field.',
            ),
          ),
        ),
        non_moderator_chat_delay_duration: v.optional(
          v.pipe(
            v.union([v.literal(2), v.literal(4), v.literal(6)]),
            v.description(
              'The amount of time, in seconds, that messages are delayed before appearing in chat. Set only if `non_moderator_chat_delay` is **true**. Possible values are:  \n  \n* 2 — 2 second delay (recommended)\n* 4 — 4 second delay\n* 6 — 6 second delay',
            ),
          ),
        ),
        slow_mode: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that determines whether the broadcaster limits how often users in the chat room are allowed to send messages. Set to **true** if the broadcaster applies a wait period between messages; otherwise, **false**. The default is **false**.  \n  \nTo specify the delay, see the `slow_mode_wait_time` field.',
            ),
          ),
        ),
        slow_mode_wait_time: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The amount of time, in seconds, that users must wait between sending messages. Set only if `slow_mode` is **true**.  \n  \nPossible values are: 3 (3 second delay) through 120 (2 minute delay). The default is 30 seconds.',
            ),
          ),
        ),
        subscriber_mode: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that determines whether only users that subscribe to the broadcaster’s channel may talk in the chat room.  \n  \nSet to **true** if the broadcaster restricts the chat room to subscribers only; otherwise, **false**. The default is **false**.',
            ),
          ),
        ),
        unique_chat_mode: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that determines whether the broadcaster requires users to post only unique messages in the chat room.  \n  \nSet to **true** if the broadcaster allows only unique messages; otherwise, **false**. The default is **false**.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateChatSettingsResponseSchema),
  getSharedChatSession: oc
    .route({
      method: 'GET',
      path: '/shared_chat/session',
      tags: ['Chat'],
      summary: 'Retrieves the active shared chat session for a channel.',
      description:
        'Retrieves the active shared chat session for a channel.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/cli/token-command/#app-access-token) or [user access token](https://dev.twitch.tv/docs/authentication/#user-access-tokens).',
      successDescription:
        'Successfully retrieved the shared chat session. Returns an empty array if the broadcaster\\_id in the request isn’t in a shared chat session.',
    })
    .input(v.object({ broadcaster_id: v.string() }))
    .output(GetSharedChatSessionResponseSchema),
  getChatEmotesUser: oc
    .route({
      method: 'GET',
      path: '/chat/emotes/user',
      tags: ['Chat'],
      summary: 'Retrieves emotes available to the user across all channels.',
      description:
        'Retrieves emotes available to the user across all channels.\n\n__Authorization:__\n\n* Requires a user access token that includes the **user:read:emotes** scope.\n* Query parameter `user_id` must match the `user_id` in the user access token.',
      successDescription: 'Successfully retrieved the emotes.',
    })
    .input(
      v.object({
        user_id: v.string(),
        after: v.optional(v.string()),
        broadcaster_id: v.optional(v.string()),
      }),
    )
    .output(GetUserEmotesResponseSchema),
  postChatAnnouncements: oc
    .route({
      method: 'POST',
      path: '/chat/announcements',
      tags: ['Chat'],
      summary: 'Sends an announcement to the broadcaster’s chat room.',
      description:
        'Sends an announcement to the broadcaster’s chat room.\n\n**Rate Limits**: One announcement may be sent every 2 seconds.**NOTE:** When sending announcements during a Shared Chat session, behaviors differ depending on your authentication token type:\n\n* When using an _App Access Token_, announcements will only be sent to the source channel (defined by the `broadcaster_id` parameter) by default. Announcements can be sent to all channels by using the `for_source_only` parameter and setting it to `false`.\n* When using a _User Access Token_, announcements will be sent to all channels in the shared chat session, including the source channel. This behavior cannot be changed with this token type.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:announcements** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through prior authorizations, has:  \n    \n* The **moderator:manage:announcements** and **user:bot** scopes for the user represented by the `moderator_id` in the query parameter, and  \n* The **channel:bot** scope for the user represented by the `broadcaster_id` query parameter.',
      successStatus: 204,
      successDescription:
        "Successfully sent the announcement.\n\n__Examples__\n\n_Request:_\n\nSends an announcement to the broadcaster’s chat room.\n\n```bash\ncurl -X POST 'https://api.twitch.tv/helix/chat/announcements?broadcaster_id=11111&moderator_id=44444' \\\n-H 'Authorization: Bearer kpvy3cjboyptmdkiacwr0c19hotn5s' \\\n-H 'Client-Id: hof5gwx0su6owfnys0nyan9c87zr6t' \\\n-H 'Content-Type: application/json' \\\n-d '{\"message\":\"Hello chat!\",\"color\":\"purple\"}'\n```\n\n_Request:_\n\nSends an announcement to the source channel only (default for app tokens).\n\n```bash\ncurl -X POST 'https://api.twitch.tv/helix/chat/announcements?broadcaster_id=11111&moderator_id=44444' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: hof5gwx0su6owfnys0nyan9c87zr6t' \\\n-H 'Content-Type: application/json' \\\n-d '{\"message\":\"Hello chat!\",\"color\":\"purple\"}'\n```",
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        message: v.pipe(
          v.string(),
          v.description(
            'The announcement to make in the broadcaster’s chat room. Announcements are limited to a maximum of 500 characters; announcements longer than 500 characters are truncated.',
          ),
        ),
        color: v.optional(
          v.pipe(
            v.optional(v.picklist(['blue', 'green', 'orange', 'purple', 'primary']), 'primary'),
            v.description(
              'The color used to highlight the announcement. Possible case-sensitive values are:  \n  \n* blue\n* green\n* orange\n* purple\n* primary (default)\n  \nIf `color` is set to _primary_ or is not set, the channel’s accent color is used to highlight the announcement (see **Profile Accent Color** under [profile settings](https://www.twitch.tv/settings/profile), **Channel and Videos**, and **Brand**).',
            ),
          ),
        ),
        for_source_only: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '**NOTE:** This parameter can only be set when utilizing an App Access Token. It cannot be specified when a User Access Token is used, and will instead result in an HTTP 400 error.  \n  \nDetermines if the chat announcement is sent only to the source channel (defined by _broadcaster\\_id_) during a shared chat session. This has no effect if the announcement is not sent during a shared chat session.  \n  \nThe default value when using an App Access Token is `true`. If you prefer to send an announcement to all channels in a shared chat session, set this parameter to `false`.',
            ),
          ),
        ),
      }),
    ),
  postChatShoutouts: oc
    .route({
      method: 'POST',
      path: '/chat/shoutouts',
      tags: ['Chat'],
      summary: 'Sends a Shoutout to the specified broadcaster.',
      description:
        'Sends a Shoutout to the specified broadcaster. Typically, you send Shoutouts when you or one of your moderators notice another broadcaster in your chat, the other broadcaster is coming up in conversation, or after they raid your broadcast.\n\nTwitch’s Shoutout feature is a great way for you to show support for other broadcasters and help them grow. Viewers who do not follow the other broadcaster will see a pop-up Follow button in your chat that they can click to follow the other broadcaster. [Learn More](https://help.twitch.tv/s/article/shoutouts)\n\n**Rate Limits**: The broadcaster may send a Shoutout once every 2 minutes. They may send the same broadcaster a Shoutout once every 60 minutes.\n\nTo receive notifications when a Shoutout is sent or received, subscribe to the [channel.shoutout.create](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#channelshoutoutcreate) and [channel.shoutout.receive](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#channelshoutoutreceive) subscription types. The **channel.shoutout.create** event includes cooldown periods that indicate when the broadcaster may send another Shoutout without exceeding the endpoint’s rate limit.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:shoutouts** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through prior authorizations, has:  \n    \n* The **moderator:manage:shoutouts** and **user:bot** scopes for the user represented by the `moderator_id` in the query parameter, and  \n* The **channel:bot** scope for the user represented by the `broadcaster_id` query parameter.',
      successStatus: 204,
      successDescription:
        "Successfully sent the specified broadcaster a Shoutout.\n\n__Examples__\n\n_Request:_\n\n```bash\ncurl -X POST 'https://api.twitch.tv/helix/chat/shoutouts?from_broadcaster_id=12345&to_broadcaster_id=626262&moderator_id=98765' \\\n-H 'Authorization: Bearer kpvy3cjboyptmdkiacwr0c19hotn5s' \\\n-H 'Client-Id: hof5gwx0su6owfnys0nyan9c87zr6t'\n```",
    })
    .input(
      v.object({
        from_broadcaster_id: v.string(),
        to_broadcaster_id: v.string(),
        moderator_id: v.string(),
      }),
    ),
  postChatMessages: oc
    .route({
      method: 'POST',
      path: '/chat/messages',
      tags: ['Chat'],
      summary: 'Sends a message to the broadcaster’s chat room.',
      description:
        'Sends a message to the broadcaster’s chat room.\n\n**NOTE:** When sending messages to a Shared Chat session, behaviors differ depending on your authentication token type:\n\n* When using an _App Access Token_, messages will only be sent to the source channel (defined by the `broadcaster_id` parameter) by default starting on May 19, 2025\\. Messages can be sent to all channels by using the `for_source_only` parameter and setting it to `false`.\n* When using a _User Access Token_, messages will be sent to all channels in the shared chat session, including the source channel. This behavior cannot be changed with this token type.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:write:chat** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has:  \n    \n* The **user:write:chat** scope and the **user:bot** scope for the user represented by the `sender_id` query parameter, and  \n* The **channel:bot** scope for the user represented by the `broadcaster_id` query parameter, unless the user represented by the `sender_id` already has moderator status.',
      successDescription: 'Successfully sent the specified broadcaster a message.',
    })
    .input(SendChatMessageBodySchema)
    .output(SendChatMessageResponseSchema),
  getChatPins: oc
    .route({
      method: 'GET',
      path: '/chat/pins',
      tags: ['Chat'],
      summary: 'NEW Gets the currently pinned message for the broadcaster’s chat room.',
      description:
        'NEW Gets the currently pinned message for the specified broadcaster’s chat room, including message fragments. Only one mod-pinned message can be active per channel at a time.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:chat\\_messages** or **moderator:read:chat\\_messages** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has:  \n    \n* The **moderator:manage:chat\\_messages** or **moderator:read:chat\\_messages** scope, and the **user:bot** scope for the user represented by the `moderator_id` query parameter, and  \n* The **channel:bot** scope for the user represented by the `broadcaster_id` query parameter.',
      successDescription: 'Successfully retrieved pinned message(s).',
    })
    .input(v.object({ broadcaster_id: v.string(), moderator_id: v.string() }))
    .output(GetPinnedChatMessageResponseSchema),
  putChatPins: oc
    .route({
      method: 'PUT',
      path: '/chat/pins',
      tags: ['Chat'],
      summary: 'NEW Pins a chat message to the specified broadcaster’s chat room.',
      description:
        'NEW Pins a chat message to the top of the specified broadcaster’s chat room. Only one mod-pinned message can be active per channel at a time. If a mod-pinned message already exists, it is automatically replaced.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:chat\\_messages** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has:  \n    \n* The **moderator:manage:chat\\_messages** and **user:bot** scopes for the user represented by the `moderator_id` query parameter, and  \n* The **channel:bot** scope for the user represented by the `broadcaster_id` query parameter.',
      successStatus: 204,
      successDescription:
        "Successfully pinned the message.\n\n__Examples__\n\n_Request:_\n\n```bash\ncurl -X PUT 'https://api.twitch.tv/helix/chat/pins?broadcaster_id=197886470&moderator_id=141981764&message_id=abc-def-123&duration_seconds=300' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        message_id: v.string(),
        duration_seconds: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
  deleteChatPins: oc
    .route({
      method: 'DELETE',
      path: '/chat/pins',
      tags: ['Chat'],
      summary: 'NEW Unpins a pinned chat message from the broadcaster’s chat room.',
      description:
        'NEW Unpins a pinned chat message from the specified broadcaster’s chat room.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:chat\\_messages** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has:  \n    \n* The **moderator:manage:chat\\_messages** and **user:bot** scopes for the user represented by the `moderator_id` query parameter, and  \n* The **channel:bot** scope for the user represented by the `broadcaster_id` query parameter.',
      successStatus: 204,
      successDescription:
        "Successfully unpinned the message.\n\n__Examples__\n\n_Request:_\n\n```bash\ncurl -X DELETE 'https://api.twitch.tv/helix/chat/pins?broadcaster_id=197886470&moderator_id=141981764&message_id=789-xyz' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
    })
    .input(
      v.object({ broadcaster_id: v.string(), moderator_id: v.string(), message_id: v.string() }),
    ),
  patchChatPins: oc
    .route({
      method: 'PATCH',
      path: '/chat/pins',
      tags: ['Chat'],
      summary: 'NEW Updates the duration of a pinned chat message.',
      description:
        'NEW Updates the duration of an existing pinned chat message.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:chat\\_messages** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has:  \n    \n* The **moderator:manage:chat\\_messages** and **user:bot** scopes for the user represented by the `moderator_id` query parameter, and  \n* The **channel:bot** scope for the user represented by the `broadcaster_id` query parameter.',
      successStatus: 204,
      successDescription:
        "Successfully updated the pinned message.\n\n__Examples__\n\n_Request:_\n\n```bash\ncurl -X PATCH 'https://api.twitch.tv/helix/chat/pins?broadcaster_id=197886470&moderator_id=141981764&message_id=789-xyz&duration_seconds=600' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        message_id: v.string(),
        duration_seconds: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
  getChatColor: oc
    .route({
      method: 'GET',
      path: '/chat/color',
      tags: ['Chat'],
      summary: 'Gets the color used for the user’s name in chat.',
      description:
        'Gets the color used for the user’s name in chat.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      successDescription: 'Successfully retrieved the chat color used by the specified users.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    )
    .output(GetUserChatColorResponseSchema),
  putChatColor: oc
    .route({
      method: 'PUT',
      path: '/chat/color',
      tags: ['Chat'],
      summary: 'Updates the color used for the user’s name in chat.',
      description:
        'Updates the color used for the user’s name in chat.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:manage:chat\\_color** scope.',
      successStatus: 204,
      successDescription:
        "Successfully updated the user's chat color.\n\n__Examples__\n\n_Request:_\n\nUses a named color to change the color that the user uses for their name in chat.\n\n```bash\ncurl -X PUT 'https://api.twitch.tv/helix/chat/color?user_id=123&color=blue' \\\n-H 'Authorization: Bearer kpvy3cjboyptmdkiacwr0c19hotn5s' \\\n-H 'Client-Id: hof5gwx0su6owfnys0nyan9c87zr6t'\n```\n\nUses a color Hex code to change the color that the user uses for their name in chat.\n\n```bash\ncurl -X PUT 'https://api.twitch.tv/helix/chat/color?user_id=123&color=%239146FF' \\\n-H 'Authorization: Bearer kpvy3cjboyptmdkiacwr0c19hotn5s' \\\n-H 'Client-Id: hof5gwx0su6owfnys0nyan9c87zr6t'\n```",
    })
    .input(
      v.object({
        user_id: v.string(),
        color: v.picklist([
          'blue',
          'blue_violet',
          'cadet_blue',
          'chocolate',
          'coral',
          'dodger_blue',
          'firebrick',
          'golden_rod',
          'green',
          'hot_pink',
          'orange_red',
          'red',
          'sea_green',
          'spring_green',
          'yellow_green',
        ]),
      }),
    ),
  getClips: oc
    .route({
      method: 'GET',
      path: '/clips',
      tags: ['Clips'],
      summary: 'Gets one or more video clips.',
      description:
        'Gets one or more video clips that were captured from streams. For information about clips, see [How to use clips](https://help.twitch.tv/s/article/how-to-use-clips).\n\nWhen using pagination for clips, note that the maximum number of results returned over multiple requests will be approximately 1,000\\. If additional results are necessary, paginate over different query parameters such as multiple `started_at` and `ended_at` timeframes to refine the search.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).\n\n__Request Query Parameters:__\n\nThe _id_, _game\\_id_, and _broadcaster\\_id_ query parameters are mutually exclusive.',
      successDescription: 'Successfully retrieved the list of video clips.',
    })
    .input(
      v.object({
        broadcaster_id: v.optional(v.string()),
        game_id: v.optional(v.string()),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        started_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        ended_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        before: v.optional(v.string()),
        after: v.optional(v.string()),
        is_featured: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(GetClipsResponseSchema),
  postClips: oc
    .route({
      method: 'POST',
      path: '/clips',
      tags: ['Clips'],
      summary: 'Creates a clip from the broadcaster’s stream.',
      description:
        'Creates a clip from the broadcaster’s stream.\n\nThis API captures up to 90 seconds of the broadcaster’s stream. The 90 seconds spans the point in the stream from when you called the API. For example, if you call the API at the 4:00 minute mark, the API captures from approximately the 2:35 mark to approximately the 4:05 minute mark. Twitch tries its best to capture 90 seconds of the stream, but the actual length may be less. This may occur if you begin capturing the clip near the beginning or end of the stream.\n\nBy default, Twitch publishes up to the last 30 seconds of the 90 seconds window and provides a default title for the clip. To specify the title and the portion of the 90 seconds window that’s used for the clip, use the URL in the response’s `edit_url` field. You can specify a clip that’s from 5 seconds to 60 seconds in length. The URL is valid for up to 24 hours or until the clip is published, whichever comes first.\n\nCreating a clip is an asynchronous process that can take a short amount of time to complete. To determine whether the clip was successfully created, call [Get Clips](https://dev.twitch.tv/docs/api/reference#get-clips) using the clip ID that this request returned. If Get Clips returns the clip, the clip was successfully created. If after 60 seconds Get Clips hasn’t returned the clip, assume it failed.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **clips:edit** scope.',
      successStatus: 202,
      successDescription: 'Successfully started the clip process.',
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        title: v.optional(v.string()),
        duration: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
      }),
    )
    .output(CreateClipResponseSchema),
  postVideosClips: oc
    .route({
      method: 'POST',
      path: '/videos/clips',
      tags: ['Clips'],
      summary: 'NEW Creates a clip from the broadcaster’s VOD.',
      description:
        'NEW Creates a clip from a broadcaster’s VOD on behalf of the broadcaster or an editor of the channel. Since a live stream is actively creating a VOD, this endpoint can also be used to create a clip from earlier in the current stream.\n\nThe duration of a clip can be from 5 seconds to 60 seconds in length, with a default of 30 seconds if not specified.\n\n`vod_offset` indicates where the clip will end. In other words, the clip will start at (`vod_offset` \\- `duration`) and end at `vod_offset`. This means that the value of `vod_offset` must greater than or equal to the value of `duration`.\n\nThe URL in the response’s `edit_url` field allows you to edit the clip’s title, feature the clip, create a portrait version of the clip, download the clip media, and share the clip directly to social platforms.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **editor:manage:clips** or **channel:manage:clips** scope.',
      successStatus: 202,
      successDescription: 'Successfully started the clip process.',
    })
    .input(
      v.object({
        editor_id: v.string(),
        broadcaster_id: v.string(),
        vod_id: v.string(),
        vod_offset: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        duration: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        title: v.string(),
      }),
    )
    .output(CreateClipFromVODResponseSchema),
  getClipsDownloads: oc
    .route({
      method: 'GET',
      path: '/clips/downloads',
      tags: ['Clips'],
      summary: 'NEW Provides URLs to download the video file(s) for the specified clips.',
      description:
        'NEW Provides URLs to download the video file(s) for the specified clips. For information about clips, see [How to use clips](https://help.twitch.tv/s/article/how-to-use-clips). These links are temporary and should have a long-term expectation to expire.\n\n**Rate Limits**: Limited to 100 requests per minute.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the `editor:manage:clips` or `channel:manage:clips` scope.',
      successDescription: 'Successfully retrieved the clip download URL(s).',
    })
    .input(
      v.object({
        editor_id: v.string(),
        broadcaster_id: v.string(),
        clip_id: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    )
    .output(GetClipsDownloadResponseSchema),
  getEventsubConduits: oc
    .route({
      method: 'GET',
      path: '/eventsub/conduits',
      tags: ['Conduits'],
      summary: 'Gets the conduits for a client ID.',
      description:
        'Gets the [conduits](https://dev.twitch.tv/docs/eventsub/handling-conduit-events/) for a client ID.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens).',
      successDescription: 'Successfully retrieved conduits.',
    })
    .output(GetConduitsResponseSchema),
  postEventsubConduits: oc
    .route({
      method: 'POST',
      path: '/eventsub/conduits',
      tags: ['Conduits'],
      summary: 'Creates a new conduit.',
      description:
        'Creates a new [conduit](https://dev.twitch.tv/docs/eventsub/handling-conduit-events/).\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens).',
      successDescription: 'Conduit created.',
    })
    .input(CreateConduitsBodySchema)
    .output(CreateConduitsResponseSchema),
  deleteEventsubConduits: oc
    .route({
      method: 'DELETE',
      path: '/eventsub/conduits',
      tags: ['Conduits'],
      summary: 'Deletes a specified conduit.',
      description:
        'Deletes a specified [conduit](https://dev.twitch.tv/docs/eventsub/handling-conduit-events/). Note that it may take some time for Eventsub subscriptions on a deleted [conduit](https://dev.twitch.tv/docs/eventsub/handling-conduit-events/) to show as disabled when calling [Get Eventsub Subscriptions](https://dev.twitch.tv/docs/api/reference/#get-eventsub-subscriptions).\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens).',
      successStatus: 204,
      successDescription:
        "Successfully deleted the conduit.\n\n__Examples__\n\n_Request:_\n\n```bash\ncurl -X DELETE 'https://api.twitch.tv/helix/eventsub/conduits?id=bfcfc993-26b1-b876-44d9-afe75a379dac' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
    })
    .input(v.object({ id: v.string() })),
  patchEventsubConduits: oc
    .route({
      method: 'PATCH',
      path: '/eventsub/conduits',
      tags: ['Conduits'],
      summary: 'Updates a conduit’s shard count.',
      description:
        'Updates a [conduit’s](https://dev.twitch.tv/docs/eventsub/handling-conduit-events/) shard count. To delete shards, update the count to a lower number, and the shards above the count will be deleted. For example, if the existing shard count is 100, by resetting shard count to 50, shards 50-99 are disabled.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens).',
      successDescription: 'Conduit updated.',
    })
    .input(UpdateConduitsBodySchema)
    .output(UpdateConduitsResponseSchema),
  getEventsubConduitsShards: oc
    .route({
      method: 'GET',
      path: '/eventsub/conduits/shards',
      tags: ['Conduits'],
      summary: 'Gets a lists of all shards for a conduit.',
      description:
        'Gets a lists of all shards for a [conduit](https://dev.twitch.tv/docs/eventsub/handling-conduit-events/).\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens).',
      successDescription: 'Successfully retrieved shards.',
    })
    .input(
      v.object({
        conduit_id: v.string(),
        status: v.optional(v.string()),
        after: v.optional(v.string()),
      }),
    )
    .output(GetConduitShardsResponseSchema),
  patchEventsubConduitsShards: oc
    .route({
      method: 'PATCH',
      path: '/eventsub/conduits/shards',
      tags: ['Conduits'],
      summary: 'Updates shard(s) for a conduit.',
      description:
        'Updates shard(s) for a [conduit](https://dev.twitch.tv/docs/eventsub/handling-conduit-events/). You can update up to 100 shards in a single request.\n\n**NOTE:** Shard IDs are indexed starting at 0, so a conduit with a `shard_count` of 5 will have shards with IDs 0 through 4.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens).',
      successStatus: 202,
      successDescription: 'Successfully updated shards.',
    })
    .input(UpdateConduitShardsBodySchema)
    .output(UpdateConduitShardsResponseSchema),
  getContentClassificationLabels: oc
    .route({
      method: 'GET',
      path: '/content_classification_labels',
      tags: ['CCLs'],
      summary: 'Gets information about Twitch content classification labels.',
      description:
        'Gets information about Twitch content classification labels.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      successDescription: 'Successfully retrieved the list of CCLs available.',
    })
    .input(v.object({ locale: v.optional(v.string()) }))
    .output(GetContentClassificationLabelsResponseSchema),
  getEntitlementsDrops: oc
    .route({
      method: 'GET',
      path: '/entitlements/drops',
      tags: ['Entitlements'],
      summary:
        'Gets an organization’s list of entitlements that have been granted to a game, a user, or both.',
      description:
        'Gets an organization’s list of entitlements that have been granted to a game, a user, or both.\n\n**NOTE:** Entitlements returned in the response body data are not guaranteed to be sorted by any field returned by the API. To retrieve **CLAIMED** or **FULFILLED** entitlements, use the `fulfillment_status` query parameter to filter results. To retrieve entitlements for a specific game, use the `game_id` query parameter to filter results.\n\nThe following table identifies the request parameters that you may specify based on the type of access token used.\n\n| Access token type | Parameter | Description |\n| - | - | - |\n| App | None | If you don’t specify request parameters, the request returns all entitlements that your organization owns. |\n| App | user_id | The request returns all entitlements for any game that the organization granted to the specified user. |\n| App | user_id, game_id | The request returns all entitlements that the specified game granted to the specified user. |\n| App | game_id | The request returns all entitlements that the specified game granted to all entitled users. |\n| User | None | If you don’t specify request parameters, the request returns all entitlements for any game that the organization granted to the user identified in the access token. |\n| User | user_id | Invalid. |\n| User | user_id, game_id | Invalid. |\n| User | game_id | The request returns all entitlements that the specified game granted to the user identified in the access token. |\n\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens). The Client ID associated with the access token must be owned by a user who is a member of the [organization](https://dev.twitch.tv/docs/docs/companies/) that holds ownership of the game.',
      successDescription: 'Successfully retrieved the entitlements.',
    })
    .input(
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        user_id: v.optional(v.string()),
        game_id: v.optional(v.string()),
        fulfillment_status: v.optional(v.picklist(['CLAIMED', 'FULFILLED'])),
        after: v.optional(v.string()),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(GetDropsEntitlementsResponseSchema),
  patchEntitlementsDrops: oc
    .route({
      method: 'PATCH',
      path: '/entitlements/drops',
      tags: ['Entitlements'],
      summary: 'Updates the Drop entitlement’s fulfillment status.',
      description:
        'Updates the Drop entitlement’s fulfillment status.\n\nThe following table identifies which entitlements are updated based on the type of access token used.\n\n| Access token type | Data that’s updated |\n| - | - |\n| App | Updates all entitlements with benefits owned by the organization in the access token. |\n| User | Updates all entitlements owned by the user in the access token and where the benefits are owned by the organization in the access token. |\n\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens). The Client ID associated with the access token must be owned by a user who is a member of the [organization](https://dev.twitch.tv/docs/docs/companies/) that holds ownership of the game.',
      successDescription:
        'Successfully requested the updates. Check the response to determine which updates succeeded.',
    })
    .input(UpdateDropsEntitlementsBodySchema)
    .output(UpdateDropsEntitlementsResponseSchema),
  getExtensionsConfigurations: oc
    .route({
      method: 'GET',
      path: '/extensions/configurations',
      tags: ['Extensions'],
      summary: 'Gets the specified configuration segment from the specified extension.',
      description:
        'Gets the specified configuration segment from the specified extension.\n\n**Rate Limits**: You may retrieve each segment a maximum of 20 times per minute.\n\n__Authorization:__\n\nRequires a signed JSON Web Token (JWT) created by an Extension Backend Service (EBS). For signing requirements, see [Signing the JWT](https://dev.twitch.tv/docs/extensions/building/#signing-the-jwt). The signed JWT must include the `role`, `user_id`, and `exp` fields (see [JWT Schema](https://dev.twitch.tv/docs/extensions/reference/#jwt-schema)). The `role` field must be set to _external_.',
      successDescription: 'Successfully retrieved the configurations.',
    })
    .input(
      v.object({
        broadcaster_id: v.optional(v.string()),
        extension_id: v.string(),
        segment: v.picklist(['broadcaster', 'developer', 'global']),
      }),
    )
    .output(GetExtensionConfigurationSegmentResponseSchema),
  putExtensionsConfigurations: oc
    .route({
      method: 'PUT',
      path: '/extensions/configurations',
      tags: ['Extensions'],
      summary: 'Updates a configuration segment.',
      description:
        'Updates a configuration segment. The segment is limited to 5 KB. Extensions that are active on a channel do not receive the updated configuration.\n\n**Rate Limits**: You may update the configuration a maximum of 20 times per minute.\n\n__Authorization:__\n\nRequires a signed JSON Web Token (JWT) created by an Extension Backend Service (EBS). For signing requirements, see [Signing the JWT](https://dev.twitch.tv/docs/extensions/building/#signing-the-jwt). The signed JWT must include the `role`, `user_id`, and `exp` fields (see [JWT Schema](https://dev.twitch.tv/docs/extensions/reference/#jwt-schema)). The `role` field must be set to _external_.',
      successStatus: 204,
      successDescription:
        'Successfully updated the configuration.\n\n__Examples__\n\n_Request:_\n\n```bash\ncurl -X PUT \'https://api.twitch.tv/helix/extensions/configurations\' \\\n-H \'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y\' \\\n-H \'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2\' \\\n-H \'Content-Type: application/json\' \\\n-d \'{\n  "extension_id": "uo6dggojyb8d6soh92zknwmi5ej1q2",\n  "segment": "global",\n  "version": "0.0.1",\n  "content": "hello config!"\n}\'\n```',
    })
    .input(SetExtensionConfigurationSegmentBodySchema),
  putExtensionsRequiredConfiguration: oc
    .route({
      method: 'PUT',
      path: '/extensions/required_configuration',
      tags: ['Extensions'],
      summary: 'Updates the extension’s required_configuration string.',
      description:
        'Updates the extension’s required\\_configuration string. Use this endpoint if your extension requires the broadcaster to configure the extension before activating it (to require configuration, you must select **Custom/My Own Service** in Extension [Capabilities](https://dev.twitch.tv/docs/extensions/life-cycle/#capabilities)). For more information, see [Required Configurations](https://dev.twitch.tv/docs/extensions/building#required-configurations) and [Setting Required Configuration](https://dev.twitch.tv/docs/extensions/building#setting-required-configuration-with-the-configuration-service-optional).\n\n__Authorization:__\n\nRequires a signed JSON Web Token (JWT) created by an EBS. For signing requirements, see [Signing the JWT](https://dev.twitch.tv/docs/extensions/building/#signing-the-jwt). The signed JWT must include the `role`, `user_id`, and `exp` fields (see [JWT Schema](https://dev.twitch.tv/docs/extensions/reference/#jwt-schema)). Set the `role` field to _external_ and the `user_id` field to the ID of the user that owns the extension.',
      successStatus: 204,
      successDescription:
        'Successfully updated the extension’s required\\_configuration string.\n\n__Examples__\n\n_Request:_\n\n```bash\ncurl -X PUT \'https://api.twitch.tv/helix/extensions/required_configuration?broadcaster_id=274637212\' \\\n-H \'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y\' \\\n-H \'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2\' \\\n-H \'Content-Type: application/json\' \\\n-d \'{\n  "required_configuration": "RCS",\n  "extension_id": "uo6dggojyb8d6soh92zknwmi5ej1q2",\n  "extension_version": "0.0.1"\n}\'\n```',
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        extension_id: v.pipe(v.string(), v.description('The ID of the extension to update.')),
        extension_version: v.pipe(
          v.string(),
          v.description('The version of the extension to update.'),
        ),
        required_configuration: v.pipe(
          v.string(),
          v.description('The required\\_configuration string to use with the extension.'),
        ),
      }),
    ),
  postExtensionsPubsub: oc
    .route({
      method: 'POST',
      path: '/extensions/pubsub',
      tags: ['Extensions'],
      summary: 'Sends a message to one or more viewers.',
      description:
        'Sends a message to one or more viewers. You can send messages to a specific channel or to all channels where your extension is active. This endpoint uses the same mechanism as the [send](https://dev.twitch.tv/docs/extensions/reference#send) JavaScript helper function used to send messages.\n\n**Rate Limits**: You may send a maximum of 100 messages per minute per combination of extension client ID and broadcaster ID.\n\n__Authorization:__\n\nRequires a signed JSON Web Token (JWT) created by an Extension Backend Service (EBS). For signing requirements, see [Signing the JWT](https://dev.twitch.tv/docs/extensions/building/#signing-the-jwt). The signed JWT must include the `role`, `user_id`, and `exp` fields (see [JWT Schema](https://dev.twitch.tv/docs/extensions/reference/#jwt-schema)) along with the `channel_id` and `pubsub_perms` fields. The `role` field must be set to _external_.\n\nTo send the message to a specific channel, set the `channel_id` field in the JWT to the channel’s ID and set the `pubsub_perms.send` array to _broadcast_.\n\n```\n{\n  "exp": 1503343947,\n  "user_id": "27419011",\n  "role": "external",\n  "channel_id": "27419011",\n  "pubsub_perms": {\n    "send":[\n      "broadcast"\n    ]\n  }\n}\n\n```\n\nTo send the message to all channels on which your extension is active, set the `channel_id` field to _all_ and set the `pubsub_perms.send` array to _global_.\n\n```\n{\n  "exp": 1503343947,\n  "user_id": "27419011",\n  "role": "external",\n  "channel_id": "all",\n  "pubsub_perms": {\n    "send":[\n      "global"\n    ]\n  }\n}\n\n```',
      successStatus: 204,
      successDescription:
        'Successfully sent the message.\n\n__Examples__\n\n_Request:_\n\n```bash\ncurl -X POST \'https://api.twitch.tv/helix/extensions/pubsub\' \\\n-H \'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y\' \\\n-H \'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2\' \\\n-H \'Content-Type: application/json\' \\\n-d \'{\n  "message": "hello world!",\n  "broadcaster_id": "141981764",\n  "target": ["broadcast"]\n}\'\n```',
    })
    .input(SendExtensionPubSubMessageBodySchema),
  getExtensionsLive: oc
    .route({
      method: 'GET',
      path: '/extensions/live',
      tags: ['Extensions'],
      summary:
        'Gets a list of broadcasters that are streaming live and have installed or activated the extension.',
      description:
        'Gets a list of broadcasters that are streaming live and have installed or activated the extension.\n\nIt may take a few minutes for the list to include or remove broadcasters that have recently gone live or stopped broadcasting.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      successDescription: 'Successfully retrieved the list of broadcasters.',
    })
    .input(
      v.object({
        extension_id: v.string(),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        after: v.optional(v.string()),
      }),
    )
    .output(GetExtensionLiveChannelsResponseSchema),
  getExtensionsJwtSecrets: oc
    .route({
      method: 'GET',
      path: '/extensions/jwt/secrets',
      tags: ['Extensions'],
      summary: 'Gets an extension’s list of shared secrets.',
      description:
        'Gets an extension’s list of shared secrets.\n\n__Authorization:__\n\nRequires a signed JSON Web Token (JWT) created by an Extension Backend Service (EBS). For signing requirements, see [Signing the JWT](https://dev.twitch.tv/docs/extensions/building/#signing-the-jwt). The signed JWT must include the `role`, `user_id`, and `exp` fields (see [JWT Schema](https://dev.twitch.tv/docs/extensions/reference/#jwt-schema)). The `role` field must be set to _external_.',
      successDescription: 'Successfully retrieved the list of secrets.',
    })
    .output(GetExtensionSecretsResponseSchema),
  postExtensionsJwtSecrets: oc
    .route({
      method: 'POST',
      path: '/extensions/jwt/secrets',
      tags: ['Extensions'],
      summary: 'Creates a shared secret used to sign and verify JWT tokens.',
      description:
        'Creates a shared secret used to sign and verify JWT tokens. Creating a new secret removes the current secrets from service. Use this function only when you are ready to use the new secret it returns.\n\n__Authorization:__\n\nRequires a signed JSON Web Token (JWT) created by an Extension Backend Service (EBS). For signing requirements, see [Signing the JWT](https://dev.twitch.tv/docs/extensions/building/#signing-the-jwt). The signed JWT must include the `role`, `user_id`, and `exp` fields (see [JWT Schema](https://dev.twitch.tv/docs/extensions/reference/#jwt-schema)). The `role` field must be set to _external_.',
      successDescription: 'Successfully created the new secret.',
    })
    .input(
      v.object({
        extension_id: v.string(),
        delay: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(CreateExtensionSecretResponseSchema),
  postExtensionsChat: oc
    .route({
      method: 'POST',
      path: '/extensions/chat',
      tags: ['Extensions'],
      summary: 'Sends a message to the specified broadcaster’s chat room.',
      description:
        'Sends a message to the specified broadcaster’s chat room. The extension’s name is used as the username for the message in the chat room. To send a chat message, your extension must enable **Chat Capabilities** (under your extension’s **Capabilities** tab).\n\n**Rate Limits**: You may send a maximum of 12 messages per minute per channel.\n\n__Authorization:__\n\nRequires a signed JSON Web Token (JWT) created by an Extension Backend Service (EBS). For signing requirements, see [Signing the JWT](https://dev.twitch.tv/docs/extensions/building/#signing-the-jwt). The signed JWT must include the `role` and `user_id` fields (see [JWT Schema](https://dev.twitch.tv/docs/extensions/reference/#jwt-schema)). The `role` field must be set to _external_.',
      successStatus: 204,
      successDescription:
        'Successfully sent the chat message.\n\n__Examples__\n\n_Request:_\n\n```bash\ncurl -X POST \'https://api.twitch.tv/helix/extensions/chat?broadcaster_id=237757755\' \\\n-H \'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y\' \\\n-H \'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2\' \\\n-H \'Content-Type: application/json\' \\\n-d \'{\n  "text": "Hello",\n  "extension_id": "uo6dggojyb8d6soh92zknwmi5ej1q2",\n  "extension_version": "0.0.9"\n}\n```',
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        text: v.pipe(
          v.string(),
          v.description('The message. The message may contain a maximum of 280 characters.'),
        ),
        extension_id: v.pipe(
          v.string(),
          v.description('The ID of the extension that’s sending the chat message.'),
        ),
        extension_version: v.pipe(v.string(), v.description('The extension’s version number.')),
      }),
    ),
  getExtensions: oc
    .route({
      method: 'GET',
      path: '/extensions',
      tags: ['Extensions'],
      summary: 'Gets information about an extension.',
      description:
        'Gets information about an extension.\n\n__Authorization:__\n\nRequires a signed JSON Web Token (JWT) created by an Extension Backend Service (EBS). For signing requirements, see [Signing the JWT](https://dev.twitch.tv/docs/extensions/building/#signing-the-jwt). The signed JWT must include the `role` field (see [JWT Schema](https://dev.twitch.tv/docs/extensions/reference/#jwt-schema)), and the `role` field must be set to _external_.',
      successDescription: 'Successfully retrieved the list of extensions.',
    })
    .input(v.object({ extension_id: v.string(), extension_version: v.optional(v.string()) }))
    .output(GetExtensionsResponseSchema),
  getExtensionsReleased: oc
    .route({
      method: 'GET',
      path: '/extensions/released',
      tags: ['Extensions'],
      summary: 'Gets information about a released extension.',
      description:
        'Gets information about a released extension. Returns the extension if its `state` is Released.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      successDescription: 'Successfully retrieved the extension.',
    })
    .input(v.object({ extension_id: v.string(), extension_version: v.optional(v.string()) }))
    .output(GetReleasedExtensionsResponseSchema),
  getBitsExtensions: oc
    .route({
      method: 'GET',
      path: '/bits/extensions',
      tags: ['Extensions'],
      summary: 'Gets the list of Bits products that belongs to the extension.',
      description:
        'Gets the list of Bits products that belongs to the extension. The client ID in the app access token identifies the extension.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). The client ID in the app access token must be the extension’s client ID.',
      successDescription: 'Successfully retrieved the list of products.',
    })
    .input(
      v.object({
        should_include_all: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(GetExtensionBitsProductsResponseSchema),
  putBitsExtensions: oc
    .route({
      method: 'PUT',
      path: '/bits/extensions',
      tags: ['Extensions'],
      summary: 'Adds or updates a Bits product that the extension created.',
      description:
        'Adds or updates a Bits product that the extension created. If the SKU doesn’t exist, the product is added. You may update all fields except the `sku` field.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens). The client ID in the app access token must match the extension’s client ID.',
      successDescription: 'Successfully created the product.',
    })
    .input(UpdateExtensionBitsProductBodySchema)
    .output(UpdateExtensionBitsProductResponseSchema),
  getEventsubSubscriptions: oc
    .route({
      method: 'GET',
      path: '/eventsub/subscriptions',
      tags: ['EventSub'],
      summary: 'Gets a list of EventSub subscriptions that the client in the access token created.',
      description:
        'Gets a list of EventSub subscriptions that the client in the access token created.\n\n__Authorization:__\n\nIf you use [Webhooks](https://dev.twitch.tv/docs/eventsub/handling-webhook-events) or [Conduits](https://dev.twitch.tv/docs/eventsub/handling-conduit-events/) to receive events, the request must specify an app access token. The request will fail if you use a user access token.\n\nIf you use [WebSockets to receive events](https://dev.twitch.tv/docs/eventsub/handling-websocket-events), the request must specify a user access token. The request will fail if you use an app access token. The token may include any scopes.\n\n__Request Query Parameters:__\n\nUse the _status_, _type_, _user\\_id_, _subscription\\_id_, and _conduit\\_id_ query parameters to filter the list of subscriptions that are returned. The filters are mutually exclusive; the request fails if you specify more than one filter.',
      successDescription: 'Successfully retrieved the subscriptions.',
    })
    .input(
      v.object({
        status: v.optional(
          v.picklist([
            'enabled',
            'webhook_callback_verification_pending',
            'webhook_callback_verification_failed',
            'notification_failures_exceeded',
            'authorization_revoked',
            'moderator_removed',
            'user_removed',
            'chat_user_banned',
            'version_removed',
            'beta_maintenance',
            'websocket_disconnected',
            'websocket_failed_ping_pong',
            'websocket_received_inbound_traffic',
            'websocket_connection_unused',
            'websocket_internal_error',
            'websocket_network_timeout',
            'websocket_network_error',
            'websocket_failed_to_reconnect',
            'conduit_deleted',
          ]),
        ),
        type: v.optional(
          v.picklist([
            'automod.message.hold',
            'automod.message.update',
            'automod.settings.update',
            'automod.terms.update',
            'channel.bits.use',
            'channel.update',
            'channel.follow',
            'channel.ad_break.begin',
            'channel.chat.clear',
            'channel.chat.clear_user_messages',
            'channel.chat.message',
            'channel.chat.message_delete',
            'channel.chat.notification',
            'channel.chat_settings.update',
            'channel.chat.user_message_hold',
            'channel.chat.user_message_update',
            'channel.shared_chat.begin',
            'channel.shared_chat.update',
            'channel.shared_chat.end',
            'channel.subscribe',
            'channel.subscription.end',
            'channel.subscription.gift',
            'channel.subscription.message',
            'channel.cheer',
            'channel.raid',
            'channel.ban',
            'channel.unban',
            'channel.unban_request.create',
            'channel.unban_request.resolve',
            'channel.moderate',
            'channel.moderator.add',
            'channel.moderator.remove',
            'channel.guest_star_session.begin',
            'channel.guest_star_session.end',
            'channel.guest_star_guest.update',
            'channel.guest_star_settings.update',
            'channel.channel_points_automatic_reward_redemption.add',
            'channel.channel_points_custom_reward.add',
            'channel.channel_points_custom_reward.update',
            'channel.channel_points_custom_reward.remove',
            'channel.channel_points_custom_reward_redemption.add',
            'channel.channel_points_custom_reward_redemption.update',
            'channel.custom_power_up_redemption.add',
            'channel.poll.begin',
            'channel.poll.progress',
            'channel.poll.end',
            'channel.prediction.begin',
            'channel.prediction.progress',
            'channel.prediction.lock',
            'channel.prediction.end',
            'channel.suspicious_user.message',
            'channel.suspicious_user.update',
            'channel.vip.add',
            'channel.vip.remove',
            'channel.warning.acknowledge',
            'channel.warning.send',
            'channel.charity_campaign.donate',
            'channel.charity_campaign.start',
            'channel.charity_campaign.progress',
            'channel.charity_campaign.stop',
            'conduit.shard.disabled',
            'drop.entitlement.grant',
            'extension.bits_transaction.create',
            'channel.goal.begin',
            'channel.goal.progress',
            'channel.goal.end',
            'channel.hype_train.begin',
            'channel.hype_train.progress',
            'channel.hype_train.end',
            'channel.shield_mode.begin',
            'channel.shield_mode.end',
            'channel.shoutout.create',
            'channel.shoutout.receive',
            'stream.online',
            'stream.offline',
            'user.authorization.grant',
            'user.authorization.revoke',
            'user.update',
            'user.whisper.message',
          ]),
        ),
        user_id: v.optional(v.string()),
        subscription_id: v.optional(v.string()),
        conduit_id: v.optional(v.string()),
        after: v.optional(v.string()),
      }),
    )
    .output(GetEventSubSubscriptionsResponseSchema),
  postEventsubSubscriptions: oc
    .route({
      method: 'POST',
      path: '/eventsub/subscriptions',
      tags: ['EventSub'],
      summary: 'Creates an EventSub subscription.',
      description:
        'Creates an EventSub subscription.\n\n__Authorization:__\n\nIf you use [webhooks to receive events](https://dev.twitch.tv/docs/eventsub/handling-webhook-events), the request must specify an app access token. The request will fail if you use a user access token. If the subscription type requires user authorization, the user must have granted your app (client ID) permissions to receive those events before you subscribe to them. For example, to subscribe to [channel.subscribe](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types/#channelsubscribe) events, your app must get a user access token that includes the `channel:read:subscriptions` scope, which adds the required permission to your app access token’s client ID.\n\nIf you use [WebSockets to receive events](https://dev.twitch.tv/docs/eventsub/handling-websocket-events), the request must specify a user access token. The request will fail if you use an app access token. If the subscription type requires user authorization, the token must include the required scope. However, if the subscription type doesn’t include user authorization, the token may include any scopes or no scopes.\n\nIf you use [Conduits](https://dev.twitch.tv/docs/eventsub/handling-conduit-events/) to receive events, the request must specify an app access token. The request will fail if you use a user access token.',
      successStatus: 202,
      successDescription: 'Successfully accepted the subscription request.',
    })
    .input(CreateEventSubSubscriptionBodySchema)
    .output(CreateEventSubSubscriptionResponseSchema),
  deleteEventsubSubscriptions: oc
    .route({
      method: 'DELETE',
      path: '/eventsub/subscriptions',
      tags: ['EventSub'],
      summary: 'Deletes an EventSub subscription.',
      description:
        'Deletes an EventSub subscription.\n\n__Authorization:__\n\nIf you use [webhooks to receive events](https://dev.twitch.tv/docs/eventsub/handling-webhook-events), the request must specify an app access token. The request will fail if you use a user access token.\n\nIf you use [WebSockets to receive events](https://dev.twitch.tv/docs/eventsub/handling-websocket-events), the request must specify a user access token. The request will fail if you use an app access token. The token may include any scopes.',
      successStatus: 204,
      successDescription:
        "Successfully deleted the subscription.\n\n__Examples__\n\n_Request:_\n\nDeletes the specified EventSub subscription.\n\n```bash\ncurl -X DELETE\n'https://api.twitch.tv/helix/eventsub/subscriptions?id=26b1c993-bfcf-44d9-b876-379dacafe75a' \\\n-H 'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx' \\\n-H 'Client-Id: wbmytr93xzw8zbg0p1izqyzzc5mbiz'\n```\n\n```bash\n# Twitch CLI example that deletes the specified subscription.\n\ntwitch api delete /eventsub/subscriptions -q id=c839a466-034a-4d77-8d4d-c9a751516e7\n```",
    })
    .input(v.object({ id: v.string() })),
  getGamesTop: oc
    .route({
      method: 'GET',
      path: '/games/top',
      tags: ['Games'],
      summary: 'Gets information about all broadcasts on Twitch.',
      description:
        'Gets information about all broadcasts on Twitch.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      successDescription: 'Successfully retrieved the list of broadcasts.',
    })
    .input(
      v.object({
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(GetTopGamesResponseSchema),
  getGames: oc
    .route({
      method: 'GET',
      path: '/games',
      tags: ['Games'],
      summary: 'Gets information about specified games.',
      description:
        'Gets information about specified categories or games.\n\nYou may get up to 100 categories or games by specifying their ID or name. You may specify all IDs, all names, or a combination of IDs and names. If you specify a combination of IDs and names, the total number of IDs and names must not exceed 100.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      successDescription: 'Successfully retrieved the specified games.',
    })
    .input(
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        igdb_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(GetGamesResponseSchema),
  getGoals: oc
    .route({
      method: 'GET',
      path: '/goals',
      tags: ['Goals'],
      summary: 'Gets the broadcaster’s list of active goals.',
      description:
        'Gets the broadcaster’s list of active goals. Use this endpoint to get the current progress of each goal.\n\nInstead of polling for the progress of a goal, consider [subscribing](https://dev.twitch.tv/docs/eventsub/manage-subscriptions) to receive notifications when a goal makes progress using the [channel.goal.progress](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#channelgoalprogress) subscription type. [Read More](https://dev.twitch.tv/docs/api/goals#requesting-event-notifications)\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:goals** scope.',
      successDescription: 'Successfully retrieved the broadcaster’s goals.',
    })
    .input(v.object({ broadcaster_id: v.string() }))
    .output(GetCreatorGoalsResponseSchema),
  getGuestStarChannelSettings: oc
    .route({
      method: 'GET',
      path: '/guest_star/channel_settings',
      tags: ['Guest Star'],
      summary:
        'BETA Gets the channel settings for configuration of the Guest Star feature for a particular host.',
      description:
        'BETA Gets the channel settings for configuration of the Guest Star feature for a particular host.\n\n__Authorization:__\n\n* Query parameter `moderator_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:read:guest_star`, `channel:manage:guest_star`, `moderator:read:guest_star` or `moderator:manage:guest_star`',
      successDescription: 'Successfully retrieved the Guest Star settings.',
    })
    .input(v.object({ broadcaster_id: v.string(), moderator_id: v.string() }))
    .output(GetChannelGuestStarSettingsResponseSchema),
  putGuestStarChannelSettings: oc
    .route({
      method: 'PUT',
      path: '/guest_star/channel_settings',
      tags: ['Guest Star'],
      summary:
        'BETA Mutates the channel settings for configuration of the Guest Star feature for a particular host.',
      description:
        'BETA Mutates the channel settings for configuration of the Guest Star feature for a particular host.\n\n__Authorization:__\n\n* Query parameter `broadcaster_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:manage:guest_star`',
      successStatus: 204,
      successDescription:
        "Successfully updated channel settings\n\n__Examples__\n\n_Request:_\n\nUpdate browser source layout settings\n\n```bash\ncurl -X PUT `https://api.twitch.tv/helix/guest_star/channel_settings?broadcaster_id=9321049&group_layout=TILED_LAYOUT` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```\n\n_Request:_\n\nDisable moderator control of slot live setting\n\n```bash\ncurl -X PUT `https://api.twitch.tv/helix/guest_star/channel_settings?broadcaster_id=9321049&is_moderator_send_live_enabled=false` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```\n\n_Request:_\n\nUpdate max slot count\n\n```bash\ncurl -X PUT `https://api.twitch.tv/helix/guest_star/channel_settings?broadcaster_id=9321049&slot_count=6` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```\n\n_Request:_\n\nRegenerate browser sources\n\n```bash\ncurl -X PUT `https://api.twitch.tv/helix/guest_star/channel_settings?broadcaster_id=9321049&regenerate_browser_sources=true` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        is_moderator_send_live_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag determining if Guest Star moderators have access to control whether a guest is live once assigned to a slot.',
            ),
          ),
        ),
        slot_count: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Number of slots the Guest Star call interface will allow the host to add to a call. Required to be between 1 and 6.',
            ),
          ),
        ),
        is_browser_source_audio_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag determining if Browser Sources subscribed to sessions on this channel should output audio',
            ),
          ),
        ),
        group_layout: v.optional(
          v.pipe(
            v.picklist([
              'TILED_LAYOUT',
              'SCREENSHARE_LAYOUT',
              'HORIZONTAL_LAYOUT',
              'VERTICAL_LAYOUT',
            ]),
            v.description(
              'This setting determines how the guests within a session should be laid out within the browser source. Can be one of the following values:   \n  \n* `TILED_LAYOUT`: All live guests are tiled within the browser source with the same size.\n* `SCREENSHARE_LAYOUT`: All live guests are tiled within the browser source with the same size. If there is an active screen share, it is sized larger than the other guests.\n* `HORIZONTAL_LAYOUT`: All live guests are arranged in a horizontal bar within the browser source\n* `VERTICAL_LAYOUT`: All live guests are arranged in a vertical bar within the browser source',
            ),
          ),
        ),
        regenerate_browser_sources: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Flag determining if Guest Star should regenerate the auth token associated with the channel’s browser sources. Providing a true value for this will immediately invalidate all browser sources previously configured in your streaming software.',
            ),
          ),
        ),
      }),
    ),
  getGuestStarSession: oc
    .route({
      method: 'GET',
      path: '/guest_star/session',
      tags: ['Guest Star'],
      summary:
        'BETA Gets information about an ongoing Guest Star session for a particular channel.',
      description:
        'BETA Gets information about an ongoing Guest Star session for a particular channel.\n\n__Authorization:__\n\n* Requires OAuth Scope: `channel:read:guest_star`, `channel:manage:guest_star`, `moderator:read:guest_star` or `moderator:manage:guest_star`\n* Guests must be either invited or assigned a slot within the session',
      successDescription: 'Successfully retrieved the Guest Star session.',
    })
    .input(v.object({ broadcaster_id: v.string(), moderator_id: v.string() }))
    .output(GetGuestStarSessionResponseSchema),
  postGuestStarSession: oc
    .route({
      method: 'POST',
      path: '/guest_star/session',
      tags: ['Guest Star'],
      summary: 'BETA Programmatically creates a Guest Star session on behalf of the broadcaster.',
      description:
        'BETA Programmatically creates a Guest Star session on behalf of the broadcaster. Requires the broadcaster to be present in the call interface, or the call will be ended automatically.\n\n__Authorization:__\n\n* Query parameter `broadcaster_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:manage:guest_star`',
      successDescription: 'Successfully started the Guest Star session.',
    })
    .input(v.object({ broadcaster_id: v.string() }))
    .output(CreateGuestStarSessionResponseSchema),
  deleteGuestStarSession: oc
    .route({
      method: 'DELETE',
      path: '/guest_star/session',
      tags: ['Guest Star'],
      summary: 'BETA Programmatically ends a Guest Star session on behalf of the broadcaster.',
      description:
        'BETA Programmatically ends a Guest Star session on behalf of the broadcaster. Performs the same action as if the host clicked the “End Call” button in the Guest Star UI.\n\n__Authorization:__\n\n* Query parameter `broadcaster_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:manage:guest_star`',
      successDescription: 'Successfully ended the Guest Star session.',
    })
    .input(v.object({ broadcaster_id: v.string(), session_id: v.string() }))
    .output(EndGuestStarSessionResponseSchema),
  getGuestStarInvites: oc
    .route({
      method: 'GET',
      path: '/guest_star/invites',
      tags: ['Guest Star'],
      summary: 'BETA Provides the caller with a list of pending invites to a Guest Star session.',
      description:
        'BETA Provides the caller with a list of pending invites to a Guest Star session, including the invitee’s ready status while joining the waiting room.\n\n__Authorization:__\n\n* Query parameter `broadcaster_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:read:guest_star`, `channel:manage:guest_star`, `moderator:read:guest_star` or `moderator:manage:guest_star`',
      successDescription: 'Successfully retrieved the broadcaster’s Guest Star invites.',
    })
    .input(
      v.object({ broadcaster_id: v.string(), moderator_id: v.string(), session_id: v.string() }),
    )
    .output(GetGuestStarInvitesResponseSchema),
  postGuestStarInvites: oc
    .route({
      method: 'POST',
      path: '/guest_star/invites',
      tags: ['Guest Star'],
      summary:
        'BETA Sends an invite to a specified guest on behalf of the broadcaster for a Guest Star session in progress.',
      description:
        'BETA Sends an invite to a specified guest on behalf of the broadcaster for a Guest Star session in progress.\n\n__Authorization:__\n\n* Query parameter `moderator_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:manage:guest_star` or `moderator:manage:guest_star`',
      successStatus: 204,
      successDescription:
        "Successfully sent the Guest Star invite\n\n__Examples__\n\n_Request:_\n\nInvite user to Guest Star session\n\n```bash\ncurl -X POST `https://api.twitch.tv/helix/guest_star/invites?broadcaster_id=9321049&moderator_id=9321049&session_id=2KFRQbFtpmfyD3IevNRnCzOPRJI&guest_id=144601104` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        session_id: v.string(),
        guest_id: v.string(),
      }),
    ),
  deleteGuestStarInvites: oc
    .route({
      method: 'DELETE',
      path: '/guest_star/invites',
      tags: ['Guest Star'],
      summary: 'BETA Revokes a previously sent invite for a Guest Star session.',
      description:
        'BETA Revokes a previously sent invite for a Guest Star session.\n\n__Authorization:__\n\n* Query parameter `moderator_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:manage:guest_star` or `moderator:manage:guest_star`',
      successStatus: 204,
      successDescription:
        "Successfully deleted the Guest Star invite\n\n__Examples__\n\n_Request:_\n\nRemove invite to session\n\n```bash\ncurl -X DELETE `https://api.twitch.tv/helix/guest_star/invites?broadcaster_id=9321049&moderator_id=9321049&session_id=2KFRQbFtpmfyD3IevNRnCzOPRJI&guest_id=144601104` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        session_id: v.string(),
        guest_id: v.string(),
      }),
    ),
  postGuestStarSlot: oc
    .route({
      method: 'POST',
      path: '/guest_star/slot',
      tags: ['Guest Star'],
      summary:
        'BETA Allows a previously invited user to be assigned a slot within the active Guest Star session.',
      description:
        'BETA Allows a previously invited user to be assigned a slot within the active Guest Star session, once that guest has indicated they are ready to join.\n\n__Authorization:__\n\n* Query parameter `moderator_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:manage:guest_star` or `moderator:manage:guest_star`',
      successStatus: 204,
      successDescription:
        "Successfuly assigned guest to slot\n\n__Examples__\n\n_Request:_\n\nAssign invited user to slot\n\n```bash\ncurl -X POST `https://api.twitch.tv/helix/guest_star/slot?broadcaster_id=9321049&moderator_id=9321049&session_id=2KFRQbFtpmfyD3IevNRnCzOPRJI&guest_id=144601104&slot_id=1` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        session_id: v.string(),
        guest_id: v.string(),
        slot_id: v.string(),
      }),
    ),
  deleteGuestStarSlot: oc
    .route({
      method: 'DELETE',
      path: '/guest_star/slot',
      tags: ['Guest Star'],
      summary:
        'BETA Allows a caller to remove a slot assignment from a user participating in an active Guest Star session.',
      description:
        'BETA Allows a caller to remove a slot assignment from a user participating in an active Guest Star session. This revokes their access to the session immediately and disables their access to publish or subscribe to media within the session.\n\n__Authorization:__\n\n* Query parameter `moderator_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:manage:guest_star` or `moderator:manage:guest_star`',
      successStatus: 204,
      successDescription:
        "Successfuly removed user from slot\n\n__Examples__\n\n_Request:_\n\nRemove user from slot\n\n```bash\ncurl -X DELETE `https://api.twitch.tv/helix/guest_star/slot?broadcaster_id=9321049&moderator_id=9321049&session_id=2KFRQbFtpmfyD3IevNRnCzOPRJI&session_id=2KFRQbFtpmfyD3IevNRnCzOPRJI&guest_id=144601104&slot_id=1` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        session_id: v.string(),
        guest_id: v.string(),
        slot_id: v.string(),
        should_reinvite_guest: v.optional(v.string()),
      }),
    ),
  patchGuestStarSlot: oc
    .route({
      method: 'PATCH',
      path: '/guest_star/slot',
      tags: ['Guest Star'],
      summary:
        'BETA Allows a user to update the assigned slot for a particular user within the active Guest Star session.',
      description:
        'BETA Allows a user to update the assigned slot for a particular user within the active Guest Star session.\n\n__Authorization:__\n\n* Query parameter `moderator_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:manage:guest_star` or `moderator:manage:guest_star`',
      successStatus: 204,
      successDescription:
        "Successfuly updated slot(s)\n\n__Examples__\n\n_Request:_\n\nMove slot assignment to a new slot ID\n\n```bash\ncurl -X PATCH `https://api.twitch.tv/helix/guest_star/slot?broadcaster_id=9321049&moderator_id=9321049&session_id=2KFRQbFtpmfyD3IevNRnCzOPRJI&source_slot_id=1&destination_slot_id=2` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        session_id: v.string(),
        source_slot_id: v.string(),
        destination_slot_id: v.optional(v.string()),
      }),
    ),
  patchGuestStarSlotSettings: oc
    .route({
      method: 'PATCH',
      path: '/guest_star/slot_settings',
      tags: ['Guest Star'],
      summary:
        'BETA Allows a user to update slot settings for a particular guest within a Guest Star session.',
      description:
        'BETA Allows a user to update slot settings for a particular guest within a Guest Star session, such as allowing the user to share audio or video within the call as a host. These settings will be broadcasted to all subscribers which control their view of the guest in that slot. One or more of the optional parameters to this API can be specified at any time.\n\n__Authorization:__\n\n* Query parameter `moderator_id` must match the `user_id` in the [User-Access token](https://dev.twitch.tv/docs/authentication#user-access-tokens)\n* Requires OAuth Scope: `channel:manage:guest_star` or `moderator:manage:guest_star`',
      successStatus: 204,
      successDescription:
        "Successfuly updated slot settings\n\n__Examples__\n\n_Request:_\n\nUpdate slot settings to enable slot in broadcasting software\n\n```bash\ncurl -X PATCH `https://api.twitch.tv/helix/guest_star/slot_settings?broadcaster_id=9321049&moderator_id=9321049&session_id=2KFRQbFtpmfyD3IevNRnCzOPRJI&slot_id=1&is_audio_enabled=false` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```\n\n_Request:_\n\nMute a slot’s audio for a guest\n\n```bash\ncurl -X PATCH `https://api.twitch.tv/helix/guest_star/slot_settings?broadcaster_id=9321049&moderator_id=9321049&session_id=2KFRQbFtpmfyD3IevNRnCzOPRJI&slot_id=1&is_live=true` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```\n\n_Request:_\n\nAllow slot audio to be unmuted by a guest. **NOTE**: This operation does not immediately unmute the guest. The guest will be notified they can unmute themselves when ready.\n\n```bash\ncurl -X PATCH `https://api.twitch.tv/helix/guest_star/slot_settings?broadcaster_id=9321049&moderator_id=9321049&session_id=2KFRQbFtpmfyD3IevNRnCzOPRJI&slot_id=1&is_audio_enabled=true` \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        session_id: v.string(),
        slot_id: v.string(),
        is_audio_enabled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        is_video_enabled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        is_live: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        volume: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
  getHypetrainStatus: oc
    .route({
      method: 'GET',
      path: '/hypetrain/status',
      tags: ['Hype Train'],
      summary: 'Gets the status of a Hype Train for the specified broadcaster.',
      description:
        'Get the status of a Hype Train for the specified broadcaster.\n\n__Authorization:__\n\n* Requires an [user access token](https://dev.twitch.tv/docs/authentication/#user-access-tokens).\n* Requires OAuth Scope: `channel:read:hype_train`.\n* Requires that `broadcaster_id` and `user_id` match in the User-Access token.',
      successDescription: 'Successfully retrieved the status object.',
    })
    .input(v.object({ broadcaster_id: v.string() }))
    .output(GetHypeTrainStatusResponseSchema),
  postModerationEnforcementsStatus: oc
    .route({
      method: 'POST',
      path: '/moderation/enforcements/status',
      tags: ['Moderation'],
      summary: 'Checks whether AutoMod would flag the specified message for review.',
      description:
        'Checks whether AutoMod would flag the specified message for review.\n\nAutoMod is a moderation tool that holds inappropriate or harassing chat messages for moderators to review. Moderators approve or deny the messages that AutoMod flags; only approved messages are released to chat. AutoMod detects misspellings and evasive language automatically. For information about AutoMod, see [How to Use AutoMod](https://help.twitch.tv/s/article/how-to-use-automod).\n\n**Rate Limits**: Rates are limited per channel based on the account type rather than per access token.\n\n| Account type | Limit per minute | Limit per hour |\n| - | - | - |\n| Normal | 5 | 50 |\n| Affiliate | 10 | 100 |\n| Partner | 30 | 300 |\n\n\nThe above limits are in addition to the standard [Twitch API rate limits](https://dev.twitch.tv/docs/api/guide#twitch-rate-limits). The rate limit headers in the response represent the Twitch rate limits and not the above limits.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderation:read** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderation:read** scope for the user represented by the `broadcaster_id` query parameter.',
      successDescription: 'Successfully checked the messages.',
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        data: v.pipe(
          v.array(
            v.object({
              msg_id: v.pipe(
                v.string(),
                v.description(
                  'A caller-defined ID used to correlate this message with the same message in the response.',
                ),
              ),
              msg_text: v.pipe(v.string(), v.description('The message to check.')),
            }),
          ),
          v.description(
            'The list of messages to check. The list must contain at least one message and may contain up to a maximum of 100 messages.',
          ),
        ),
      }),
    )
    .output(CheckAutoModStatusResponseSchema),
  postModerationAutomodMessage: oc
    .route({
      method: 'POST',
      path: '/moderation/automod/message',
      tags: ['Moderation'],
      summary: 'Allow or deny the message that AutoMod flagged for review.',
      description:
        'Allow or deny the message that AutoMod flagged for review. For information about AutoMod, see [How to Use AutoMod](https://help.twitch.tv/s/article/how-to-use-automod).\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:automod** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:manage:automod** scope for the user represented by the `user_id` query parameter.',
      successStatus: 204,
      successDescription:
        'Successfully approved or denied the message.\n\n__Examples__\n\n_Request:_\n\n```bash\ncurl -X POST \'https://api.twitch.tv/helix/moderation/automod/message\' \\\n-H \'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y\' \\\n-H \'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2\' \\\n-H \'Content-Type: application/json\' \\\n-d \'{\n  "user_id": "9327994",\n  "msg_id": "836013710",\n  "action": "ALLOW"\n}\'\n```',
    })
    .input(ManageHeldAutoModMessagesBodySchema),
  getModerationAutomodSettings: oc
    .route({
      method: 'GET',
      path: '/moderation/automod/settings',
      tags: ['Moderation'],
      summary: 'Gets the broadcaster’s AutoMod settings.',
      description:
        'Gets the broadcaster’s AutoMod settings. The settings are used to automatically block inappropriate or harassing messages from appearing in the broadcaster’s chat room.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:read:automod\\_settings** or **moderator:manage:automod\\_settings** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:read:automod\\_settings** or **moderator:manage:automod\\_settings** scope for the user represented by the `moderator_id` query parameter.',
      successDescription: 'Successfully retrieved the broadcaster’s AutoMod settings.',
    })
    .input(v.object({ broadcaster_id: v.string(), moderator_id: v.string() }))
    .output(GetAutoModSettingsResponseSchema),
  putModerationAutomodSettings: oc
    .route({
      method: 'PUT',
      path: '/moderation/automod/settings',
      tags: ['Moderation'],
      summary: 'Updates the broadcaster’s AutoMod settings.',
      description:
        'Updates the broadcaster’s AutoMod settings. The settings are used to automatically block inappropriate or harassing messages from appearing in the broadcaster’s chat room.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:automod\\_settings** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:manage:automod\\_settings** scope for the user represented by the `moderator_id` query parameter.\n\n__Request Body:__\n\nBecause PUT is an overwrite operation, you must include all the fields that you want set after the operation completes. Typically, you’ll send a GET request, update the fields you want to change, and pass that object in the PUT request.\n\nYou may set either `overall_level` or the individual settings like `aggression`, but not both.\n\nSetting `overall_level` applies default values to the individual settings. However, setting `overall_level` to 4 does not necessarily mean that it applies 4 to all the individual settings. Instead, it applies a set of recommended defaults to the rest of the settings. For example, if you set `overall_level` to 2, Twitch provides some filtering on discrimination and sexual content, but more filtering on hostility (see the first example response).\n\nIf `overall_level` is currently set and you update `swearing` to 3, `overall_level` will be set to **null** and all settings other than `swearing` will be set to 0\\. The same is true if individual settings are set and you update `overall_level` to 3 — all the individual settings are updated to reflect the default level.\n\nNote that if you set all the individual settings to values that match what `overall_level` would have set them to, Twitch changes AutoMod to use the default AutoMod level instead of using the individual settings.\n\nValid values for all levels are from 0 (no filtering) through 4 (most aggressive filtering). These levels affect how aggressively AutoMod holds back messages for moderators to review before they appear in chat or are denied (not shown).',
      successDescription: 'Successfully updated the broadcaster’s AutoMod settings.',
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        aggression: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The Automod level for hostility involving aggression.'),
          ),
        ),
        bullying: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The Automod level for hostility involving name calling or insults.'),
          ),
        ),
        disability: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The Automod level for discrimination against disability.'),
          ),
        ),
        misogyny: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The Automod level for discrimination against women.'),
          ),
        ),
        overall_level: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The default AutoMod level for the broadcaster.'),
          ),
        ),
        race_ethnicity_or_religion: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The Automod level for racial discrimination.'),
          ),
        ),
        sex_based_terms: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The Automod level for sexual content.'),
          ),
        ),
        sexuality_sex_or_gender: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The AutoMod level for discrimination based on sexuality, sex, or gender.',
            ),
          ),
        ),
        swearing: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The Automod level for profanity.'),
          ),
        ),
      }),
    )
    .output(UpdateAutoModSettingsResponseSchema),
  getModerationBanned: oc
    .route({
      method: 'GET',
      path: '/moderation/banned',
      tags: ['Moderation'],
      summary: 'Gets all users that the broadcaster banned or put in a timeout.',
      description:
        'Gets all users that the broadcaster banned or put in a timeout.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderation:read** or **moderator:manage:banned\\_users** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderation:read** or **moderator:manage:banned\\_users** scope for the user represented by the `broadcaster_id` query parameter.',
      successDescription: 'Successfully retrieved the list of banned users.',
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        user_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(GetBannedUsersResponseSchema),
  postModerationBans: oc
    .route({
      method: 'POST',
      path: '/moderation/bans',
      tags: ['Moderation'],
      summary:
        'Bans a user from participating in a broadcaster’s chat room or puts them in a timeout.',
      description:
        'Bans a user from participating in the specified broadcaster’s chat room or puts them in a timeout.\n\nFor information about banning or putting users in a timeout, see [Ban a User](https://help.twitch.tv/s/article/how-to-manage-harassment-in-chat#TheBanFeature) and [Timeout a User](https://help.twitch.tv/s/article/how-to-manage-harassment-in-chat#TheTimeoutFeature).\n\nIf the user is currently in a timeout, you can call this endpoint to change the duration of the timeout or ban them altogether. If the user is currently banned, you cannot call this method to put them in a timeout instead.\n\nTo remove a ban or end a timeout, see [Unban user](https://dev.twitch.tv/docs/api/reference#unban-user).\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:banned\\_users** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:manage:banned\\_users** and **user:bot** scopes for the user represented by the `moderator_id` query parameter.',
      successDescription: 'Successfully banned the user or placed them in a timeout.',
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        data: v.pipe(
          v.object({
            user_id: v.pipe(
              v.string(),
              v.description('The ID of the user to ban or put in a timeout.'),
            ),
            duration: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description(
                  'To ban a user indefinitely, don’t include this field.  \n  \nTo put a user in a timeout, include this field and specify the timeout period, in seconds. The minimum timeout is 1 second and the maximum is 1,209,600 seconds (2 weeks).  \n  \nTo end a user’s timeout early, set this field to 1, or use the [Unban user](https://dev.twitch.tv/docs/api/reference#unban-user) endpoint.',
                ),
              ),
            ),
            reason: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The reason the you’re banning the user or putting them in a timeout. The text is user defined and is limited to a maximum of 500 characters.',
                ),
              ),
            ),
          }),
          v.description('Identifies the user and type of ban.'),
        ),
      }),
    )
    .output(BanUserResponseSchema),
  deleteModerationBans: oc
    .route({
      method: 'DELETE',
      path: '/moderation/bans',
      tags: ['Moderation'],
      summary: 'Removes the ban or timeout that was placed on the specified user.',
      description:
        'Removes the ban or timeout that was placed on the specified user.\n\nTo ban a user, see [Ban user](https://dev.twitch.tv/docs/api/reference#ban-user).\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:banned\\_users** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:manage:banned\\_users** and **user:bot** scopes for the user represented by the `moderator_id` query parameter.',
      successStatus: 204,
      successDescription:
        "Successfully removed the ban or timeout.\n\n__Examples__\n\n_Request:_\n\nRemoves a ban or timeout from a user.\n\n```bash\ncurl -X DELETE 'https://api.twitch.tv/helix/moderation/bans?broadcaster_id=1234&moderator_id=5678&user_id=5432' \\\n-H 'Authorization: Bearer 4a4x78f5wqvkybms7mxfist3jmzul' \\\n-H 'Client-Id: t214nt8z1rdtbj69hyarjvh5mi6fh'\n```",
    })
    .input(v.object({ broadcaster_id: v.string(), moderator_id: v.string(), user_id: v.string() })),
  getModerationUnbanRequests: oc
    .route({
      method: 'GET',
      path: '/moderation/unban_requests',
      tags: ['Moderation'],
      summary: 'Gets a list of unban requests for a broadcaster’s channel.',
      description:
        'Gets a list of unban requests for a broadcaster’s channel.\n\n__Authorization:__\n\n* Requires a user access token that includes the **moderator:read:unban\\_requests** or **moderator:manage:unban\\_requests** scope.\n* Query parameter `moderator_id` must match the `user_id` in the [user access token](https://dev.twitch.tv/docs/authentication/#user-access-tokens).',
      successDescription: 'Successfully retrieved the list of unban requests.',
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        status: v.string(),
        user_id: v.optional(v.string()),
        after: v.optional(v.string()),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(GetUnbanRequestsResponseSchema),
  patchModerationUnbanRequests: oc
    .route({
      method: 'PATCH',
      path: '/moderation/unban_requests',
      tags: ['Moderation'],
      summary: 'Resolves an unban request by approving or denying it.',
      description:
        'Resolves an unban request by approving or denying it.\n\n__Authorization:__\n\n* Requires a user access token that includes the **moderator:manage:unban\\_requests** scope.\n* Query parameter `moderator_id` must match the `user_id` in the[user access token](https://dev.twitch.tv/docs/authentication/#user-access-tokens).',
      successDescription: 'Successfully resolved the unban request.',
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        unban_request_id: v.string(),
        status: v.string(),
        resolution_text: v.optional(v.string()),
      }),
    )
    .output(ResolveUnbanRequestsResponseSchema),
  getModerationBlockedTerms: oc
    .route({
      method: 'GET',
      path: '/moderation/blocked_terms',
      tags: ['Moderation'],
      summary: 'Gets the broadcaster’s list of non-private, blocked words or phrases.',
      description:
        'Gets the broadcaster’s list of non-private, blocked words or phrases. These are the terms that the broadcaster or moderator added manually or that were denied by AutoMod.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:read:blocked\\_terms** or **moderator:manage:blocked\\_terms** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:read:blocked\\_terms** or **moderator:manage:blocked\\_terms** scope for the user represented by the `moderator_id` query parameter.',
      successDescription: 'Successfully retrieved the list of blocked terms.',
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        after: v.optional(v.string()),
      }),
    )
    .output(GetBlockedTermsResponseSchema),
  postModerationBlockedTerms: oc
    .route({
      method: 'POST',
      path: '/moderation/blocked_terms',
      tags: ['Moderation'],
      summary: 'Adds a word or phrase to the broadcaster’s list of blocked terms.',
      description:
        'Adds a word or phrase to the broadcaster’s list of blocked terms. These are the terms that the broadcaster doesn’t want used in their chat room.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:blocked\\_terms** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:manage:blocked\\_terms** scope for the user represented by the `moderator_id` query parameter.',
      successDescription: 'Successfully retrieved the list of blocked terms.',
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        text: v.pipe(
          v.string(),
          v.description(
            'The word or phrase to block from being used in the broadcaster’s chat room. The term must contain a minimum of 2 characters and may contain up to a maximum of 500 characters.  \n  \nTerms may include a wildcard character (\\*). The wildcard character must appear at the beginning or end of a word or set of characters. For example, \\*foo or foo\\*.  \n  \nIf the blocked term already exists, the response contains the existing blocked term.',
          ),
        ),
      }),
    )
    .output(AddBlockedTermResponseSchema),
  deleteModerationBlockedTerms: oc
    .route({
      method: 'DELETE',
      path: '/moderation/blocked_terms',
      tags: ['Moderation'],
      summary: 'Removes the word or phrase from the broadcaster’s list of blocked terms.',
      description:
        'Removes the word or phrase from the broadcaster’s list of blocked terms.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:blocked\\_terms** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:manage:blocked\\_terms** scope for the user represented by the `moderator_id` query parameter.',
      successStatus: 204,
      successDescription:
        "Successfully removed the blocked term. Also returned if the ID is not found.\n\n__Examples__\n\n_Request:_\n\nDeletes the specified blocked term.\n\n```bash\ncurl -X DELETE 'https://api.twitch.tv/helix/moderation/blocked_terms?broadcaster_id=1234&moderator_id=5678&id=c9fc79b8-0f63-4ef7-9d38-efd811e74ac2' \\ \n-H 'Authorization: Bearer f4otqljtpbpg24v41v9gechs4yvwy' \\\n-H 'Client-Id: t214nt8z1rdtbj69hyarjvh5mi6fh'\n```",
    })
    .input(v.object({ broadcaster_id: v.string(), moderator_id: v.string(), id: v.string() })),
  deleteModerationChat: oc
    .route({
      method: 'DELETE',
      path: '/moderation/chat',
      tags: ['Moderation'],
      summary:
        'Removes a single chat message or all chat messages from the broadcaster’s chat room.',
      description:
        'Removes a single chat message or all chat messages from the broadcaster’s chat room.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:chat\\_messages** scope.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:manage:chat\\_messages** scope for the user represented by the `moderator_id` query parameter.',
      successStatus: 204,
      successDescription:
        "Successfully removed the specified messages.\n\n__Examples__\n\n_Request:_\n\nRemoves all messages from the broadcaster’s chat room (doesn’t include the _message\\_id_ query parameter).\n\n```bash\ncurl -X DELETE 'https://api.twitch.tv/helix/moderation/chat?broadcaster_id=11111&moderator_id=44444' \\\n-H 'Authorization: Bearer f4otqljtpbpg24v41v9gechs4yvwy' \\\n-H 'Client-Id: t214nt8z1rdtbj69hyarjvh5mi6fh'\n```\n\nRemoves the specified message from the broadcaster’s chat room.\n\n```bash\ncurl -X DELETE 'https://api.twitch.tv/helix/moderation/chat?broadcaster_id=11111&moderator_id=44444&message_id=abc-123-def' \\ \n-H 'Authorization: Bearer f4otqljtpbpg24v41v9gechs4yvwy' \\\n-H 'Client-Id: t214nt8z1rdtbj69hyarjvh5mi6fh'\n```",
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        message_id: v.optional(v.string()),
      }),
    ),
  getModerationChannels: oc
    .route({
      method: 'GET',
      path: '/moderation/channels',
      tags: ['Moderation'],
      summary: 'Gets a list of channels that the specified user has moderator privileges in.',
      description:
        'Gets a list of channels that the specified user has moderator privileges in.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:read:moderated\\_channels**. The user ID associated with the token must match the `user_id` in the query parameter.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **user:read:moderated\\_channels** scope for the user represented by the `user_id` query parameter.',
      successDescription: 'Successfully retrieved the list of moderated channels.',
    })
    .input(
      v.object({
        user_id: v.string(),
        after: v.optional(v.string()),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    )
    .output(GetModeratedChannelsResponseSchema),
  getModerationModerators: oc
    .route({
      method: 'GET',
      path: '/moderation/moderators',
      tags: ['Moderation'],
      summary: 'Gets all users allowed to moderate the broadcaster’s chat room.',
      description:
        'Gets all users allowed to moderate the broadcaster’s chat room.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderation:read** scope. If your app also adds and removes moderators, you can use the **channel:manage:moderators** scope instead.',
      successDescription: 'Successfully retrieved the list of moderators.',
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        user_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        first: v.optional(v.string()),
        after: v.optional(v.string()),
      }),
    )
    .output(GetModeratorsResponseSchema),
  postModerationModerators: oc
    .route({
      method: 'POST',
      path: '/moderation/moderators',
      tags: ['Moderation'],
      summary: 'Adds a moderator to the broadcaster’s chat room.',
      description:
        'Adds a moderator to the broadcaster’s chat room.\n\n**Rate Limits**: The broadcaster may add a maximum of 10 moderators within a 10-second window.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:moderators** scope.',
      successStatus: 204,
      successDescription:
        "Successfully added the moderator.\n\n__Examples__\n\n_Request:_\n\n```bash\ncurl -X POST 'https://api.twitch.tv/helix/moderation/moderators?broadcaster_id=11111&user_id=44444' \\\n-H 'Authorization: Bearer kpvy3cjboyptmdkiacwr0c19hotn5s' \\\n-H 'Client-Id: hof5gwx0su6owfnys0nyan9c87zr6t'\n```",
    })
    .input(v.object({ broadcaster_id: v.string(), user_id: v.string() })),
  deleteModerationModerators: oc
    .route({
      method: 'DELETE',
      path: '/moderation/moderators',
      tags: ['Moderation'],
      summary: 'Removes a moderator from the broadcaster’s chat room.',
      description:
        'Removes a moderator from the broadcaster’s chat room.\n\n**Rate Limits**: The broadcaster may remove a maximum of 10 moderators within a 10-second window.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:moderators** scope.',
      successStatus: 204,
      successDescription:
        "Successfully removed the moderator.\n\n__Examples__\n\n_Request:_\n\n```bash\ncurl -X DELETE 'https://api.twitch.tv/helix/moderation/moderators?broadcaster_id=11111&user_id=44444' \\\n-H 'Authorization: Bearer kpvy3cjboyptmdkiacwr0c19hotn5s' \\\n-H 'Client-Id: hof5gwx0su6owfnys0nyan9c87zr6t'\n```",
    })
    .input(v.object({ broadcaster_id: v.string(), user_id: v.string() })),
  getChannelsVips: oc
    .route({
      method: 'GET',
      path: '/channels/vips',
      tags: ['Moderation'],
      summary: 'Gets a list of the broadcaster’s VIPs.',
      description:
        'Gets a list of the broadcaster’s VIPs.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:vips** scope. If your app also adds and removes VIP status, you can use the **channel:manage:vips** scope instead.',
      successDescription: 'Successfully retrieved the broadcaster’s list of VIPs.',
    })
    .input(
      v.object({
        user_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        broadcaster_id: v.string(),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        after: v.optional(v.string()),
      }),
    )
    .output(GetVIPsResponseSchema),
  postChannelsVips: oc
    .route({
      method: 'POST',
      path: '/channels/vips',
      tags: ['Moderation'],
      summary: 'Adds the specified user as a VIP in the broadcaster’s channel.',
      description:
        'Adds the specified user as a VIP in the broadcaster’s channel.\n\n**Rate Limits**: The broadcaster may add a maximum of 10 VIPs within a 10-second window.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:vips** scope.',
      successStatus: 204,
      successDescription:
        "Successfully added the VIP.\n\n__Examples__\n\n_Request:_\n\nAdds a VIP to the broadcaster’s chat room.\n\n```bash\ncurl -X POST 'https://api.twitch.tv/helix/channels/vips?broadcaster_id=123&user_id=456' \\\n-H 'Authorization: Bearer kpvy3cjboyptmdkiacwr0c19hotn5s' \\\n-H 'Client-Id: hof5gwx0su6owfnys0nyan9c87zr6t'\n```",
    })
    .input(v.object({ user_id: v.string(), broadcaster_id: v.string() })),
  deleteChannelsVips: oc
    .route({
      method: 'DELETE',
      path: '/channels/vips',
      tags: ['Moderation'],
      summary: 'Removes the specified user as a VIP in the broadcaster’s channel.',
      description:
        'Removes the specified user as a VIP in the broadcaster’s channel.\n\nIf the broadcaster is removing the user’s VIP status, the ID in the _broadcaster\\_id_ query parameter must match the user ID in the access token; otherwise, if the user is removing their VIP status themselves, the ID in the _user\\_id_ query parameter must match the user ID in the access token.\n\n**Rate Limits**: The broadcaster may remove a maximum of 10 VIPs within a 10-second window.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:vips** scope.',
      successStatus: 204,
      successDescription:
        "Successfully removed the VIP status from the user.\n\n__Examples__\n\n_Request:_\n\nRemoves the VIP user from the broadcaster’s channel.\n\n```bash\ncurl -X DELETE 'https://api.twitch.tv/helix/channels/vips?broadcaster_id=123&user_id=456' \\\n-H 'Authorization: Bearer kpvy3cjboyptmdkiacwr0c19hotn5s' \\\n-H 'Client-Id: hof5gwx0su6owfnys0nyan9c87zr6t'\n```",
    })
    .input(v.object({ user_id: v.string(), broadcaster_id: v.string() })),
  getModerationShieldMode: oc
    .route({
      method: 'GET',
      path: '/moderation/shield_mode',
      tags: ['Moderation'],
      summary: 'Gets the broadcaster’s Shield Mode activation status.',
      description:
        'Gets the broadcaster’s Shield Mode activation status.\n\nTo receive notification when the broadcaster activates and deactivates Shield Mode, subscribe to the [channel.shield\\_mode.begin](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#channelshield%5Fmodebegin) and [channel.shield\\_mode.end](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#channelshield%5Fmodeend) subscription types.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:read:shield\\_mode** or **moderator:manage:shield\\_mode** scope. The user ID associated with the token must match the `moderator_id` in the query parameter.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:read:shield\\_mode** or **moderator:manage:shield\\_mode** scope for the user represented by the `moderator_id` query parameter.',
      successDescription: 'Successfully retrieved the broadcaster’s Shield Mode activation status.',
    })
    .input(v.object({ broadcaster_id: v.string(), moderator_id: v.string() }))
    .output(GetShieldModeStatusResponseSchema),
  putModerationShieldMode: oc
    .route({
      method: 'PUT',
      path: '/moderation/shield_mode',
      tags: ['Moderation'],
      summary: 'Activates or deactivates the broadcaster’s Shield Mode.',
      description:
        'Activates or deactivates the broadcaster’s Shield Mode.\n\nTwitch’s Shield Mode feature is like a panic button that broadcasters can push to protect themselves from chat abuse coming from one or more accounts. When activated, Shield Mode applies the overrides that the broadcaster configured in the Twitch UX. If the broadcaster hasn’t configured Shield Mode, it applies default overrides.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:shield\\_mode** scope. The user ID associated with the token must match the `moderator_id` in the query parameter.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:manage:shield\\_mode** scope for the user represented by the `moderator_id` query parameter.',
      successDescription: 'Successfully updated the broadcaster’s Shield Mode status.',
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        is_active: v.pipe(
          v.boolean(),
          v.description(
            'A Boolean value that determines whether to activate Shield Mode. Set to **true** to activate Shield Mode; otherwise, **false** to deactivate Shield Mode.',
          ),
        ),
      }),
    )
    .output(UpdateShieldModeStatusResponseSchema),
  postModerationWarnings: oc
    .route({
      method: 'POST',
      path: '/moderation/warnings',
      tags: ['Moderation'],
      summary:
        'Warns a user in the specified broadcaster’s chat room, preventing them from chat interaction until the warning is acknowledged.',
      description:
        'Warns a user in the specified broadcaster’s chat room, preventing them from chat interaction until the warning is acknowledged. New warnings can be issued to a user when they already have a warning in the channel (new warning will replace old warning).\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:warnings** scope. The user ID associated with the token must match the `moderator_id` in the query parameter.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **moderator:manage:warnings** scope for the user represented by the `moderator_id` query parameter.',
      successDescription: 'Successfully warn a user.',
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        data: v.pipe(
          v.object({
            user_id: v.pipe(v.string(), v.description('The ID of the twitch user to be warned.')),
            reason: v.pipe(
              v.string(),
              v.description('A custom reason for the warning. **Max 500 chars.**'),
            ),
          }),
          v.description('A list that contains information about the warning.'),
        ),
      }),
    )
    .output(WarnChatUserResponseSchema),
  postModerationSuspiciousUsers: oc
    .route({
      method: 'POST',
      path: '/moderation/suspicious_users',
      tags: ['Moderation'],
      summary: 'NEW Adds a suspicious user status to a chatter on the broadcaster’s channel.',
      description:
        'NEW Adds a suspicious user status to a chatter on the broadcaster’s channel.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:suspicious\\_users** scope.',
      successDescription: 'Successfully applied a suspicious user status.',
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        moderator_id: v.string(),
        user_id: v.pipe(
          v.string(),
          v.description('The ID of the user being given the suspicious status.'),
        ),
        status: v.pipe(
          v.picklist(['ACTIVE_MONITORING', 'RESTRICTED']),
          v.description(
            'The type of suspicious status. Possible values are: ACTIVE\\_MONITORING, RESTRICTED',
          ),
        ),
      }),
    )
    .output(AddSuspiciousStatusToChatUserResponseSchema),
  deleteModerationSuspiciousUsers: oc
    .route({
      method: 'DELETE',
      path: '/moderation/suspicious_users',
      tags: ['Moderation'],
      summary: 'NEW Remove a suspicious user status from a chatter on broadcaster’s channel.',
      description:
        'NEW Remove a suspicious user status from a chatter on broadcaster’s channel.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **moderator:manage:suspicious\\_users** scope.',
      successDescription: 'Successfully removed a suspicious user status.',
    })
    .input(v.object({ broadcaster_id: v.string(), moderator_id: v.string(), user_id: v.string() }))
    .output(RemoveSuspiciousStatusFromChatUserResponseSchema),
  getPolls: oc
    .route({
      method: 'GET',
      path: '/polls',
      tags: ['Polls'],
      summary: 'Gets a list of polls that the broadcaster created.',
      description:
        'Gets a list of polls that the broadcaster created.\n\nPolls are available for 90 days after they’re created.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:polls** or **channel:manage:polls** scope.',
      successDescription: "Successfully retrieved the broadcaster's polls.",
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        first: v.optional(v.string()),
        after: v.optional(v.string()),
      }),
    )
    .output(GetPollsResponseSchema),
  postPolls: oc
    .route({
      method: 'POST',
      path: '/polls',
      tags: ['Polls'],
      summary: 'Creates a poll that viewers in the broadcaster’s channel can vote on.',
      description:
        'Creates a poll that viewers in the broadcaster’s channel can vote on.\n\nThe poll begins as soon as it’s created. You may run only one poll at a time.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:polls** scope.',
      successDescription: 'Successfully created the poll.',
    })
    .input(CreatePollBodySchema)
    .output(CreatePollResponseSchema),
  patchPolls: oc
    .route({
      method: 'PATCH',
      path: '/polls',
      tags: ['Polls'],
      summary: 'End an active poll.',
      description:
        'Ends an active poll. You have the option to end it or end it and archive it.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:polls** scope.',
      successDescription: 'Successfully ended the poll.',
    })
    .input(EndPollBodySchema)
    .output(EndPollResponseSchema),
  getPredictions: oc
    .route({
      method: 'GET',
      path: '/predictions',
      tags: ['Predictions'],
      summary: 'Gets a list of Channel Points Predictions that the broadcaster created.',
      description:
        'Gets a list of Channel Points Predictions that the broadcaster created.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:predictions** or **channel:manage:predictions** scope.',
      successDescription: 'Successfully retrieved the list of predictions.',
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        first: v.optional(v.string()),
        after: v.optional(v.string()),
      }),
    )
    .output(GetPredictionsResponseSchema),
  postPredictions: oc
    .route({
      method: 'POST',
      path: '/predictions',
      tags: ['Predictions'],
      summary: 'Create a Channel Points Prediction.',
      description:
        'Creates a Channel Points Prediction.\n\nWith a Channel Points Prediction, the broadcaster poses a question and viewers try to predict the outcome. The prediction runs as soon as it’s created. The broadcaster may run only one prediction at a time.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:predictions** scope.',
      successDescription: 'Successfully created the Channel Points Prediction.',
    })
    .input(CreatePredictionBodySchema)
    .output(CreatePredictionResponseSchema),
  patchPredictions: oc
    .route({
      method: 'PATCH',
      path: '/predictions',
      tags: ['Predictions'],
      summary: 'Locks, resolves, or cancels a Channel Points Prediction.',
      description:
        'Locks, resolves, or cancels a Channel Points Prediction.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:predictions** scope.',
      successDescription: 'Successfully ended the prediction.',
    })
    .input(EndPredictionBodySchema)
    .output(EndPredictionResponseSchema),
  postRaids: oc
    .route({
      method: 'POST',
      path: '/raids',
      tags: ['Raids'],
      summary: 'Raid another channel by sending the broadcaster’s viewers to the targeted channel.',
      description:
        'Raid another channel by sending the broadcaster’s viewers to the targeted channel.\n\nWhen you call the API from a chat bot or extension, the Twitch UX pops up a window at the top of the chat room that identifies the number of viewers in the raid. The raid occurs when the broadcaster clicks **Raid Now** or after the 90-second countdown expires.\n\nTo determine whether the raid successfully occurred, you must subscribe to the [Channel Raid](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#channelraid) event. For more information, see [Get notified when a raid begins](https://dev.twitch.tv/docs/api/raids#get-notified-when-a-raid-begins).\n\nTo cancel a pending raid, use the [Cancel a raid](https://dev.twitch.tv/docs/api/reference#cancel-a-raid) endpoint.\n\n**Rate Limit**: The limit is 10 requests within a 10-minute window.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:raids** scope.',
      successDescription:
        'Successfully requested to start a raid. To determine whether the raid successfully occurred (that is, the broadcaster clicked **Raid Now** or the countdown expired), you must subscribe to the [Channel Raid](https://dev.twitch.tv/docs/eventsub/eventsub-subscription-types#channelraid) event.',
    })
    .input(
      v.object({
        from_broadcaster_id: v.optional(v.string()),
        to_broadcaster_id: v.optional(v.string()),
      }),
    )
    .output(StartARaidResponseSchema),
  deleteRaids: oc
    .route({
      method: 'DELETE',
      path: '/raids',
      tags: ['Raids'],
      summary: 'Cancel a pending raid.',
      description:
        'Cancel a pending raid.\n\nYou can cancel a raid at any point up until the broadcaster clicks **Raid Now** in the Twitch UX or the 90-second countdown expires.\n\n**Rate Limit**: The limit is 10 requests within a 10-minute window.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:raids** scope.',
      successStatus: 204,
      successDescription:
        "The pending raid was successfully canceled.\n\n__Examples__\n\n_Request:_\n\n```bash\ncurl -X DELETE 'https://api.twitch.tv/helix/raids?broadcaster_id=12345678' \\\n-H 'Authorization: Bearer kpvy3cjboyptmdkiacwr0c19hotn5s' \\\n-H 'Client-Id: hof5gwx0su6owfnys0nyan9c87zr6t'\n```",
    })
    .input(v.object({ broadcaster_id: v.string() })),
  getSchedule: oc
    .route({
      method: 'GET',
      path: '/schedule',
      tags: ['Schedule'],
      summary: 'Gets the broadcaster’s streaming schedule.',
      description:
        'Gets the broadcaster’s streaming schedule. You can get the entire schedule or specific segments of the schedule. [Learn More](https://help.twitch.tv/s/article/channel-page-setup#Schedule)\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      successDescription: 'Successfully retrieved the broadcaster’s streaming schedule.',
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        utc_offset: v.optional(v.string()),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        after: v.optional(v.string()),
      }),
    )
    .output(GetChannelStreamScheduleResponseSchema),
  getScheduleIcalendar: oc
    .route({
      method: 'GET',
      path: '/schedule/icalendar',
      tags: ['Schedule'],
      summary: 'Gets the broadcaster’s streaming schedule as an iCalendar.',
      description:
        'Gets the broadcaster’s streaming schedule as an [iCalendar](https://datatracker.ietf.org/doc/html/rfc5545).\n\n__Authorization:__\n\nThe Client-Id and Authorization headers are not required.\n\n__Response Body:__\n\nThe response body contains the iCalendar data (see [RFC5545](https://datatracker.ietf.org/doc/html/rfc5545)).\n\nThe Content-Type response header is set to `text/calendar`.',
      successDescription: 'Successfully retrieved the broadcaster’s schedule as an iCalendar.',
    })
    .input(v.object({ broadcaster_id: v.string() })),
  patchScheduleSettings: oc
    .route({
      method: 'PATCH',
      path: '/schedule/settings',
      tags: ['Schedule'],
      summary: 'Updates the broadcaster’s schedule settings, such as scheduling a vacation.',
      description:
        'Updates the broadcaster’s schedule settings, such as scheduling a vacation.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:schedule** scope.',
      successStatus: 204,
      successDescription:
        "Successfully updated the broadcaster’s schedule settings.\n\n__Examples__\n\n_Request:_\n\nSchedules the broadcaster’s vacation.\n\n```bash\ncurl -X PATCH 'https://api.twitch.tv/helix/schedule/settings?broadcaster_id=141981764&is_vacation_enabled=true&vacation_start_time=2021-05-16T00:00:00Z&vacation_end_time=2021-05-23T00:00:00Z&timezone=America/New_York' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        is_vacation_enabled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        vacation_start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        vacation_end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        timezone: v.optional(v.string()),
      }),
    ),
  postScheduleSegment: oc
    .route({
      method: 'POST',
      path: '/schedule/segment',
      tags: ['Schedule'],
      summary: 'Adds a single or recurring broadcast to the broadcaster’s streaming schedule.',
      description:
        'Adds a single or recurring broadcast to the broadcaster’s streaming schedule. For information about scheduling broadcasts, see [Stream Schedule](https://help.twitch.tv/s/article/channel-page-setup#Schedule).\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:schedule** scope.',
      successDescription: 'Successfully added the broadcast segment.',
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        start_time: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date and time that the broadcast segment starts. Specify the date and time in RFC3339 format (for example, 2021-07-01T18:00:00Z).',
          ),
        ),
        timezone: v.pipe(
          v.string(),
          v.description(
            'The time zone where the broadcast takes place. Specify the time zone using [IANA time zone database](https://www.iana.org/time-zones) format (for example, America/New\\_York).',
          ),
        ),
        duration: v.pipe(
          v.string(),
          v.description(
            'The length of time, in minutes, that the broadcast is scheduled to run. The duration must be in the range 30 through 1380 (23 hours).',
          ),
        ),
        is_recurring: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that determines whether the broadcast recurs weekly. Is **true** if the broadcast recurs weekly. Only partners and affiliates may add non-recurring broadcasts.',
            ),
          ),
        ),
        category_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the category that best represents the broadcast’s content. To get the category ID, use the [Search Categories](https://dev.twitch.tv/docs/api/reference#search-categories) endpoint.',
            ),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The broadcast’s title. The title may contain a maximum of 140 characters.',
            ),
          ),
        ),
      }),
    )
    .output(CreateChannelStreamScheduleSegmentResponseSchema),
  deleteScheduleSegment: oc
    .route({
      method: 'DELETE',
      path: '/schedule/segment',
      tags: ['Schedule'],
      summary: 'Deletes a broadcast from the broadcaster’s streaming schedule.',
      description:
        'Removes a broadcast segment from the broadcaster’s streaming schedule.\n\n**NOTE**: For recurring segments, removing a segment removes all segments in the recurring schedule.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:schedule** scope.',
      successStatus: 204,
      successDescription:
        "Successfully removed the broadcast segment.\n\n__Examples__\n\n_Request:_\n\nRemoves the segment from the broadcaster’s streaming schedule.\n\n```bash\ncurl -X DELETE 'https://api.twitch.tv/helix/schedule/segment?broadcaster_id=141981764&id=eyJzZWdtZW50SUQiOiI4Y2EwN2E2NC0xYTZkLTRjYWItYWE5Ni0xNjIyYzNjYWUzZDkiLCJpc29ZZWFyIjoyMDIxLCJpc29XZWVrIjoyMX0=' \\\n-H 'Authorization: Bearer cfabdegwdoklmawdzdo98xt2fo512y' \\\n-H 'Client-Id: uo6dggojyb8d6soh92zknwmi5ej1q2'\n```",
    })
    .input(v.object({ broadcaster_id: v.string(), id: v.string() })),
  patchScheduleSegment: oc
    .route({
      method: 'PATCH',
      path: '/schedule/segment',
      tags: ['Schedule'],
      summary: 'Updates a scheduled broadcast segment.',
      description:
        'Updates a scheduled broadcast segment.\n\nFor recurring segments, updating a segment’s title, category, duration, and timezone, changes all segments in the recurring schedule, not just the specified segment.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:schedule** scope.',
      successDescription: 'Successfully updated the broadcast segment.',
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        id: v.string(),
        start_time: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time that the broadcast segment starts. Specify the date and time in RFC3339 format (for example, 2022-08-02T06:00:00Z).  \n  \n**NOTE**: Only partners and affiliates may update a broadcast’s start time and only for non-recurring segments.',
            ),
          ),
        ),
        duration: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The length of time, in minutes, that the broadcast is scheduled to run. The duration must be in the range 30 through 1380 (23 hours).',
            ),
          ),
        ),
        category_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the category that best represents the broadcast’s content. To get the category ID, use the [Search Categories](https://dev.twitch.tv/docs/api/reference#search-categories) endpoint.',
            ),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The broadcast’s title. The title may contain a maximum of 140 characters.',
            ),
          ),
        ),
        is_canceled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A Boolean value that indicates whether the broadcast is canceled. Set to **true** to cancel the segment.  \n  \n**NOTE**: For recurring segments, the API cancels the first segment after the current UTC date and time and not the specified segment (unless the specified segment is the next segment after the current UTC date and time).',
            ),
          ),
        ),
        timezone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The time zone where the broadcast takes place. Specify the time zone using [IANA time zone database](https://www.iana.org/time-zones) format (for example, America/New\\_York).',
            ),
          ),
        ),
      }),
    )
    .output(UpdateChannelStreamScheduleSegmentResponseSchema),
  getSearchCategories: oc
    .route({
      method: 'GET',
      path: '/search/categories',
      tags: ['Search'],
      summary: 'Gets the games or categories that match the specified query.',
      description:
        'Gets the games or categories that match the specified query.\n\nTo match, the category’s name must contain all parts of the query string. For example, if the query string is 42, the response includes any category name that contains 42 in the title. If the query string is a phrase like _love computer_, the response includes any category name that contains the words love and computer anywhere in the name. The comparison is case insensitive.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      successDescription:
        'Successfully retrieved the list of category names that matched the specified query string.',
    })
    .input(
      v.object({
        query: v.string(),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        after: v.optional(v.string()),
      }),
    )
    .output(SearchCategoriesResponseSchema),
  getSearchChannels: oc
    .route({
      method: 'GET',
      path: '/search/channels',
      tags: ['Search'],
      summary:
        'Gets the channels that match the specified query and have streamed content within the past 6 months.',
      description:
        'Gets the channels that match the specified query and have streamed content within the past 6 months.\n\nThe fields that the API uses for comparison depends on the value that the _live\\_only_ query parameter is set to. If _live\\_only_ is **false**, the API matches on the broadcaster’s login name. However, if _live\\_only_ is **true**, the API matches on the broadcaster’s name and category name.\n\nTo match, the beginning of the broadcaster’s name or category must match the query string. The comparison is case insensitive. If the query string is angel\\_of\\_death, it matches all names that begin with angel\\_of\\_death. However, if the query string is a phrase like _angel of death_, it matches to names starting with angelofdeath or names starting with angel\\_of\\_death.\n\nBy default, the results include both live and offline channels. To get only live channels set the _live\\_only_ query parameter to **true**.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      successDescription:
        'Successfully retrieved the list of category names that matched the specified query string.',
    })
    .input(
      v.object({
        query: v.string(),
        live_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        after: v.optional(v.string()),
      }),
    )
    .output(SearchChannelsResponseSchema),
  getStreamsKey: oc
    .route({
      method: 'GET',
      path: '/streams/key',
      tags: ['Streams'],
      summary: 'Gets the channel’s stream key.',
      description:
        'Gets the channel’s stream key.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:stream\\_key** scope.',
      successDescription: 'Successfully retrieved the stream’s key.',
    })
    .input(v.object({ broadcaster_id: v.string() }))
    .output(GetStreamKeyResponseSchema),
  getStreams: oc
    .route({
      method: 'GET',
      path: '/streams',
      tags: ['Streams'],
      summary: 'Gets a list of all streams.',
      description:
        'Gets a list of all streams. The list is in descending order by the number of viewers watching the stream. Because viewers come and go during a stream, it’s possible to find duplicate or missing streams in the list as you page through the results.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      successDescription: 'Successfully retrieved the list of streams.',
    })
    .input(
      v.object({
        user_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        user_login: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        game_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        type: v.optional(v.picklist(['all', 'live'])),
        language: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        before: v.optional(v.string()),
        after: v.optional(v.string()),
      }),
    )
    .output(GetStreamsResponseSchema),
  getStreamsFollowed: oc
    .route({
      method: 'GET',
      path: '/streams/followed',
      tags: ['Streams'],
      summary: 'Gets the list of broadcasters that the user follows and that are streaming live.',
      description:
        'Gets the list of broadcasters that the user follows and that are streaming live.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:read:follows** scope.',
      successDescription:
        'Successfully retrieved the list of broadcasters that the user follows and that are streaming live.',
    })
    .input(
      v.object({
        user_id: v.string(),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        after: v.optional(v.string()),
      }),
    )
    .output(GetFollowedStreamsResponseSchema),
  getStreamsMarkers: oc
    .route({
      method: 'GET',
      path: '/streams/markers',
      tags: ['Streams'],
      summary:
        'Gets a list of markers from the user’s most recent stream or from the specified VOD/video.',
      description:
        'Gets a list of markers from the user’s most recent stream or from the specified VOD/video. A marker is an arbitrary point in a live stream that the broadcaster or editor marked, so they can return to that spot later to create video highlights. For more information on these features, see [Creating Highlights and Stream Markers](https://help.twitch.tv/s/article/creating-highlights-and-stream-markers).\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:read:broadcast** or **channel:manage:broadcast** scope.',
      successDescription: 'Successfully retrieved the list of markers.',
    })
    .input(
      v.object({
        user_id: v.optional(v.string()),
        video_id: v.optional(v.string()),
        first: v.optional(v.string()),
        before: v.optional(v.string()),
        after: v.optional(v.string()),
      }),
    )
    .output(GetStreamMarkersResponseSchema),
  postStreamsMarkers: oc
    .route({
      method: 'POST',
      path: '/streams/markers',
      tags: ['Streams'],
      summary: 'Adds a marker to a live stream.',
      description:
        'Adds a marker to a live stream. A marker is an arbitrary point in a live stream that the broadcaster or editor wants to mark, so they can return to that spot later to create video highlights. For more information on these features, see [Creating Highlights and Stream Markers](https://help.twitch.tv/s/article/creating-highlights-and-stream-markers).\n\nYou may not add markers:\n\n* If the stream is not live.\n* If the stream has not enabled video on demand (VOD).\n* If the stream is a rerun of a past broadcast.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:broadcast** scope.',
      successDescription: 'Successfully created the marker.',
    })
    .input(CreateStreamMarkerBodySchema)
    .output(CreateStreamMarkerResponseSchema),
  getSubscriptions: oc
    .route({
      method: 'GET',
      path: '/subscriptions',
      tags: ['Subscriptions'],
      summary: 'Gets a list of users that subscribe to the specified broadcaster.',
      description:
        'Gets a list of users that subscribe to the specified broadcaster.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:subscriptions** scope.\n\nA Twitch extensions may use an app access token if the broadcaster has granted the **channel:read:subscriptions** scope from within the Twitch Extensions manager.',
      successDescription: 'Successfully retrieved the broadcaster’s list of subscribers.',
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        user_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        first: v.optional(v.string()),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(GetBroadcasterSubscriptionsResponseSchema),
  getSubscriptionsUser: oc
    .route({
      method: 'GET',
      path: '/subscriptions/user',
      tags: ['Subscriptions'],
      summary: 'Checks whether the user subscribes to the broadcaster’s channel.',
      description:
        'Checks whether the user subscribes to the broadcaster’s channel.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:read:subscriptions** scope.',
      successDescription: 'The user subscribes to the broadcaster.',
    })
    .input(v.object({ broadcaster_id: v.string(), user_id: v.string() }))
    .output(CheckUserSubscriptionResponseSchema),
  getTagsStreams: oc
    .route({
      method: 'GET',
      path: '/tags/streams',
      tags: ['Tags'],
      summary:
        'Gets the list of all stream tags that Twitch defines. You can also filter the list by one or more tag IDs.',
      description:
        '**IMPORTANT** Twitch is moving from Twitch-defined tags to channel-defined tags. **IMPORTANT** As of February 28, 2023, this endpoint returns an empty array. On July 13, 2023, it will return a 410 response.\n\nGets a list of all stream tags that Twitch defines. The broadcaster may apply any of these to their channel except automatic tags. For an online list of the possible tags, see [List of All Tags](https://www.twitch.tv/directory/all/tags).\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      deprecated: true,
      successDescription: 'Successfully retrieved the list of tags.',
    })
    .input(
      v.object({
        tag_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        after: v.optional(v.string()),
      }),
    )
    .output(GetAllStreamTagsResponseSchema),
  getStreamsTags: oc
    .route({
      method: 'GET',
      path: '/streams/tags',
      tags: ['Tags'],
      summary:
        'Gets the list of stream tags that the broadcaster or Twitch added to their channel.',
      description:
        '**IMPORTANT** Twitch is moving from Twitch-defined tags to channel-defined tags. **IMPORTANT** As of February 28, 2023, this endpoint returns an empty array. On July 13, 2023, it will return a 410 response. If you use this endpoint, please update your code to use [Get Channel Information](https://dev.twitch.tv/docs/api/reference#get-channel-information).\n\nGets the list of stream tags that the broadcaster or Twitch added to their channel.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      deprecated: true,
      successDescription: 'Successfully retrieved the list of tags.',
    })
    .input(v.object({ broadcaster_id: v.string() }))
    .output(GetStreamTagsResponseSchema),
  getTeamsChannel: oc
    .route({
      method: 'GET',
      path: '/teams/channel',
      tags: ['Teams'],
      summary: 'Gets the list of Twitch teams that the broadcaster is a member of.',
      description:
        'Gets the list of Twitch teams that the broadcaster is a member of.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      successDescription: 'Successfully retrieved the list of teams.',
    })
    .input(v.object({ broadcaster_id: v.string() }))
    .output(GetChannelTeamsResponseSchema),
  getTeams: oc
    .route({
      method: 'GET',
      path: '/teams',
      tags: ['Teams'],
      summary: 'Gets information about the specified Twitch team.',
      description:
        'Gets information about the specified Twitch team. [Read More](https://help.twitch.tv/s/article/twitch-teams)\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      successDescription: "Successfully retrieved the team's information.",
    })
    .input(v.object({ name: v.optional(v.string()), id: v.optional(v.string()) }))
    .output(GetTeamsResponseSchema),
  getUsers: oc
    .route({
      method: 'GET',
      path: '/users',
      tags: ['Users'],
      summary: 'Gets information about one or more users.',
      description:
        'Gets information about one or more users.  \n  \nYou may look up users using their user ID, login name, or both but the sum total of the number of users you may look up is 100\\. For example, you may specify 50 IDs and 50 names or 100 IDs or names, but you cannot specify 100 IDs and 100 names.  \n  \nIf you don’t specify IDs or login names, the request returns information about the user in the access token if you specify a user access token.  \n  \nTo include the user’s verified email address in the response, you must use a user access token that includes the **user:read:email** scope.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      successDescription: 'Successfully retrieved the specified users’ information.',
    })
    .input(
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        login: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(GetUsersResponseSchema),
  putUsers: oc
    .route({
      method: 'PUT',
      path: '/users',
      tags: ['Users'],
      summary: 'Updates the user’s information.',
      description:
        'Updates the specified user’s information. The user ID in the OAuth token identifies the user whose information you want to update.\n\nTo include the user’s verified email address in the response, the user access token must also include the **user:read:email** scope.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:edit** scope.',
      successDescription: "Successfully updated the specified user's information.",
    })
    .input(v.object({ description: v.optional(v.string()) }))
    .output(UpdateUserResponseSchema),
  getAuthorizationUsers: oc
    .route({
      method: 'GET',
      path: '/authorization/users',
      tags: ['Users'],
      summary:
        'NEW Gets the authorization scopes that the specified user has granted the application.',
      description:
        'NEW Gets the authorization scopes that the specified user(s) have granted the application.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens).',
      successDescription: 'Successfully retrieved user authorization.',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    )
    .output(GetAuthorizationByUserResponseSchema),
  getUsersBlocks: oc
    .route({
      method: 'GET',
      path: '/users/blocks',
      tags: ['Users'],
      summary: 'Gets the list of users that the broadcaster has blocked.',
      description:
        'Gets the list of users that the broadcaster has blocked. [Read More](https://help.twitch.tv/s/article/how-to-manage-harassment-in-chat?language=en%5FUS#BlockWhispersandMessagesfromStrangers)\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:read:blocked\\_users** scope.',
      successDescription: "Successfully retrieved the broadcaster's list of blocked users.",
    })
    .input(
      v.object({
        broadcaster_id: v.string(),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        after: v.optional(v.string()),
      }),
    )
    .output(GetUserBlockListResponseSchema),
  putUsersBlocks: oc
    .route({
      method: 'PUT',
      path: '/users/blocks',
      tags: ['Users'],
      summary:
        'Blocks the specified user from interacting with or having contact with the broadcaster.',
      description:
        'Blocks the specified user from interacting with or having contact with the broadcaster. The user ID in the OAuth token identifies the broadcaster who is blocking the user.\n\nTo learn more about blocking users, see [Block Other Users on Twitch](https://help.twitch.tv/s/article/how-to-manage-harassment-in-chat?language=en%5FUS#BlockWhispersandMessagesfromStrangers).\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:manage:blocked\\_users** scope.',
      successStatus: 204,
      successDescription:
        "Successfully blocked the user.\n\n__Examples__\n\n_Request:_\n\nBlocks the specified user.\n\n```bash\ncurl -X PUT 'https://api.twitch.tv/helix/users/blocks?target_user_id=198704263' \\\n-H 'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx' \\\n-H 'Client-Id: wbmytr93xzw8zbg0p1izqyzzc5mbiz' \\\n```",
    })
    .input(
      v.object({
        target_user_id: v.string(),
        source_context: v.optional(v.picklist(['chat', 'whisper'])),
        reason: v.optional(v.picklist(['harassment', 'spam', 'other'])),
      }),
    ),
  deleteUsersBlocks: oc
    .route({
      method: 'DELETE',
      path: '/users/blocks',
      tags: ['Users'],
      summary: 'Removes the user from the broadcaster’s list of blocked users.',
      description:
        'Removes the user from the broadcaster’s list of blocked users. The user ID in the OAuth token identifies the broadcaster who’s removing the block.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:manage:blocked\\_users** scope.',
      successStatus: 204,
      successDescription:
        "Successfully removed the block.\n\n__Examples__\n\n_Request:_\n\nUnblocks the specified user.\n\n```bash\ncurl -X DELETE 'https://api.twitch.tv/helix/users/blocks?target_user_id=198704263' \\\n-H 'Authorization: Bearer 2gbdx6oar67tqtcmt49t3wpcgycthx' \\\n-H 'Client-Id: wbmytr93xzw8zbg0p1izqyzzc5mbiz' \\\n```",
    })
    .input(v.object({ target_user_id: v.string() })),
  getUsersExtensionsList: oc
    .route({
      method: 'GET',
      path: '/users/extensions/list',
      tags: ['Users'],
      summary:
        'Gets a list of all extensions (both active and inactive) that the broadcaster has installed.',
      description:
        'Gets a list of all extensions (both active and inactive) that the broadcaster has installed. The user ID in the access token identifies the broadcaster.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:read:broadcast** or **user:edit:broadcast** scope. To include inactive extensions, you must include the **user:edit:broadcast** scope.',
      successDescription: "Successfully retrieved the user's installed extensions.",
    })
    .output(GetUserExtensionsResponseSchema),
  getUsersExtensions: oc
    .route({
      method: 'GET',
      path: '/users/extensions',
      tags: ['Users'],
      summary:
        'Gets the active extensions that the broadcaster has installed for each configuration.',
      description:
        'Gets the active extensions that the broadcaster has installed for each configuration.\n\nNOTE: To include extensions that you have under development, you must specify a user access token that includes the **user:read:broadcast** or **user:edit:broadcast** scope.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      successDescription: "Successfully retrieved the user's active extensions.",
    })
    .input(v.object({ user_id: v.optional(v.string()) }))
    .output(GetUserActiveExtensionsResponseSchema),
  putUsersExtensions: oc
    .route({
      method: 'PUT',
      path: '/users/extensions',
      tags: ['Users'],
      summary: 'Updates an installed extension’s information.',
      description:
        'Updates an installed extension’s information. You can update the extension’s activation state, ID, and version number. The user ID in the access token identifies the broadcaster whose extensions you’re updating.\n\nNOTE: If you try to activate an extension under multiple extension types, the last write wins (and there is no guarantee of write order).\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:edit:broadcast** scope.',
      successDescription: 'Successfully updated the active extensions.',
    })
    .input(UpdateUserExtensionsBodySchema)
    .output(UpdateUserExtensionsResponseSchema),
  getVideos: oc
    .route({
      method: 'GET',
      path: '/videos',
      tags: ['Videos'],
      summary: 'Gets information about one or more published videos.',
      description:
        'Gets information about one or more published videos. You may get videos by ID, by user, or by game/category.\n\nYou may apply several filters to get a subset of the videos. The filters are applied as an AND operation to each video. For example, if _language_ is set to ‘de’ and _game\\_id_ is set to 21779, the response includes only videos that show playing League of Legends by users that stream in German. The filters apply only if you get videos by user ID or game ID.\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).',
      successDescription: 'Successfully retrieved the list of videos.',
    })
    .input(
      v.object({
        id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        user_id: v.optional(v.string()),
        game_id: v.optional(v.string()),
        language: v.optional(v.string()),
        period: v.optional(v.picklist(['all', 'day', 'month', 'week'])),
        sort: v.optional(v.picklist(['time', 'trending', 'views'])),
        type: v.optional(v.picklist(['all', 'archive', 'highlight', 'upload'])),
        first: v.optional(v.string()),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(GetVideosResponseSchema),
  deleteVideos: oc
    .route({
      method: 'DELETE',
      path: '/videos',
      tags: ['Videos'],
      summary: 'Deletes one or more videos.',
      description:
        'Deletes one or more videos. You may delete past broadcasts, highlights, or uploads.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:manage:videos** scope.',
      successDescription: 'Successfully deleted the list of videos.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    )
    .output(DeleteVideosResponseSchema),
  postWhispers: oc
    .route({
      method: 'POST',
      path: '/whispers',
      tags: ['Whispers'],
      summary: 'Sends a whisper message to the specified user.',
      description:
        'Sends a whisper message to the specified user.\n\nNOTE: The user sending the whisper must have a verified phone number (see the **Phone Number** setting in your [Security and Privacy](https://www.twitch.tv/settings/security) settings).\n\nNOTE: The API may silently drop whispers that it suspects of violating Twitch policies. (The API does not indicate that it dropped the whisper; it returns a 204 status code as if it succeeded.)\n\n**Rate Limits**: You may whisper to a maximum of 40 unique recipients per day. Within the per day limit, you may whisper a maximum of 3 whispers per second and a maximum of 100 whispers per minute.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **user:manage:whispers** scope.',
      successStatus: 204,
      successDescription:
        "Successfully sent the whisper message or the message was silently dropped.\n\n__Examples__\n\n_Request:_\n\nSend the user a whisper message.\n\n```bash\ncurl -X POST 'https://api.twitch.tv/helix/whispers?from_user_id=123&to_user_id=456' \\\n-H 'Authorization: Bearer kpvy3cjboyptmdkiacwr0c19hotn5s' \\\n-H 'Client-Id: hof5gwx0su6owfnys0nyan9c87zr6t' \\\n-H 'Content-Type: application/json' \\\n-d '{\"message\":\"hello\"}'\n```",
    })
    .input(
      v.object({
        from_user_id: v.string(),
        to_user_id: v.string(),
        message: v.pipe(
          v.string(),
          v.description(
            "The whisper message to send. The message must not be empty.  \n  \nThe maximum message lengths are:  \n  \n* 500 characters if the user you're sending the message to hasn't whispered you before.\n* 10,000 characters if the user you're sending the message to has whispered you before.\n  \nMessages that exceed the maximum length are truncated.",
          ),
        ),
      }),
    ),
}
