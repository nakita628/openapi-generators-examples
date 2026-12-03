import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GetAdScheduleResponseSchema,
  GetChannelEditorsResponseSchema,
  GetChannelFollowersResponseSchema,
  GetChannelInformationResponseSchema,
  GetFollowedChannelsResponseSchema,
  GetVIPsResponseSchema,
  SnoozeNextAdResponseSchema,
  StartCommercialBodySchema,
  StartCommercialResponseSchema,
} from '../components'

export const postChannelsCommercial = os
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
  .output(StartCommercialResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsAds = os
  .route({
    method: 'GET',
    path: '/channels/ads',
    tags: ['Ads'],
    summary: 'Returns ad schedule related information.',
    description:
      'This endpoint returns ad schedule related information, including snooze, when the last ad was run, when the next ad is scheduled, and if the channel is currently in pre-roll free time. Note that a new ad cannot be run until 8 minutes after running a previous ad.\n\n__Authorization:__\n\nRequires one of the following:\n\n* A [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:ads** scope. The user ID associated with the token must match the `broadcaster_id` in the query parameter.\n* An [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) where the application, through a prior authorization, has the **channel:read:ads** scope for the user represented by the `broadcaster_id` query parameter.',
    successDescription: 'Returns the ad schedule information for the channel.',
  })
  .input(z.object({ broadcaster_id: z.string() }))
  .output(GetAdScheduleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelsAdsScheduleSnooze = os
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
  .input(z.object({ broadcaster_id: z.string() }))
  .output(SnoozeNextAdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannels = os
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
    z.object({
      broadcaster_id: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
    }),
  )
  .output(GetChannelInformationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchChannels = os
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
    z.object({
      broadcaster_id: z.string(),
      game_id: z
        .string()
        .meta({
          description:
            'The ID of the game that the user plays. The game is not updated if the ID isn’t a game ID that Twitch recognizes. To unset this field, use “0” or “” (an empty string).',
        })
        .exactOptional(),
      broadcaster_language: z
        .string()
        .meta({
          description:
            'The user’s preferred language. Set the value to an ISO 639-1 two-letter language code (for example, _en_ for English). Set to “other” if the user’s preferred language is not a Twitch supported language. The language isn’t updated if the language code isn’t a Twitch supported language.',
        })
        .exactOptional(),
      title: z
        .string()
        .meta({
          description:
            'The title of the user’s stream. You may not set this field to an empty string.',
        })
        .exactOptional(),
      delay: z
        .int32()
        .meta({
          description:
            'The number of seconds you want your broadcast buffered before streaming it live. The delay helps ensure fairness during competitive play. Only users with Partner status may set this field. The maximum delay is 900 seconds (15 minutes).',
        })
        .exactOptional(),
      tags: z
        .array(z.string())
        .meta({
          description:
            'A list of channel-defined tags to apply to the channel. To remove all tags from the channel, set tags to an empty array. Tags help identify the content that the channel streams. [Learn More](https://help.twitch.tv/s/article/guide-to-tags)  \n  \nA channel may specify a maximum of 10 tags. Each tag is limited to a maximum of 25 characters and may not be an empty string or contain spaces or special characters.',
        })
        .exactOptional(),
      content_classification_labels: z
        .array(
          z.object({
            id: z
              .enum([
                'DebatedSocialIssuesAndPolitics',
                'DrugsIntoxication',
                'SexualThemes',
                'ViolentGraphic',
                'Gambling',
                'ProfanityVulgarity',
              ])
              .meta({
                description:
                  'ID of the [Content Classification Labels](https://help.twitch.tv/s/article/content-classification-labels) that must be added/removed from the channel. Can be one of the following values:  \n  \n* DebatedSocialIssuesAndPolitics\n* DrugsIntoxication\n* SexualThemes\n* ViolentGraphic\n* Gambling\n* ProfanityVulgarity',
              }),
            is_enabled: z
              .boolean()
              .meta({
                description:
                  'Boolean flag indicating whether the label should be enabled (true) or disabled for the channel.',
              }),
          }),
        )
        .meta({
          description:
            'List of labels that should be set as the Channel’s CCLs.  \n**Note:** To clear CCLs for a channel, set all `is_enabled` for all possible CCLs to `false`',
        })
        .exactOptional(),
      is_branded_content: z
        .boolean()
        .meta({ description: 'Boolean flag indicating if the channel has branded content.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsEditors = os
  .route({
    method: 'GET',
    path: '/channels/editors',
    tags: ['Channels'],
    summary: 'Gets the broadcaster’s list editors.',
    description:
      'Gets the broadcaster’s list editors.\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **channel:read:editors** scope.',
    successDescription: "Successfully retrieved the broadcaster's list of editors.",
  })
  .input(z.object({ broadcaster_id: z.string() }))
  .output(GetChannelEditorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsFollowed = os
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
    z.object({
      user_id: z.string(),
      broadcaster_id: z.string().exactOptional(),
      first: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
    }),
  )
  .output(GetFollowedChannelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsFollowers = os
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
    z.object({
      user_id: z.string().exactOptional(),
      broadcaster_id: z.string(),
      first: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
    }),
  )
  .output(GetChannelFollowersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsVips = os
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
    z.object({
      user_id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      broadcaster_id: z.string(),
      first: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
    }),
  )
  .output(GetVIPsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChannelsVips = os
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
  .input(z.object({ user_id: z.string(), broadcaster_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChannelsVips = os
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
  .input(z.object({ user_id: z.string(), broadcaster_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
