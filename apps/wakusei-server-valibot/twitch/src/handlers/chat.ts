import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  GetChannelChatBadgesResponseSchema,
  GetChannelEmotesResponseSchema,
  GetChatSettingsResponseSchema,
  GetChattersResponseSchema,
  GetEmoteSetsResponseSchema,
  GetGlobalChatBadgesResponseSchema,
  GetGlobalEmotesResponseSchema,
  GetPinnedChatMessageResponseSchema,
  GetUserChatColorResponseSchema,
  GetUserEmotesResponseSchema,
  SendChatMessageBodySchema,
  SendChatMessageResponseSchema,
  UpdateChatSettingsResponseSchema,
} from '../components'

export const getChatChatters = os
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
  .output(GetChattersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatEmotes = os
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
  .output(GetChannelEmotesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatEmotesGlobal = os
  .route({
    method: 'GET',
    path: '/chat/emotes/global',
    tags: ['Chat'],
    summary: 'Gets all global emotes.',
    description:
      'Gets the list of [global emotes](https://www.twitch.tv/creatorcamp/en/learn-the-basics/emotes/). Global emotes are Twitch-created emotes that users can use in any Twitch chat.\n\n[Learn More](https://dev.twitch.tv/docs/irc/emotes)\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).\n\n__Request Query Parameters:__\n\nNone',
    successDescription: "Successfully retrieved Twitch's list of global emotes.",
  })
  .output(GetGlobalEmotesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatEmotesSet = os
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
  .output(GetEmoteSetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatBadges = os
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
  .output(GetChannelChatBadgesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatBadgesGlobal = os
  .route({
    method: 'GET',
    path: '/chat/badges/global',
    tags: ['Chat'],
    summary: 'Gets Twitch’s list of chat badges.',
    description:
      'Gets Twitch’s list of chat badges, which users may use in any channel’s chat room. For information about chat badges, see [Twitch Chat Badges Guide](https://help.twitch.tv/s/article/twitch-chat-badges-guide).\n\n__Authorization:__\n\nRequires an [app access token](https://dev.twitch.tv/docs/authentication#app-access-tokens) or [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens).\n\n__Request Query Parameters:__\n\nNone',
    successDescription: 'Successfully retrieved the list of global chat badges.',
  })
  .output(GetGlobalChatBadgesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatSettings = os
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
  .output(GetChatSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchChatSettings = os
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
  .output(UpdateChatSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatEmotesUser = os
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
  .output(GetUserEmotesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChatAnnouncements = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChatShoutouts = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChatMessages = os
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
  .output(SendChatMessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatPins = os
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
  .output(GetPinnedChatMessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChatPins = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChatPins = os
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
  .input(v.object({ broadcaster_id: v.string(), moderator_id: v.string(), message_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchChatPins = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatColor = os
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
  .output(GetUserChatColorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChatColor = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
