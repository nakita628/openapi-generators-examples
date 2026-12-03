import { os } from '@orpc/server'
import { type } from 'arktype'

export const getChatChannelsChannelId = os
  .route({
    method: 'GET',
    path: '/chat/channels/{channelId}',
    tags: ['Chat Channels'],
    summary: 'Get a channel',
    description:
      'Zoom chat [channels](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-) allow users to communicate via chat in private or public groups. Use this API to get information about a specific channel. \n\n**Scope:** `chat_channel:read`\t<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> This API only supports <b>user-managed</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>.</p><br>\n\n\n ',
    successDescription: '**HTTP Status Code:** `200`<br>\nChannel returned.<br>\n\n\n\n',
  })
  .input(type({ channelId: type('string') }))
  .output(
    type({
      'id?': type('string').describe('Channel Id.'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Name of the channel.'),
      'type?': type('1 | 2 | 3').describe(
        'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>',
      ),
    }).describe(
      'The channel object represents a Zoom chat [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-). ',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChatChannelsChannelId = os
  .route({
    method: 'DELETE',
    path: '/chat/channels/{channelId}',
    tags: ['Chat Channels'],
    summary: 'Delete a channel',
    description:
      'Zoom chat [channels](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-) allow users to communicate via chat in private or public groups. Use this API to delete a specific channel. \n\n**Scope:** `chat_channel:write`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> This API only supports <b>user-managed</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>.</p><br>\n\n\n ',
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204`<br>\nChannel deleted.',
  })
  .input(type({ channelId: type('string') }))
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchChatChannelsChannelId = os
  .route({
    method: 'PATCH',
    path: '/chat/channels/{channelId}',
    tags: ['Chat Channels'],
    summary: 'Update a channel',
    description:
      'Zoom chat channels allow users to communicate via chat in private or public channels. Use this API to update the name of a specific channel that you created. \n\n**Scope:** `chat_channel:write`\t<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> This API only supports <b>user-managed</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>.</p><br>\n\n',
    successStatus: 204,
    successDescription: '**Status Code:** `204`\nChannel updated.',
  })
  .input(
    type({
      channelId: type('string'),
      name: type('string').describe('A new name for the channel.'),
    }),
  )
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChatChannelsChannelIdMembersMe = os
  .route({
    method: 'POST',
    path: '/chat/channels/{channelId}/members/me',
    tags: ['Chat Channels'],
    summary: 'Join a channel',
    description:
      'A [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-) can have one or multiple members. Use this API to join a channel that is open for anyone in the same organization to join. You cannot use this API to join private channels that only allows invited members to be a part of it.\n\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b>This API only supports <b>user-managed</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>.</p><br>\n\n**Scope:** `chat_channel:write`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successStatus: 201,
    successDescription: '**HTTP Status Code:** `201`\nSuccessfully joined the channel.',
  })
  .input(type({ channelId: type('string') }))
  .output(
    type({
      'added_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time at which a user joined the channel.'),
      'id?': type('string').describe('Member Id of the user who joined the public channel.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChatChannelsChannelIdMembersMe = os
  .route({
    method: 'DELETE',
    path: '/chat/channels/{channelId}/members/me',
    tags: ['Chat Channels'],
    summary: 'Leave a channel',
    description:
      'If you\'re no longer interested in being a member of an existing channel, you can leave the channel at any time. Use this API to leave a specific channel. After leaving the channel, you can no longer access information from that channel.\n\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b>This API only supports <b>user-managed</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>.</p><br>\n\n**Scope:** `chat_channel:write`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204`<br>\nLeft channel successfully.',
  })
  .input(type({ channelId: type('string') }))
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChatChannelsChannelIdMembersMemberId = os
  .route({
    method: 'DELETE',
    path: '/chat/channels/{channelId}/members/{memberId}',
    tags: ['Chat Channels'],
    summary: 'Remove a member',
    description:
      ' A [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-) can have one or multiple members. Use this API to remove a member from a chat channel.<br><br>\n **Scopes:** `chat_channel:write`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n \n <p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> This API only supports <b>user-managed</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>.</p><br>\n\n\n',
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204` **No Content**<br>\nMember removed.\n\n\n',
  })
  .input(type({ channelId: type('string'), memberId: type('string') }))
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatUsersMeContacts = os
  .route({
    method: 'GET',
    path: '/chat/users/me/contacts',
    tags: ['Contacts'],
    summary: "List user's contacts",
    description:
      'A user under an organization’s Zoom account has internal users listed under Company Contacts in the Zoom Client. A Zoom user can also add another Zoom user as a [contact](https://support.zoom.us/hc/en-us/articles/115004055706-Managing-Contacts). Call this API to list all the contacts of a Zoom user. Zoom contacts are categorized into "company contacts" and "external contacts". You must specify the contact type in the `type` query parameter. If you do not specify, by default, the type will be set as company contact.\n\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> This API only supports <b>user-managed</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>.</p><br>\n\n**Scope**: `chat_contact:read`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successDescription: "**HTTP Status Code:** `200`<br>List of user's contacts returned.",
  })
  .input(
    type({
      'type?': type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
      'next_page_token?': type('string'),
    }),
  )
  .output(
    type({
      'contacts?': type(
        type({
          'email?': type('string.email').describe("Contact's email address."),
          'first_name?': type('string').describe("Contact's first name."),
          'id?': type('string').describe('Contact Id.'),
          'last_name?': type('string').describe("Contact's last name."),
        }),
      )
        .array()
        .describe('The contacts object.'),
      'next_page_token?': type('string').describe(
        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      ),
      'page_size?': type('number.integer <= 100').describe(
        'The number of records returned with a single API call.\nDefault value: 30.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatUsersMeContactsContactId = os
  .route({
    method: 'GET',
    path: '/chat/users/me/contacts/{contactId}',
    tags: ['Contacts'],
    summary: "Get user's contact details",
    description:
      'A user under an organization’s Zoom account has internal users listed under Company Contacts in the Zoom Client. A Zoom user can also add another Zoom user as a [contact](https://support.zoom.us/hc/en-us/articles/115004055706-Managing-Contacts). Call this API to get information on a specific contact of the Zoom user.\n\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b>This API only supports <b>user-managed</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>.</p><br>\n\n**Scope**: `chat_contact:read`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successDescription: '**HTTP Status Code:** `200`<br>\nContact information returned.\n\n\n',
  })
  .input(
    type({
      contactId: type('string'),
      'query_presence_status?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(
    type({
      'direct_numbers?': type('string[]').describe('Direct number(s) assigned to the contact.'),
      'email?': type('string.email').describe("Contact's email address."),
      'extension_number?': type('string').describe('Extension number of the contact.'),
      'first_name?': type('string').describe("Contact's first name"),
      'id?': type('string').describe('User ID of the contact.'),
      'last_name?': type('string').describe("Contact's last name"),
      'phone_number?': type('string').describe('Phone number of the contact.'),
      'presence_status?': type("'Do_Not_Disturb' | 'Away' | 'Available' | 'Offline'").describe(
        "Contact's Presence Status in the Zoom Chat Client. The status can be one of the following: <br> `Do_Not_Disturb`<br> `Away`<br> `Available`<br> `Offline`",
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatUsersUserIdChannels = os
  .route({
    method: 'GET',
    path: '/chat/users/{userId}/channels',
    tags: ['Chat Channels'],
    summary: "List user's channels",
    description:
      'Zoom chat [channels](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-) allow users to communicate via chat in private or public groups. Use this API to list a user\'s chat channels. \n\n**Scope**: `chat_channel:read` or `chat_channel:read:admin`<br>\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> This API supports both user-managed apps and account-level apps. However, in an<b> account-level</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>, to list channels of another user in the same Zoom account, the user calling this API must have a <a href="https://support.zoom.us/hc/en-us/articles/115001078646-Using-role-management#:~:text=Each%20user%20in%20a%20Zoom,owner%2C%20administrator%2C%20or%20member.&text=Role%2Dbased%20access%20control%20enables,needs%20to%20view%20or%20edit.">role</a> that has <b>View or Edit</b> permission for the Chat channels feature.</p><br>\n\n\n\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n ',
    successDescription: "**Status Code**: `200` <br>\nUser's channels returned.",
  })
  .input(
    type({
      userId: type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
      'next_page_token?': type('string'),
    }),
  )
  .output(
    type({
      'channels?': type(
        type({
          'channels_settings?': type({
            'allow_to_add_external_users?': 'number.integer',
            'new_members_can_see_previous_messages_files?': 'boolean',
            'posting_permissions?': 'number.integer',
          }),
          'id?': type('string').describe('Channel ID: Unique identifier of the Channel.'),
          'name?': type('string').describe('Name of the channel.'),
          'type?': type('number.integer').describe(
            'Type of the channel. The value can be one of the following:<br>\n`1`: **Private channel.** In this type of channel, members must be invited to join a channel.<br>\n`2`: **Private channel with users that belong to the same Zoom account**. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: **Public channel.** Anyone can search for this channel and join the channel. External members cannot be invited.<br>\n`4`: **New chat**. This is an instant channel which can be created by adding members to a new chat.<br>\n`5`: **Public channel**, similar to above, except members can invite members of other accounts.',
          ),
        }),
      )
        .array()
        .describe('Chat Channel object(s).'),
      'next_page_token?': type('string').describe(
        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      ),
      'page_size?': type('number.integer <= 100').describe(
        'The number of records returned with a single API call.\nDefault value: 30.',
      ),
      'total_records?': type('number.integer').describe('The total number of records found.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChatUsersUserIdChannels = os
  .route({
    method: 'POST',
    path: '/chat/users/{userId}/channels',
    tags: ['Chat Channels'],
    summary: 'Create a channel',
    description:
      'Zoom chat channels allow users to communicate via chat in private or public groups. Use this API to create a channel for a user.<br>\n**Scopes**:`chat_channel:write` or `chat_channel:write:admin`<br>\n\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> This API supports both user-managed apps and account-level apps. However, in an<b> account-level</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>, to create a channel on behalf of another user in the same Zoom account, the user calling this API must have a <a href="https://support.zoom.us/hc/en-us/articles/115001078646-Using-role-management#:~:text=Each%20user%20in%20a%20Zoom,owner%2C%20administrator%2C%20or%20member.&text=Role%2Dbased%20access%20control%20enables,needs%20to%20view%20or%20edit.">role</a> that has <b>Edit</b> permission for the Chat channels feature.</p><br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n \n',
    successStatus: 201,
    successDescription: '**Status Code**: `201` <br>\nChannel created.',
  })
  .input(
    type({
      userId: type('string'),
      'members?': type(type({ email: type('string.email').describe("Member's email address.") }))
        .array()
        .describe(
          'Member(s) to include in the channel. A max of 5 members can be added to the channel at once with this API.',
        ),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Name of the channel.'),
      'type?': type('1 | 2 | 3').describe(
        'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>\n`4`: New chat. This is an instant channel which can be created by adding members to a new chat. ',
      ),
    }),
  )
  .output(
    type({
      'id?': type('string').describe('Channel ID: Unique Identifier of the Channel.'),
      'jid?': type('string').describe('Channel JID. '),
      'name?': type('string').describe('Channel name.'),
      'type?': type('number.integer').describe('Channel type.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatUsersUserIdChannelsChannelId = os
  .route({
    method: 'GET',
    path: '/chat/users/{userId}/channels/{channelId}',
    tags: ['Chat Channels (Account-level)'],
    summary: 'Get a channel',
    description:
      'Zoom chat [channels](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-) allow users to communicate via chat in private or public groups. Use this API to get information about a specific channel. \n\n**Scope:** `chat_channel:read:admin` <br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium` <br>\n\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> For an<b> account-level</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>, this API can only be used on behalf of a user who is assigned with a <b> <a href="https://support.zoom.us/hc/en-us/articles/115001078646-Using-role-management#:~:text=Each%20user%20in%20a%20Zoom,owner%2C%20administrator%2C%20or%20member.&text=Role%2Dbased%20access%20control%20enables,needs%20to%20view%20or%20edit."> role</a>  that has View or Edit permission for Chat Channels</b>.</p>\n\n\n ',
    successDescription: '**HTTP Status Code:** `200`<br>\nChannel returned.<br>\n\n\n\n',
  })
  .input(type({ userId: type('string'), channelId: type('string') }))
  .output(
    type({
      'id?': type('string').describe('Channel Id.'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Name of the channel.'),
      'type?': type('1 | 2 | 3').describe(
        'Type of the channel. The value can be one of the following:<br>\n`1`: Private channel. In this type of channel, members must be invited to join a channel.<br>\n`2`: Private channel with members that belong to one Zoom account. Members in this channel should be invited and the members should be from the same organization.<br>\n`3`: Public channel. Anyone can search for this channel and join the channel.<br>',
      ),
    }).describe(
      'The channel object represents a Zoom chat [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-). ',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChatUsersUserIdChannelsChannelId = os
  .route({
    method: 'DELETE',
    path: '/chat/users/{userId}/channels/{channelId}',
    tags: ['Chat Channels (Account-level)'],
    summary: 'Delete a channel',
    description:
      'Zoom chat [channels](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-) allow users to communicate via chat in private or public groups. Use this API to delete a specific channel. \n\n**Scope:** `chat_channel:write:admin`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> This API only supports <b>user-managed</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>.</p><br>\n\n\n ',
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204`<br>\nChannel deleted.',
  })
  .input(type({ userId: type('string'), channelId: type('string') }))
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchChatUsersUserIdChannelsChannelId = os
  .route({
    method: 'PATCH',
    path: '/chat/users/{userId}/channels/{channelId}',
    tags: ['Chat Channels (Account-level)'],
    summary: 'Update a channel',
    description:
      'Zoom chat channels allow users to communicate via chat in private or public channels. Use this API to update the name of a specific channel created by a user. <br><br>\n**Scope:** `chat_channel:write:admin`\t<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> For an<b> account-level</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>, this API can only be used on behalf of a user who is assigned with a <b> <a href="https://support.zoom.us/hc/en-us/articles/115001078646-Using-role-management#:~:text=Each%20user%20in%20a%20Zoom,owner%2C%20administrator%2C%20or%20member.&text=Role%2Dbased%20access%20control%20enables,needs%20to%20view%20or%20edit."> role</a>  that has Edit permission for Chat Channel</b>.</p>\n',
    successStatus: 204,
    successDescription: '**Status Code:** `204`\nChannel updated.',
  })
  .input(
    type({
      userId: type('string'),
      channelId: type('string'),
      name: type('string').describe('A new name for the channel.'),
    }),
  )
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatUsersUserIdChannelsChannelIdMembers = os
  .route({
    method: 'GET',
    path: '/chat/users/{userId}/channels/{channelId}/members',
    tags: ['Chat Channels (Account-level)'],
    summary: 'List channel members',
    description:
      'A [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-) can have one or multiple members. List all the members of a channel using this API.\n\n </b> For an<b> account-level</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>, this API can only be used on behalf of a user who is assigned with a <b><a href="https://support.zoom.us/hc/en-us/articles/115001078646-Using-role-management#:~:text=Each%20user%20in%20a%20Zoom,owner%2C%20administrator%2C%20or%20member.&text=Role%2Dbased%20access%20control%20enables,needs%20to%20view%20or%20edit."> role</a> that has View or Edit permission for Chat Channels</b>.</p>\n\n**Scopes:** `chat_channel:read:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successDescription: '**HTTP Status Code:** `200`<br>\nList of channel members returned.\n\n',
  })
  .input(
    type({
      userId: type('string'),
      channelId: type('string'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100'),
      'next_page_token?': type('string'),
    }),
  )
  .output(
    type({
      'members?': type(
        type({
          'email?': type('string.email').describe('Email address of the member.'),
          'first_name?': type('string').describe("Member's first name."),
          'id?': type('string').describe('Member ID: Unique Identifier of the member.'),
          'last_name?': type('string').describe("Member's last name."),
          'role?': type("'admin' | 'owner' | 'member'").describe(
            'The role of the member. The value can be one of these: `owner`, `admin`, `member`. ',
          ),
        }),
      )
        .array()
        .describe('Members in a channel.'),
      'next_page_token?': type('string').describe(
        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.',
      ),
      'page_size?': type('number.integer <= 100').describe(
        'The number of records returned with a single API call. ',
      ),
      'total_records?': type('number.integer').describe('The total number of records returned.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChatUsersUserIdChannelsChannelIdMembers = os
  .route({
    method: 'POST',
    path: '/chat/users/{userId}/channels/{channelId}/members',
    tags: ['Chat Channels (Account-level)'],
    summary: 'Invite channel members',
    description:
      'A [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-) can have one or multiple members. Use this API to invite members that are in a user\'s contact list to a channel. The maximum number of members that can be added at once with this API is 5. \n\n**Scope:** `chat_channel:write:admin` <br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n\n </b> For an<b> account-level</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>, this API can only be used on behalf of a user who is assigned with a <b><a href="https://support.zoom.us/hc/en-us/articles/115001078646-Using-role-management#:~:text=Each%20user%20in%20a%20Zoom,owner%2C%20administrator%2C%20or%20member.&text=Role%2Dbased%20access%20control%20enables,needs%20to%20view%20or%20edit."> role</a> that has Edit permission for Chat Channels</b>.</p>',
    successStatus: 201,
    successDescription: '**HTTP Status Code:** `201`<br>\nMembers invited to the channel.',
  })
  .input(
    type({
      userId: type('string'),
      channelId: type('string'),
      'members?': type(
        type({ email: type('string.email').describe('Email adress of the member.') }),
      )
        .array()
        .describe(
          'Members of a channel. You can invite up to a max number of 5 members with a single API call.',
        ),
    }),
  )
  .output(
    type({
      'added_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time at which the member(s) are added to the channe.'),
      'ids?': type('string[]').describe('Member Ids of the members.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChatUsersUserIdChannelsChannelIdMembersMemberId = os
  .route({
    method: 'DELETE',
    path: '/chat/users/{userId}/channels/{channelId}/members/{memberId}',
    tags: ['Chat Channels (Account-level)'],
    summary: 'Remove a member',
    description:
      ' A [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-) can have one or multiple members. Use this API to remove a member from a chat channel.<br><br>\n \n**Scopes:** `chat_channel:write:admin`<br>\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium` <br>\n \n \n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> For an<b> account-level</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>, this API can only be used on behalf of a user who is assigned with a <b><a href="https://support.zoom.us/hc/en-us/articles/115001078646-Using-role-management#:~:text=Each%20user%20in%20a%20Zoom,owner%2C%20administrator%2C%20or%20member.&text=Role%2Dbased%20access%20control%20enables,needs%20to%20view%20or%20edit."> role</a> that has Edit permission for Chat Channels</b>.</p>',
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204` **No Content**<br>\nMember removed.\n\n\n',
  })
  .input(type({ userId: type('string'), channelId: type('string'), memberId: type('string') }))
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChatUsersUserIdMessages = os
  .route({
    method: 'GET',
    path: '/chat/users/{userId}/messages',
    tags: ['Chat Messages'],
    summary: "List user's chat messages",
    description:
      'A Zoom user can have conversations with other Zoom users via chat. Use this API to list the current user\'s chat messages between the user and an individual contact or a chat channel.<br> In the query parameter, you must provide either of the following:<br>\n* `to_contact`: The email address of the contact with whom the user conversed by sending/receiving messages.\n* `to_channel`: The channel ID of the channel to/from which the user has sent and/or received messages.\n\n<br> **Specify a date** in the `date` query parameter to view messages from that date. If a date is not provided, the default value for the query will be the **current date**.<br>\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> For an<b> account-level</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>, this API can only be used on behalf of a user who is assigned with a <a href="https://support.zoom.us/hc/en-us/articles/115001078646-Using-role-management#:~:text=Each%20user%20in%20a%20Zoom,owner%2C%20administrator%2C%20or%20member.&text=Role%2Dbased%20access%20control%20enables,needs%20to%20view%20or%20edit.">role</a> that has <b>View or Edit</b> permission for Chat Messages.</p><br>\n\n<br>**Scopes:** `chat_message:read`, `chat_message:read:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`\n\n',
    successDescription: '**HTTP Status Code:**`200`<br>\nList of chat messages returned.',
  })
  .input(
    type({
      userId: type('string'),
      'to_contact?': type('string'),
      'to_channel?': type('string'),
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 50'),
      'next_page_token?': type('string'),
      'include_deleted_and_edited_message?': type('string'),
    }),
  )
  .output(
    type({
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe(
        'The date provided in the query parameter. If a date is not provided, the default value is the **current date**.',
      ),
      'messages?': type(
        type({
          'date_time?': type('string').describe('The date-time at which the message was sent.'),
          'id?': type('string').describe('Message ID: Unique Identifier of the message.'),
          'message?': type('string').describe('The message content.'),
          'reply_main_message_id?': type('string').describe(
            'Unique identifier of a reply. This field will only be returned if the message is a reply message.',
          ),
          'reply_main_message_timestamp?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'Timestamp of when the reply message was sent. This field will only be returned if the message is a reply message.\n\nThe value of this field will be in **long** format(int64). ',
            ),
          'sender?': type('string').describe('The email address of the sender of the message.'),
          'status?': type("'Deleted' | 'Edited' | 'Normal'").describe(
            'This field indicates whether a message is an original message(unedited), an edited message or a deleted message.\n\nThis field is only returned if you set the value of `for include_deleted_and_edited_message` query parameter to `true`.',
          ),
          'timestamp?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The timestamp of the message in microseconds.'),
        }),
      )
        .array()
        .describe('List of message(s).'),
      'next_page_token?': type('string').describe(
        'The next page token is used to paginate through large result sets. A next page token will be returned whenever the set of available results exceeds the current page size. The expiration period for this token is 15 minutes.\n',
      ),
      'page_size?': type('number.integer').describe(
        'The number of records returned with a single API call.',
      ),
    }).describe('Chat message object.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChatUsersUserIdMessages = os
  .route({
    method: 'POST',
    path: '/chat/users/{userId}/messages',
    tags: ['Chat Messages'],
    summary: 'Send a chat message',
    description:
      'Send chat messages on Zoom to either an individual user who is in your contact list or to a [channel](https://support.zoom.us/hc/en-us/articles/200912909-Getting-Started-With-Channels-Group-Messaging-) of which you are a member. To send a message to a contact, provide the contact\'s email address in the `to_contact` field. Similary, to send a message to a channel, provide the Channel Id of the Channel in `to_channel` field.<br>\n<br>**Scopes:** `chat_message:write`, `chat_message:write:admin`<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`<br> <p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> For an<b> account-level</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>, this API can only be used on behalf of a user who is assigned with a <b><a href="https://support.zoom.us/hc/en-us/articles/115001078646-Using-role-management#:~:text=Each%20user%20in%20a%20Zoom,owner%2C%20administrator%2C%20or%20member.&text=Role%2Dbased%20access%20control%20enables,needs%20to%20view%20or%20edit."> role</a> that has Edit permission for Chat Messages</b>.</p>\n\n',
    successStatus: 201,
    successDescription: '**Status Code:** `201`<br>\nMessage sent.',
  })
  .input(
    type({
      userId: type('string'),
      'at_items?': type(
        type({
          'at_contact?': type('string').describe(
            'This field is required if the value of `at_type` field is set to 1. \n\nEmail address of the contact. \n\n',
          ),
          'at_type?': type('1 | 2').describe(
            'Type of mention. You can use one of the following values:<br>\n* `1`: Mention a contact. \n\n* `2`: Mention "all" to notify everyone in the channel.',
          ),
          'end_position?': type('number.integer').describe(
            'End position of the mention.\n\nExample message: "@Shrijana How are you?"\nIn this case, the end position of the mention "@Shrijana" is 8. Hence, the value of this field will be 8.',
          ),
          'start_position?': type('number.integer').describe(
            'Start position of the mention("@") in the message string. \n\nFor example if you want to include the mention at the beginning of the message, the value for this field will be 0. \n\nExample message: "@Shrijana How are you?"\n\n',
          ),
        }),
      )
        .array()
        .describe(
          '[Chat mentions](https://support.zoom.us/hc/en-us/articles/360037567431-Using-chat-mentions-and-slash-commands) object. Use this object to include mentions in the message that will be sent to  a channel. ',
        ),
      message: type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The message to be sent.'),
      'to_channel?': type('string').describe(
        'The Channel Id of the channel where you would like to send a message.',
      ),
      'to_contact?': type('string').describe(
        'The email address of the contact to whom you would like to send the message.',
      ),
    }),
  )
  .output(type({ 'id?': type('string').describe('Message ID: Unique Identifier of the message.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChatUsersUserIdMessagesMessageId = os
  .route({
    method: 'PUT',
    path: '/chat/users/{userId}/messages/{messageId}',
    tags: ['Chat Messages'],
    summary: 'Update a message',
    description:
      'Each chat message has a unique identifier. Use this API to edit a chat message that you previously sent to either a contact or a channel in Zoom by providing the ID of the message as the value of the `messageId` parameter. The ID can be retrieved from List User\'s Chat Messages API. Additionally, as a query parameter, you must provide either the **email address** of the contact or the **Channel ID** of the channel where the message was sent. \n\n**Scope:** `chat_message:write`,`chat_message:write:admin`\t<br>\n**[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium` \n\n</b> For an<b> account-level</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>, this API can only be used on behalf of a user who is assigned with a <b><a href="https://support.zoom.us/hc/en-us/articles/115001078646-Using-role-management#:~:text=Each%20user%20in%20a%20Zoom,owner%2C%20administrator%2C%20or%20member.&text=Role%2Dbased%20access%20control%20enables,needs%20to%20view%20or%20edit."> role</a> that has Edit permission for Chat Messages</b>.</p>\n**Scope:** `chat_message:write`, `chat_message:write:admin`<br>\n\n\n\n\n\n\n',
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204`<br>\nMessage updated successfully.',
  })
  .input(
    type({
      userId: type('string'),
      messageId: type('string'),
      'message?': type('string').describe('The edited message.'),
      'to_channel?': type('string').describe(
        "The Channel ID of the channel where you sent the message.<br>You must provide either `to_contact` or `to_channel` parameter in the API request.\n Channel ID can be retrieved from List User's Channels API. ",
      ),
      'to_contact?': type('string').describe(
        'The email address of the contact to whom the message was sent.<br>\nYou must provide either `to_contact` or `to_channel` parameter in the API request.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChatUsersUserIdMessagesMessageId = os
  .route({
    method: 'DELETE',
    path: '/chat/users/{userId}/messages/{messageId}',
    tags: ['Chat Messages'],
    summary: 'Delete a message',
    description:
      'Delete a chat message that you previously sent to a contact or a channel. In the query parameter, you must provide either of the following:<br>\n* `to_contact`: The email address of the contact to whom you sent the message. Use this parameter to delete a message sent to an individual contact in Zoom.\n* `to_channel`: The channel ID of the channel where you sent the message. Use this parameter to delete a message sent to a channel in Zoom.\n\n<p style="background-color:#e1f5fe; color:#01579b; padding:8px"> <b>Note: </b> For an<b> account-level</b> <a href="https://marketplace.zoom.us/docs/guides/getting-started/app-types/create-oauth-app">OAuth app</a>, this API can only be used on behalf of a user who is assigned with a <b><a href="https://support.zoom.us/hc/en-us/articles/115001078646-Using-role-management#:~:text=Each%20user%20in%20a%20Zoom,owner%2C%20administrator%2C%20or%20member.&text=Role%2Dbased%20access%20control%20enables,needs%20to%20view%20or%20edit."> role</a> that has Edit permission for Chat Messages</b>.</p>\n\n**Scope:** `chat_message:write`, `chat_message:write:admin`<br>\n\n **[Rate Limit Label](https://marketplace.zoom.us/docs/api-reference/rate-limits#rate-limits):** `Medium`',
    successStatus: 204,
    successDescription: '**HTTP Status Code:** `204`<br>\nMessage deleted.',
  })
  .input(
    type({
      userId: type('string'),
      messageId: type('string'),
      'to_contact?': type('string'),
      'to_channel?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
