import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AddBlockedTermResponseSchema,
  AddSuspiciousStatusToChatUserResponseSchema,
  BanUserResponseSchema,
  CheckAutoModStatusResponseSchema,
  GetAutoModSettingsResponseSchema,
  GetBannedUsersResponseSchema,
  GetBlockedTermsResponseSchema,
  GetModeratedChannelsResponseSchema,
  GetModeratorsResponseSchema,
  GetShieldModeStatusResponseSchema,
  GetUnbanRequestsResponseSchema,
  ManageHeldAutoModMessagesBodySchema,
  RemoveSuspiciousStatusFromChatUserResponseSchema,
  ResolveUnbanRequestsResponseSchema,
  UpdateAutoModSettingsResponseSchema,
  UpdateShieldModeStatusResponseSchema,
  WarnChatUserResponseSchema,
} from '../components'

export const postModerationEnforcementsStatus = os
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
  .output(CheckAutoModStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postModerationAutomodMessage = os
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
  .input(ManageHeldAutoModMessagesBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getModerationAutomodSettings = os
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
  .output(GetAutoModSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putModerationAutomodSettings = os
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
          v.description('The AutoMod level for discrimination based on sexuality, sex, or gender.'),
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
  .output(UpdateAutoModSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getModerationBanned = os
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
  .output(GetBannedUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postModerationBans = os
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
  .output(BanUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteModerationBans = os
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
  .input(v.object({ broadcaster_id: v.string(), moderator_id: v.string(), user_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getModerationUnbanRequests = os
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
  .output(GetUnbanRequestsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchModerationUnbanRequests = os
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
  .output(ResolveUnbanRequestsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getModerationBlockedTerms = os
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
  .output(GetBlockedTermsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postModerationBlockedTerms = os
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
  .output(AddBlockedTermResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteModerationBlockedTerms = os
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
  .input(v.object({ broadcaster_id: v.string(), moderator_id: v.string(), id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteModerationChat = os
  .route({
    method: 'DELETE',
    path: '/moderation/chat',
    tags: ['Moderation'],
    summary: 'Removes a single chat message or all chat messages from the broadcaster’s chat room.',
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getModerationChannels = os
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
  .output(GetModeratedChannelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getModerationModerators = os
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
  .output(GetModeratorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postModerationModerators = os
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
  .input(v.object({ broadcaster_id: v.string(), user_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteModerationModerators = os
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
  .input(v.object({ broadcaster_id: v.string(), user_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getModerationShieldMode = os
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
  .output(GetShieldModeStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putModerationShieldMode = os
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
  .output(UpdateShieldModeStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postModerationWarnings = os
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
  .output(WarnChatUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postModerationSuspiciousUsers = os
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
  .output(AddSuspiciousStatusToChatUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteModerationSuspiciousUsers = os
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
  .output(RemoveSuspiciousStatusFromChatUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
