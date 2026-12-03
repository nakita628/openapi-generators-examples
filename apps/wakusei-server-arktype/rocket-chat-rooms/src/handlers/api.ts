import { os } from '@orpc/server'
import { type } from 'arktype'
import { AttachmentSchema, SubscriptionSchema, XmppFederationSchema } from '../components'

export const postApiV1ChannelsCreate = os
  .route({
    method: 'POST',
    path: '/api/v1/channels.create',
    tags: ['Channels'],
    summary: 'Create Channel',
    description:
      'Create a public channel. Optionally, include specified users. The channel creator is included as a member by default. Permission required: `create-c`.\nChannel naming has restraints following the regex filter `[0-9a-zA-Z-_.]+` by default. See <a href="https://docs.rocket.chat/docs/general#utf8" target="_blank">UTF8 Settings</a> to modify regex filter for channel names. Channel names must not allow for any whitespaces.\n\n### Changelog\n\n| Version | Description               |\n| ------- | ------------------------- |\n| 6.4.1   | Added `excludeSelf` param |\n| 0.13.0  | Added                     |',
  })
  .input(
    type({
      name: type('string').describe('The name of the channel.'),
      'members?': type('string[]').describe(
        'An array of the users to be added to the channel when it is created.',
      ),
      'readOnly?': type('boolean').describe(
        'Set if the channel is read only or not. It is `false` by default.',
      ),
      'excludeSelf?': type('boolean').describe(
        'If set to true, the user calling the endpoint is not automatically added as a member of the channel. The default `value` is false.',
      ),
      'customFields?': type({}).describe(
        "If you have defined custom fields for your workspace, you can provide them in this object parameter. For details, see the <a href='https://docs.rocket.chat/docs/custom-fields' target='_blank'>Custom Fields</a> document.",
      ),
      'extraData?': type({
        'broadcast?': type('boolean').describe('Whether the channel should be a broadcast room.'),
        'encrypted?': type('boolean').describe('Whether the channel should be encrypted.'),
        'teamId?': type('string').describe(
          'An existing team ID to associate with this channel. Requires the `create-team-channel` permission.',
        ),
        'topic?': type('string').describe('The topic of the channel.'),
        'federated?': type('boolean').describe(
          'Whether the channel should be federated (Matrix federation).',
        ),
        '+': 'reject',
      }).describe(
        "Additional channel settings applied at creation.\nFor more information, see <a href='https://docs.rocket.chat/use-rocket.chat/user-guides/rooms/channels#channel-privacy-and-encryption' target='_blank'>Channels</a>.",
      ),
    }),
  )
  .output(
    type({
      'channel?': type({
        '_id?': 'string',
        'fname?': 'string',
        '_updatedAt?': 'string',
        'customFields?': type({}),
        'name?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'usersCount?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'default?': 'boolean',
        'sysMes?': 'boolean',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChannelsAddAll = os
  .route({
    method: 'POST',
    path: '/api/v1/channels.addAll',
    tags: ['Channels'],
    summary: 'Add all Users to a Channel',
    description:
      "Adds all users in the workspace to a public room. Permission required: `add-all-to-room`.\nThe maximum number of users you can add at once depends on your workspace's REST API settings. To access this setting, go to **Manage** > **Workspace** > **Settings** > **General** > **REST API** > **User Limit for Adding All Users to Channel**.\n\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n|0.55.0   | Added `activeUsersOnly` param |\n|0.48.0   | Renamed to `channels.addAll` from `channel.addAll`|",
  })
  .input(
    type({
      roomId: type('string').describe("The channel's ID."),
      'activeUsersOnly?': type('boolean').describe(
        'Add only active users. It is `false` by default.',
      ),
    }),
  )
  .output(
    type({
      'channel?': type({
        '_id?': 'string',
        'fname?': 'string',
        'customFields?': type({}),
        'topic?': 'string',
        'broadcast?': 'boolean',
        'encrypted?': 'boolean',
        'name?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'usersCount?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'default?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
        'lastMessage?': type({
          '_id?': 'string',
          'rid?': 'string',
          'msg?': 'string',
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          '_updatedAt?': 'string',
          'urls?': type(type({})).array(),
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
          'md?': type(
            type({
              'type?': 'string',
              'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
            }),
          ).array(),
        }),
        'lm?': 'string',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChannelsAddLeader = os
  .route({
    method: 'POST',
    path: '/api/v1/channels.addLeader',
    tags: ['Channels'],
    summary: 'Add Channel Leader',
    description:
      "Assign the role of `leader` to a channel member. See <a href='https://docs.rocket.chat/docs/room-roles' target='_blank'>Room Roles</a> for details about the roles.\n\nPermission required: `set-leader`\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.75.0   | Added                    |",
  })
  .input(
    type({
      roomId: type('string').describe('The channel ID.'),
      userId: type('string').describe('The ID of the user to be made leader.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChannelsAddModerator = os
  .route({
    method: 'POST',
    path: '/api/v1/channels.addModerator',
    tags: ['Channels'],
    summary: 'Add Channel Moderator',
    description:
      "Assign the `moderator` role to a channel member. See <a href='https://docs.rocket.chat/docs/room-roles' target='_blank'>Room Roles</a> for details about the roles.\n\nPermission required: `set-moderator`\n\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.49.4  | Added                     |",
  })
  .input(
    type({
      roomId: type('string').describe('The channel ID.'),
      userId: type('string').describe('The user ID that you want to set as the moderator.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChannelsAddOwner = os
  .route({
    method: 'POST',
    path: '/api/v1/channels.addOwner',
    tags: ['Channels'],
    summary: 'Add Channel Owner',
    description:
      "Assign the `owner` role to a channel member. See <a href='https://docs.rocket.chat/docs/room-roles' target='_blank'>Room Roles</a> for details about the roles.\n\nPermission required:  `set-owner`\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.49.4   | Added                    |",
  })
  .input(
    type({
      roomId: type('string').describe('The channel ID.'),
      userId: type('string').describe('The user ID that you want to set as the channel owner.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChannelsAnonymousread = os
  .route({
    method: 'GET',
    path: '/api/v1/channels.anonymousread',
    tags: ['Channels'],
    summary: 'Read Channel Messages Anonymously',
    description:
      'Fetch the messages in a public channel to an anonymous user. You must enable `Accounts_AllowAnonymousRead` <a href="https://docs.rocket.chat/docs/accounts" target="_blank">setting</a> in the workspace.\n\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 1.2.0   | Added                     |',
  })
  .input(
    type({
      'roomId?': type('string'),
      'roomName?': type('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown'),
    }),
  )
  .output(
    type({
      'messages?': type(
        type({
          '_id?': 'string',
          't?': 'string',
          'msg?': 'string',
          'groupable?': 'boolean',
          'blocks?': type(
            type({
              'type?': 'string',
              'blockId?': 'string',
              'callId?': 'string',
              'appId?': 'string',
            }),
          ).array(),
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          'rid?': 'string',
          '_updatedAt?': 'string',
          'urls?': type(type({})).array(),
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
          'md?': type(
            type({
              'type?': 'string',
              'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
            }),
          ).array(),
          'attachments?': type(AttachmentSchema).array(),
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChannelsArchive = os
  .route({
    method: 'POST',
    path: '/api/v1/channels.archive',
    tags: ['Channels'],
    summary: 'Archive Channel',
    description:
      'Archive a channel. Permission required: `archive-room`\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.48.0  | Added                    |',
  })
  .input(type({ roomId: type('string').describe('The channel ID that you want to archive.') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChannelsClose = os
  .route({
    method: 'POST',
    path: '/api/v1/channels.close',
    tags: ['Channels'],
    summary: 'Close Channel',
    description:
      "Remove a channel from the user's list of channels in the workspace sidebar. You can access it again from the **Directory**.\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.48.0  | Added                     |",
  })
  .input(
    type({
      roomId: type('string').describe('The channel ID that you want to close from your list.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChannelsCounters = os
  .route({
    method: 'GET',
    path: '/api/v1/channels.counters',
    tags: ['Channels'],
    summary: 'Get Channel Counters',
    description:
      'Gets channel counter for the authenticated user.\n\nPermission required: `view-room-administration`\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.65.0  | Added                     |',
    successDescription:
      'OK\n\n**Note** \n- `joined` boolean flag whether the user has joined the room or not.\n- `members` is the count of current room members.\n- `unreads` is the count of unread messages for the specified user (for the calling user or the provided user ID).\n- `unreadsFrom` is the start date-time of unread interval for the specified user.\n- `msgs` is the count of messages in the room.\n- `latest` is the end date-time of unread interval for the specified user (or date-time of last posted message).\n- `userMentions` is the count of user mentions in messages.',
  })
  .input(
    type({ 'roomId?': type('string'), 'roomName?': type('string'), 'userId?': type('string') }),
  )
  .output(
    type({
      'joined?': 'boolean',
      'members?': 'number.integer',
      'unreads?': 'number.integer',
      'unreadsFrom?': 'string',
      'msgs?': 'number.integer',
      'latest?': 'string',
      'userMentions?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChannelsDelete = os
  .route({
    method: 'POST',
    path: '/api/v1/channels.delete',
    tags: ['Channels'],
    summary: 'Delete Channel',
    description:
      'Delete a channel. Any of the permssions are required:\n* `delete-c`: Delete a public channel.\n* `delete-team-channel`: Delete a channel part of a team. You also need the `delete-c` permission.\n\n### Changelog\n\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.71.0  | Removed `channel` property|\n| 0.49.0  | Added                     |',
  })
  .input(
    type({
      'roomId?': type('string').describe(
        'Enter the room ID. This parameter is required if no `roomName` is provided.',
      ),
      'roomName?': type('string').describe(
        'Enter the room name. This parameter is required if no `roomId` is provided.',
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChannelsFiles = os
  .route({
    method: 'GET',
    path: '/api/v1/channels.files',
    tags: ['Channels'],
    summary: 'Get Channel Files',
    description:
      'Retrieves all the media files from a channel.\n\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 0.64.0 | Change userId to user object in response                    |\n| 0.59.0  | Added                  |',
  })
  .input(
    type({
      'roomId?': type('string'),
      'roomName?': type('string'),
      'sort?': type('unknown'),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'typeGroup?': type('string'),
      'name?': type('string'),
    }),
  )
  .output(
    type({
      'files?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'size?': 'number.integer',
          'type?': 'string',
          'rid?': 'string',
          'userId?': 'string',
          'store?': 'string',
          '_updatedAt?': 'string',
          'identify?': type({
            'format?': 'string',
            'size?': type({ 'width?': 'number.integer', 'height?': 'number.integer' }),
          }),
          'complete?': 'boolean',
          'etag?': 'string',
          'path?': 'string',
          'progress?': 'number.integer',
          'token?': 'string',
          'uploadedAt?': 'string',
          'uploading?': 'boolean',
          'url?': 'string',
          'typeGroup?': 'string',
          'user?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChannelsHistory = os
  .route({
    method: 'GET',
    path: '/api/v1/channels.history',
    tags: ['Channels'],
    summary: 'Get Channel History',
    description:
      'Retrieves the history of a channel. You must be a member of the channel or have the `preview-c-room` permission.\n\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.75.0 | Added offset property      |\n| 0.47.0  | Added                     |',
  })
  .input(
    type({
      'roomId?': type('string'),
      'roomName?': type('string'),
      'sort?': type('unknown'),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'latest?': type('string'),
      'oldest?': type('string'),
      'inclusive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'showThreadMessages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'unreads?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      'files?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'size?': 'number.integer',
          'type?': 'string',
          'rid?': 'string',
          'userId?': 'string',
          'store?': 'string',
          '_updatedAt?': 'string',
          'identify?': type({
            'format?': 'string',
            'size?': type({ 'width?': 'number.integer', 'height?': 'number.integer' }),
          }),
          'complete?': 'boolean',
          'etag?': 'string',
          'path?': 'string',
          'progress?': 'number.integer',
          'token?': 'string',
          'uploadedAt?': 'string',
          'uploading?': 'boolean',
          'url?': 'string',
          'typeGroup?': 'string',
          'user?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChannelsInfo = os
  .route({
    method: 'GET',
    path: '/api/v1/channels.info',
    tags: ['Channels'],
    summary: 'Get Channel Information',
    description:
      'Retrieves the information about the channel. This does not include archived channels. You must be a member of the channel.\n\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.48.0  | Added                  |',
  })
  .input(type({ 'roomId?': type('string'), 'roomName?': type('string') }))
  .output(
    type({
      'channel?': type({
        '_id?': 'string',
        'fname?': 'string',
        'customFields?': type({}),
        'topic?': 'string',
        'broadcast?': 'boolean',
        'encrypted?': 'boolean',
        'name?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'usersCount?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'default?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
        'lastMessage?': type({
          '_id?': 'string',
          'rid?': 'string',
          'msg?': 'string',
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          '_updatedAt?': 'string',
          'urls?': type(type({})).array(),
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
          'md?': type(
            type({
              'type?': 'string',
              'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
            }),
          ).array(),
        }),
        'lm?': 'string',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChannelsInvite = os
  .route({
    method: 'POST',
    path: '/api/v1/channels.invite',
    tags: ['Channels'],
    summary: 'Add Users to Channel',
    description:
      'Add a user or bulk users to a channel.\n\nFor a user to invite other users, they must match at least one of the following premises:\n- The user is a member of the channel and has the `add-user-to-joined-room` (Add user to any joined channel) permission.\n- The user has the `add-user-to-any-c-room` (Add user to any public channel) permission.\n\nYou can identify the channel by `roomId` or `roomName`, and the users either by ID (`userId`, `userIds`) or by username (`username`, `user`, `usernames`). You cannot mix IDs and usernames in the same request.\n\nUsers that do not exist are skipped and the valid users are invited. If none of the users you provide exist, the request fails with `invalid-user-invite-list`. Users who are already members of the channel are ignored, and the request still succeeds.\n\n### Changelog\n\n| Version | Description               |\n| ------- | ------------------------- |\n| 9.0.0   | Added the `userIds` and `usernames` parameters to invite multiple users in one request. |\n| 0.48.0  | Added                  |',
  })
  .input(
    type({
      'roomId?': type('string').describe(
        "The channel's ID. This parameter is required if no `roomName` is provided.",
      ),
      'roomName?': type('string').describe(
        "The channel's name. This parameter is required if no `roomId` is provided.",
      ),
      'userId?': type('string').describe(
        'The ID of the user to invite. Cannot be combined with `username`, `user`, or `usernames`.',
      ),
      'userIds?': type('string[]').describe(
        'An array of IDs of the users to invite. Cannot be combined with `username`, `user`, or `usernames`.',
      ),
      'username?': type('string').describe(
        'The username of the user to invite. Cannot be combined with `userId` or `userIds`.',
      ),
      'user?': type('string').describe(
        'The username of the user to invite. Alternative to `username`. Cannot be combined with `userId` or `userIds`.',
      ),
      'usernames?': type('string[]').describe(
        'An array of usernames of the users to invite. Cannot be combined with `userId` or `userIds`.',
      ),
    }),
  )
  .output(
    type({
      'channel?': type({
        '_id?': 'string',
        'fname?': 'string',
        'customFields?': type({}),
        'description?': 'string',
        'broadcast?': 'boolean',
        'encrypted?': 'boolean',
        'federated?': 'boolean',
        'name?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'usersCount?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'default?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
        'lm?': 'string',
        'lastMessage?': type({
          '_id?': 'string',
          't?': 'string',
          'msg?': 'string',
          'groupable?': 'boolean',
          'blocks?': type(
            type({
              'type?': 'string',
              'blockId?': 'string',
              'callId?': 'string',
              'appId?': 'string',
            }),
          ).array(),
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          'rid?': 'string',
          '_updatedAt?': 'string',
          'urls?': type(type({})).array(),
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
        }),
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChannelsJoin = os
  .route({
    method: 'POST',
    path: '/api/v1/channels.join',
    tags: ['Channels'],
    summary: 'Join a Channel',
    description:
      'Join a public channel.\n\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.49.0  | Added                  |',
  })
  .input(
    type({
      roomId: type('string').describe('The channel ID.'),
      'joinCode?': type('string').describe(
        "The join code of the room. Channels can be password-protected. In that case, users must enter the password for access. See <a href='https://docs.rocket.chat/docs/channels#channel-information' target='_blank'>Channel information</a> for details.\nThe join code isn't needed if the user has the `join-without-join-code` permission.",
      ),
    }),
  )
  .output(
    type({
      'channel?': type({
        '_id?': 'string',
        'fname?': 'string',
        'customFields?': type({}),
        'topic?': 'string',
        'broadcast?': 'boolean',
        'encrypted?': 'boolean',
        'name?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'usersCount?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'default?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
        'lastMessage?': type({
          '_id?': 'string',
          'rid?': 'string',
          'msg?': 'string',
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          '_updatedAt?': 'string',
          'urls?': type(type({})).array(),
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
          'md?': type(
            type({
              'type?': 'string',
              'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
            }),
          ).array(),
        }),
        'lm?': 'string',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChannelsKick = os
  .route({
    method: 'POST',
    path: '/api/v1/channels.kick',
    tags: ['Channels'],
    summary: 'Remove User from Channel',
    description:
      'Remove a user from the channel.\n\nPermissions required:\n* `remove-user`: To remove a user from any room.\n* `kick-user-from-any-c-room`: To remove a user from a public channel. You also need the `remove-user` permission.\n\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.48.0  | Added                     |',
  })
  .input(
    type({
      roomId: type('string').describe("The channel's id"),
      userId: type('string').describe('The id of the user to be removed.'),
    }),
  )
  .output(
    type({
      'channel?': type({
        '_id?': 'string',
        'fname?': 'string',
        'customFields?': type({}),
        'topic?': 'string',
        'broadcast?': 'boolean',
        'encrypted?': 'boolean',
        'name?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'usersCount?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'default?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
        'lastMessage?': type({
          '_id?': 'string',
          'rid?': 'string',
          'msg?': 'string',
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          '_updatedAt?': 'string',
          'urls?': type(type({})).array(),
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
          'md?': type(
            type({
              'type?': 'string',
              'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
            }),
          ).array(),
        }),
        'lm?': 'string',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChannelsLeave = os
  .route({
    method: 'POST',
    path: '/api/v1/channels.leave',
    tags: ['Channels'],
    summary: 'Leave  Channel',
    description:
      'Leave a public channel. Permission required: `leave-c`\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.48.0  | Added                  |',
  })
  .input(type({ 'roomId?': type('string').describe('The channel ID that you want to leave.') }))
  .output(
    type({
      'channel?': type({
        '_id?': 'string',
        'name?': 'string',
        't?': 'string',
        'usernames?': 'string[]',
        'msgs?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChannelsListJoined = os
  .route({
    method: 'GET',
    path: '/api/v1/channels.list.joined',
    tags: ['Channels'],
    summary: 'Get List of Joined Channels',
    description:
      'Lists all the channels the authenticated user has joined. \n### Changelog\n| Version | Description                                  |\n| ------- | -------------------------------------------- |\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 0.62.0  | Add `query` parameter support.               |\n| 0.49.0  | Count and offset query parameters supported. |\n| 0.48.0  | Added                                        |',
  })
  .input(
    type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown'),
    }),
  )
  .output(
    type({
      'channels?': type(
        type({
          '_id?': 'string',
          'fname?': 'string',
          'customFields?': type({}),
          'description?': 'string',
          'broadcast?': 'boolean',
          'encrypted?': 'boolean',
          'federated?': 'boolean',
          'name?': 'string',
          't?': 'string',
          'msgs?': 'number.integer',
          'usersCount?': 'number.integer',
          'u?': type({ '_id?': 'string', 'username?': 'string' }),
          'ts?': 'string',
          'ro?': 'boolean',
          'default?': 'boolean',
          'sysMes?': 'boolean',
          '_updatedAt?': 'string',
          'lm?': 'string',
          'lastMessage?': type({
            '_id?': 'string',
            't?': 'string',
            'msg?': 'string',
            'groupable?': 'boolean',
            'blocks?': type(
              type({
                'type?': 'string',
                'blockId?': 'string',
                'callId?': 'string',
                'appId?': 'string',
              }),
            ).array(),
            'ts?': 'string',
            'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
            'rid?': 'string',
            '_updatedAt?': 'string',
            'urls?': type(type({})).array(),
            'mentions?': type(type({})).array(),
            'channels?': type(type({})).array(),
            'md?': type(
              type({
                'type?': 'string',
                'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
              }),
            ).array(),
          }),
          'topic?': 'string',
          'muted?': type(type({})).array(),
          'unmuted?': 'string[]',
        }),
      ).array(),
      'offset?': 'number.integer',
      'count?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChannelsList = os
  .route({
    method: 'GET',
    path: '/api/v1/channels.list',
    tags: ['Channels'],
    summary: 'Get Channel List',
    description:
      'Lists all the channels in the workspace. Any of the following permissions are required:\n* `view-c-room`\n* `view-joined-room`\n\n### Changelog\n| Version | Description                                  |\n| ------- | -------------------------------------------- |\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 0.49.0  | Count and offset query parameters supported. |\n| 0.48.0  | Added                                        |',
  })
  .input(
    type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('string'),
    }),
  )
  .output(
    type({
      'channels?': type(
        type({
          '_id?': 'string',
          'fname?': 'string',
          'customFields?': type({}),
          'topic?': 'string',
          'broadcast?': 'boolean',
          'encrypted?': 'boolean',
          'name?': 'string',
          't?': 'string',
          'msgs?': 'number.integer',
          'usersCount?': 'number.integer',
          'u?': type({ '_id?': 'string', 'username?': 'string' }),
          'ts?': 'string',
          'ro?': 'boolean',
          'default?': 'boolean',
          'sysMes?': 'boolean',
          '_updatedAt?': 'string',
          'lastMessage?': type({
            '_id?': 'string',
            'rid?': 'string',
            'msg?': 'string',
            'ts?': 'string',
            'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
            '_updatedAt?': 'string',
            'urls?': type(type({})).array(),
            'mentions?': type(type({})).array(),
            'channels?': type(type({})).array(),
            'md?': type(
              type({
                'type?': 'string',
                'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
              }),
            ).array(),
            'groupable?': 'boolean',
            'blocks?': type(
              type({
                'type?': 'string',
                'text?': type({ 'type?': 'string', 'text?': 'string' }),
                'blockId?': 'string',
                'appId?': 'string',
                'elements?': type(
                  type({ 'type?': 'string', 'text?': 'string', 'emoji?': 'boolean' }),
                ).array(),
              }),
            ).array(),
            'editedAt?': 'string',
            'editedBy?': type({ '_id?': 'string', 'username?': 'string' }),
          }),
          'lm?': 'string',
          'description?': 'string',
          'federated?': 'boolean',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChannelsMembers = os
  .route({
    method: 'GET',
    path: '/api/v1/channels.members',
    tags: ['Channels'],
    summary: 'Get Members of a Channel',
    description:
      'Lists all channel users. The list of elements a user can use to sort the list is limited. The current sortable element is: `username`.\n\nIf the channel is a broadcast channel, you need the `view-broadcast-member-list` permission.\n\n### Changelog\n| Version | Description                                  |\n| ------- | -------------------------------------------- |\n| 0.59.0  | Added                                        |',
  })
  .input(
    type({
      'roomId?': type('string'),
      'roomName?': type('string'),
      'status?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter?': type('string'),
      'sort?': type('unknown'),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'members?': type(
        type({
          '_id?': 'string',
          'username?': 'string',
          'status?': 'string',
          '_updatedAt?': 'string',
          'name?': 'string',
          'nickname?': 'string',
          'avatarETag?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChannelsMessages = os
  .route({
    method: 'GET',
    path: '/api/v1/channels.messages',
    tags: ['Channels'],
    summary: 'Get Channel Messages',
    description:
      "Lists all the channel's messages. Permissions required: `view-c-room`, `view-joined-room`\n\n### Changelog\n\n| Version | Description                                  |\n| ------- | -------------------------------------------- |\n|9.0.0   | Removed the `query` parameter.       |\n| 7.0.0  | Added `mentionIds`, `starredIds`, `pinned` query parameters.|        \n| 0.59.0  | Added                                        |",
  })
  .input(
    type({
      roomId: type('string'),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'mentionIds?': type('string'),
      'starredIds?': type('string'),
      'pinned?': type('string'),
    }),
  )
  .output(
    type({
      'messages?': type(
        type({
          '_id?': 'string',
          'rid?': 'string',
          'msg?': 'string',
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          '_updatedAt?': 'string',
          'urls?': type(type({})).array(),
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
          'md?': type(
            type({
              'type?': 'string',
              'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
            }),
          ).array(),
          'replies?': 'string[]',
          'tcount?': 'number.integer',
          'tlm?': 'string',
          'attachments?': type(AttachmentSchema).array(),
          'editedAt?': 'string',
          'editedBy?': type({ '_id?': 'string', 'username?': 'string' }),
          'reactions?': type({}),
          't?': 'string',
          '_hidden?': 'boolean',
          'parent?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChannelsModerators = os
  .route({
    method: 'GET',
    path: '/api/v1/channels.moderators',
    tags: ['Channels'],
    summary: 'Get Channel Moderators',
    description:
      '\nList all the moderators in a channel.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.70.0 | Added        |',
  })
  .input(type({ 'roomId?': type('string'), 'roomName?': type('string') }))
  .output(
    type({
      'moderators?': type(
        type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
      ).array(),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChannelsOnline = os
  .route({
    method: 'GET',
    path: '/api/v1/channels.online',
    tags: ['Channels'],
    summary: 'List Online Users in a Channel',
    description:
      'List all online users in a particular channel. \n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Made the `_id` parameter required.       |\n|0.52.0   | Added       |\n|7.0.0   | Replaced `query` parameter with `_id` parameter       |',
  })
  .input(type({ _id: type('string') }))
  .output(
    type({
      'online?': type(type({ '_id?': 'string', 'username?': 'string' })).array(),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChannelsOpen = os
  .route({
    method: 'POST',
    path: '/api/v1/channels.open',
    tags: ['Channels'],
    summary: 'Add Channel to User List',
    description:
      "Add a channel back to the user's list of channels in the workspace's sidebar.\n### Changelog\n\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Removed the `query` parameter.       |\n|0.48.0   | Added       |",
  })
  .input(type({ roomId: type('string').describe("The channel's ID.") }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChannelsRemoveLeader = os
  .route({
    method: 'POST',
    path: '/api/v1/channels.removeLeader',
    tags: ['Channels'],
    summary: 'Remove Channel  Leader',
    description:
      'Remove the `leader` role from a user in a channel. \n\nPermission required: `set-leader` .\n\n### Changelog\n\n| Version | Description |\n| ------- | ----------- |\n|0.75.0  | Added       |\n',
  })
  .input(
    type({
      roomId: type('string').describe("The channel's id"),
      userId: type('string').describe("The user's id"),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChannelsRemoveModerator = os
  .route({
    method: 'POST',
    path: '/api/v1/channels.removeModerator',
    tags: ['Channels'],
    summary: 'Remove Channel Moderator',
    description:
      'Remove the `moderator` role from a user in a channel.\n\nPermission required: `set-moderator`.\n\n### Changelog\n\n| Version | Description |\n| ------- | ----------- |\n|0.49.4  | Added       |\n',
  })
  .input(
    type({
      roomId: type('string').describe("The channel's id"),
      userId: type('string').describe("The user's id"),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChannelsRemoveOwner = os
  .route({
    method: 'POST',
    path: '/api/v1/channels.removeOwner',
    tags: ['Channels'],
    summary: 'Remove Channel Owner',
    description:
      'Remove the `owner` role from a user in a channel. \n\nPermission required:`set-owner`.\n\n### Changelog\n\n| Version | Description |\n| ------- | ----------- |\n|0.49.4  | Added       |\n',
  })
  .input(
    type({
      roomId: type('string').describe("The channel's id"),
      userId: type('string').describe("The user's id"),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChannelsRename = os
  .route({
    method: 'POST',
    path: '/api/v1/channels.rename',
    tags: ['Channels'],
    summary: 'Rename a Channel',
    description:
      'Change the name of a channel. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.48.0  | Added        | ',
  })
  .input(
    type({
      roomId: type('string').describe("The channel's ID."),
      name: type('string').describe(
        'The new name of the channel. It can not be the same as the current name.',
      ),
    }),
  )
  .output(
    type({
      'channel?': type({
        '_id?': 'string',
        'name?': 'string',
        't?': 'string',
        'usernames?': 'string[]',
        'msgs?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChannelsRoles = os
  .route({
    method: 'GET',
    path: '/api/v1/channels.roles',
    tags: ['Channels'],
    summary: 'Get Channel Roles',
    description:
      "Lists all user's roles in the channel.\n\n### Changelog\n\n| Version | Description |\n| ------- | ----------- |\n|0.65.0  | Added        |",
  })
  .input(type({ 'roomId?': type('string'), 'roomName?': type('string') }))
  .output(
    type({
      'roles?': type(
        type({
          '_id?': 'string',
          'rid?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          'roles?': 'string[]',
        }),
      ).array(),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChannelsSetAnnouncement = os
  .route({
    method: 'POST',
    path: '/api/v1/channels.setAnnouncement',
    tags: ['Channels'],
    summary: 'Set Channel Announcement',
    description:
      'Set an announcement for the channel. Permission required: `edit-room`\n### Changelog\n\n| Version | Description |\n| ------- | ----------- |\n|0.63.0  | Added        |',
  })
  .input(
    type({
      roomId: type('string').describe("The channel's id"),
      announcement: type('string').describe('The announcement to set for the channel.'),
    }),
  )
  .output(type({ 'announcement?': 'string', 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChannelsSetCustomFields = os
  .route({
    method: 'POST',
    path: '/api/v1/channels.setCustomFields',
    tags: ['Channels'],
    summary: 'Set Channel Custom Fields',
    description:
      "Sets the custom fields for a channel. Permission required: `edit-room`.\n\nSee the <a href='https://docs.rocket.chat/docs/custom-fields' target='_blank'>Configure Custom Fields for Users</a> document for configuration information.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.62.0  | Added        |",
  })
  .input(
    type({
      roomId: type('string').describe(
        "The channel's ID. Alternatively, enter the `roomName` parameter and provide the room's name as the value.",
      ),
      customFields: type({ 'organization?': 'string' }).describe(
        'The custom fields to set for the channel.',
      ),
      organization: 'unknown',
    }),
  )
  .output(
    type({
      'channel?': type({
        '_id?': 'string',
        'fname?': 'string',
        'customFields?': type({ 'organization?': 'string' }),
        'topic?': 'string',
        'broadcast?': 'boolean',
        'encrypted?': 'boolean',
        'name?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'usersCount?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'default?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
        'lastMessage?': type({
          '_id?': 'string',
          'rid?': 'string',
          'msg?': 'string',
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          '_updatedAt?': 'string',
          'urls?': type(type({})).array(),
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
          'md?': type(
            type({
              'type?': 'string',
              'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
            }),
          ).array(),
        }),
        'lm?': 'string',
        'announcement?': 'string',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChannelsSetDefault = os
  .route({
    method: 'POST',
    path: '/api/v1/channels.setDefault',
    tags: ['Channels'],
    summary: 'Set Default Channel',
    description:
      'Set whether the channel is a default channel or not. All new users will automatically join this channel. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.66.0  | Added        |',
  })
  .input(
    type({
      roomId: type('string').describe('The channel ID.'),
      default: type('boolean').describe('Boolean of whether the room is default or not.'),
    }),
  )
  .output(
    type({
      'channel?': type({
        '_id?': 'string',
        'name?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
        'usernames?': 'string[]',
        'joinCodeRequired?': 'boolean',
        'muted?': type(type({})).array(),
        'default?': 'boolean',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChannelsSetDescription = os
  .route({
    method: 'POST',
    path: '/api/v1/channels.setDescription',
    tags: ['Channels'],
    summary: 'Set Channel Description',
    description:
      'Set the description for a channel. Permission required: `edit-room`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.48.4  | Added        |',
  })
  .input(
    type({
      roomId: type('string').describe('The channel ID.'),
      description: type('string').describe('The description to set for the channel.'),
    }),
  )
  .output(type({ 'description?': 'string', 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChannelsSetJoinCode = os
  .route({
    method: 'POST',
    path: '/api/v1/channels.setJoinCode',
    tags: ['Channels'],
    summary: 'Set Channel Join Code',
    description:
      'Set the code required to join the channel. If it is set, users must use the join code to successfully join the channel. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.49.0  | Added        |',
  })
  .input(
    type({
      roomId: type('string').describe("The channel's ID."),
      joinCode: type('string').describe(
        'The join code that will be required for any user to join this channel.',
      ),
    }),
  )
  .output(
    type({
      'channel?': type({
        '_id?': 'string',
        'fname?': 'string',
        'customFields?': type({ 'organization?': 'string' }),
        'topic?': 'string',
        'broadcast?': 'boolean',
        'encrypted?': 'boolean',
        'name?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'usersCount?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'default?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
        'lastMessage?': type({
          '_id?': 'string',
          'rid?': 'string',
          'msg?': 'string',
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          '_updatedAt?': 'string',
          'urls?': type(type({})).array(),
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
          'md?': type(
            type({
              'type?': 'string',
              'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
            }),
          ).array(),
        }),
        'lm?': 'string',
        'announcement?': 'string',
        'description?': 'string',
        'joinCodeRequired?': 'boolean',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChannelsSetPurpose = os
  .route({
    method: 'POST',
    path: '/api/v1/channels.setPurpose',
    tags: ['Channels'],
    summary: 'Set Channel Purpose',
    description:
      'Set the purpose or description of the channel.\nIt is the same as Set Channel Description. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.48.0  | Added        |',
  })
  .input(
    type({
      roomId: type('string').describe("The channel's id"),
      purpose: type('string').describe('The description to set for the channel.'),
    }),
  )
  .output(type({ 'purpose?': 'string', 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChannelsSetReadOnly = os
  .route({
    method: 'POST',
    path: '/api/v1/channels.setReadOnly',
    tags: ['Channels'],
    summary: 'Set Channel ReadOnly',
    description:
      'Set a channel to be read-only or not. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.49.0  | Added        |',
  })
  .input(
    type({
      roomId: type('string').describe('The channel ID.'),
      readOnly: type('boolean').describe('Boolean of whether the room is read-only or not.'),
    }),
  )
  .output(
    type({
      'channel?': type({
        '_id?': 'string',
        'name?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
        'usernames?': 'string[]',
        'joinCodeRequired?': 'boolean',
        'muted?': type(type({})).array(),
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChannelsSetTopic = os
  .route({
    method: 'POST',
    path: '/api/v1/channels.setTopic',
    tags: ['Channels'],
    summary: 'Set Channel Topic',
    description:
      'Set the topic for a channel. Permission required: `edit-room`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.13.0  | Added        |',
  })
  .input(
    type({
      roomId: type('string').describe("The channel's ID."),
      topic: type('string').describe("The channel's topic"),
    }),
  )
  .output(type({ 'topic?': 'string', 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChannelsSetType = os
  .route({
    method: 'POST',
    path: '/api/v1/channels.setType',
    tags: ['Channels'],
    summary: 'Set Channel Type',
    description:
      'Set the channel type. The channel type can be either `c` (public) or `p` (private). The following permissions are required:\n* `create-c`: To change a private group to a public channel.\n* `create-p`: To change a public channel to a private room.\n\nFor ABAC-managed private rooms, changing the type from `p` to `c` is rejected with `error-action-not-allowed`.\nWhen the type changes to `c` (public) and the room has ABAC attributes, all ABAC attributes on the room are cleared as part of the conversion.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.5.0   | Added ABAC behavior for `p` -> `c`: ABAC-managed private rooms are rejected, and successful conversions to public clear room ABAC attributes. |\n| 0.49.0  | Added       |',
  })
  .input(
    type({
      roomId: type('string').describe(
        "The channel's ID. Alternatively, enter the `channelName` parameter and provide the channel's name as the value.",
      ),
      type: type('string').describe(
        "The channel's type. The type of room this channel should be, either c or p. \n\n`c` is for channel and `p` is for private.",
      ),
    }),
  )
  .output(
    type({
      'channel?': type({
        '_id?': 'string',
        'name?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
        'usernames?': 'string[]',
        'joinCodeRequired?': 'boolean',
        'muted?': type(type({})).array(),
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChannelsUnarchive = os
  .route({
    method: 'POST',
    path: '/api/v1/channels.unarchive',
    tags: ['Channels'],
    summary: 'Unarchive a Channel',
    description:
      'Unarchive a channel. Permission required: `unarchive-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.48.0   | Added       |',
  })
  .input(type({ 'roomId?': type('string').describe('The channel ID that you want to unarchive.') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChannelsGetAllUserMentionsByChannel = os
  .route({
    method: 'GET',
    path: '/api/v1/channels.getAllUserMentionsByChannel',
    tags: ['Channels'],
    summary: 'Get User Mentions in a Channel',
    description:
      'Get all the mentions of the authenticated user in a channel.\n\n### Changelog\n| Version | Description|\n| ------- | -----------|\n|9.0.0   | Removed the `query` parameter.       |\n|0.63.0  | Added       |',
  })
  .input(
    type({
      roomId: type('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown'),
    }),
  )
  .output(
    type({
      'mentions?': type(
        type({
          '_id?': 'string',
          'rid?': 'string',
          'msg?': 'string',
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          '_updatedAt?': 'string',
          'urls?': type(type({})).array(),
          'mentions?': type(
            type({ '_id?': 'string', 'username?': 'string', 'name?': 'string', 'type?': 'string' }),
          ).array(),
          'channels?': type(type({})).array(),
          'md?': type(
            type({
              'type?': 'string',
              'value?': type(
                type({
                  'type?': 'string',
                  'value?': type({ 'type?': 'string', 'value?': 'string' }),
                }),
              ).array(),
            }),
          ).array(),
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChannelsGetIntegrations = os
  .route({
    method: 'GET',
    path: '/api/v1/channels.getIntegrations',
    tags: ['Channels'],
    summary: 'Get Channel Integrations',
    description:
      "Retrieves the integrations that the channel has.\nThe endpoint requires at least one of the following integration permissions: \n- `manage-incoming-integrations`\n- `manage-own-incoming-integrations`\n- `manage-outgoing-integrations`\n- `manage-own-outgoing-integrations`. \n\nIt will return the integrations based on the user's permission. \n\n### Changelog\n| Version | Description                                     |\n| ------- | -------------------------------------------------- |\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 1.1.0   | Separate permissions in `incoming` and `outgoing`. |\n| 0.49.0  | Added                                              |",
  })
  .input(
    type({
      roomId: type('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown'),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'integrations?': type(
        type({
          '_id?': 'string',
          'enabled?': 'boolean',
          'username?': 'string',
          'alias?': 'string',
          'avatar?': 'string',
          'name?': 'string',
          'triggerWords?': 'string[]',
          'urls?': 'string[]',
          'token?': 'string',
          'script?': 'string',
          'scriptEnabled?': 'boolean',
          'impersonateUser?': 'boolean',
          'scriptCompiled?': 'string',
          'scriptError?': 'string',
          'type?': 'string',
          'userId?': 'string',
          'channel?': type(type({})).array(),
          '_createdAt?': 'string',
          '_createdBy?': type({ 'username?': 'string', '_id?': 'string' }),
          '_updatedAt?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChannelsConvertToTeam = os
  .route({
    method: 'POST',
    path: '/api/v1/channels.convertToTeam',
    tags: ['Channels'],
    summary: 'Convert Channel to Team',
    description:
      'Convert a channel to a team.\n\nPermissions required: `create-team`, `edit-room`. Both permissions are checked against the target channel, whether you identify it by `channelId` or `channelName`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.7.0   | Enforced room permission checks regardless of whether the channel is identified by ID or name. |\n| 3.13.0  | Added |',
  })
  .input(type('unknown | unknown'))
  .output(
    type({
      'team?': type({
        '_id?': 'string',
        'name?': 'string',
        'type?': 'number.integer',
        'createdAt?': 'string',
        'createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
        '_updatedAt?': 'string',
        'roomId?': 'string',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RoomsSaveNotification = os
  .route({
    method: 'POST',
    path: '/api/v1/rooms.saveNotification',
    tags: ['Rooms'],
    summary: 'Set Room Notifications',
    description:
      "Set the <a href='https://docs.rocket.chat/docs/room-actions#manage-room-notifications' target='_blank'>notification settings</a> of a specific room.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.63.0  | Added        |",
  })
  .input(
    type({
      roomId: type('string').describe("The channel's id"),
      notifications: type({
        'desktopNotifications?': type('string').describe(
          'The value for desktop notifications. The options are: \n- nothing\n- mentions\n- all\n- default',
        ),
        'disableNotifications?': type('string').describe(
          "The value to disable/enable channel's notifications. \n\nThe options are:\n- 0\n- 1",
        ),
        'emailNotifications?': type('string').describe(
          'The value for email notifications. \nThe options are:\n- nothing\n- mentions\n- all\n- default',
        ),
        'audioNotificationValue?': type('string').describe(
          'The value for audio notification sound.',
        ),
        'desktopNotificationDuration?': type('string').describe(
          'The value for desktop notification duration.',
        ),
        'audioNotifications?': type('string').describe(
          'The value for audio notifications. \n\nThe options are:\n- nothing\n- mentions\n- all\n- default',
        ),
        'unreadAlert?': type('string').describe(
          'The value for unread alerts notifications. \n\nThe options are:\n- nothing\n- mentions\n- all\n- default',
        ),
        'hideUnreadStatus?': type('string').describe(
          'The value to disable/enable number of unread messages. \nThe options are:\n- 0\n- 1',
        ),
        'mobilePushNotifications?': type('string').describe(
          'The value for mobile push notifications. \n\nThe options are:\n- nothing\n- mentions\n- all\n- default',
        ),
      }).describe('The object that contains the following parameters.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RoomsSaveDraft = os
  .route({
    method: 'POST',
    path: '/api/v1/rooms.saveDraft',
    tags: ['Rooms'],
    summary: 'Save Room Draft',
    description:
      "Save or clear the authenticated user's message draft for a room or an existing thread. The user must have a subscription to the room.\n\nTo save a room draft, omit `tmid`. To save a thread draft, provide the ID of the thread's main message in `tmid`. Send an empty `draft` to clear the corresponding room or thread draft. The draft cannot exceed the workspace's `Message_MaxAllowedSize` setting.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.8.0   | Added the optional `tmid` parameter to save thread drafts |\n| 8.5.0   | Added |",
  })
  .input(
    type({
      rid: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The room ID.'),
      draft: type('string').describe('The draft text. Send an empty string to clear the draft.'),
      'tmid?': type('string')
        .and(/^[^.$]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe(
          "The ID of the thread's main message. Omit this parameter to save or clear the main room draft.",
        ),
      '+': 'reject',
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RoomsAdminRooms = os
  .route({
    method: 'GET',
    path: '/api/v1/rooms.adminRooms',
    tags: ['Rooms'],
    summary: 'Get All Room Admins',
    description:
      'Retrieves all rooms and admin information.\n\nPermission required: `view-room-administration`\n\n### Changelog\n| Version | Description  |\n| ------- |--------------|\n| 8.7.0  | Restored `customFields` in the response |\n| 2.4.0  | Added         |',
  })
  .input(
    type({
      'types?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter?': type('string'),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('string'),
    }),
  )
  .output(
    type({
      'rooms?': type(
        type({
          '_id?': 'string',
          'fname?': 'string',
          'description?': 'string',
          'broadcast?': 'boolean',
          'federated?': 'boolean',
          'name?': 'string',
          't?': 'string',
          'msgs?': 'number.integer',
          'usersCount?': 'number.integer',
          'u?': type({ '_id?': 'string', 'username?': 'string' }),
          'ro?': 'boolean',
          'default?': 'boolean',
          'topic?': 'string',
          'announcement?': 'string',
          'customFields?': type({}).describe('The custom fields set on the room.'),
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RoomsCleanHistory = os
  .route({
    method: 'POST',
    path: '/api/v1/rooms.cleanHistory',
    tags: ['Rooms'],
    summary: 'Clear Room History',
    description:
      "Cleans up a room by removing messages from the provided time range. For details, see the <a href='https://docs.rocket.chat/docs/room-actions#prune-messages-from-a-room' target='_blank'>Prune messages from a room</a> section.\n\nPermission required: `clean-channel-history`\n\n### Changelog\n| Version | Description            |\n| ------- | ---------------------- |\n| 9.1.0   | Added the `ignoreDiscussionOrigin` parameter. |\n| 0.67.0  | Added fields `limit`, `excludePinned`, `filesOnly` and `users` |\n| 0.64.0  | Added                  |",
  })
  .input(
    type({
      roomId: type('string').describe('The room ID.'),
      latest: type('string').describe('The end of time range of messages.'),
      oldest: type('string').describe('The start of the time range of messages.'),
      'inclusive?': type('boolean').describe(
        'Whether messages which land on the latest and oldest dates should be included. By default, the value is false.',
      ),
      'excludePinned?': type('boolean').describe(
        'Whether pinned messages should be deleted. By default, the value is false.',
      ),
      'filesOnly?': type('boolean').describe(
        'Whether to only delete files and keep messages intact. By default, the value is false.',
      ),
      'users?': type('string[]').describe(
        'Specific set of users whose content to delete. By default, the value is [], that is, everyone.',
      ),
      'limit?': type('number.integer').describe(
        'The amount of messages to prune. By default, the value is 0 (all).',
      ),
      'ignoreDiscussion?': type('boolean').describe(
        "If true, discussions aren't pruned. By default, the value is false.",
      ),
      'ignoreDiscussionOrigin?': type('boolean').describe(
        'If true, keeps the message each discussion started from, and its file. Takes effect only when `ignoreDiscussion` is true. Applies to discussions started after the workspace was updated; older discussions are pruned as before. By default, the value is false.',
      ),
      'ignoreThreads?': type('boolean').describe(
        "If true, threads aren't pruned. By default, the value is false.",
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RoomsHistory = os
  .route({
    method: 'GET',
    path: '/api/v1/rooms.history',
    tags: ['Rooms'],
    summary: 'Get Room History',
    description:
      'Returns the message history of a room of any type, with cursor-based pagination. Hidden system messages are excluded.\n\nWhen the **Allow Anonymous Read** (`Accounts_AllowAnonymousRead`) setting is enabled, public channels can be read without authentication.\n\nThis endpoint replaces the `loadHistory`, `loadNextMessages`, and `loadSurroundingMessages` Realtime API methods, which were removed in 9.0.0.\n\nPermission required: `preview-c-room` (only to read a public channel you have not joined)\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |',
  })
  .input(
    type({
      roomId: type('string'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'previous?': type('string'),
      'next?': type('string'),
      'aroundId?': type('string'),
      'lastSeen?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'showThreadMessages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      'messages?': type(
        type({
          '_id?': 'string',
          'rid?': 'string',
          'msg?': 'string',
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          '_updatedAt?': 'string',
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
        }),
      )
        .array()
        .describe('The messages, ordered newest first.'),
      'cursor?': type({
        'next?': type('string | null').describe(
          'The cursor for newer messages, or `null` if there are none.',
        ),
        'previous?': type('string | null').describe(
          'The cursor for older messages, or `null` if there are none.',
        ),
      }),
      'firstUnread?': type({}).describe(
        'The oldest unread message that was not loaded in this response. Returned only when `lastSeen` is provided and unread messages exist beyond the returned messages.',
      ),
      'unreadNotLoaded?': type('number.integer').describe(
        'The number of unread messages newer than `lastSeen` that were not loaded in this response.',
      ),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RoomsInfo = os
  .route({
    method: 'GET',
    path: '/api/v1/rooms.info',
    tags: ['Rooms'],
    summary: 'Get Room Information',
    description:
      'Retrieves the information about the room.\n\nUsers with the `view-room-administration` permission can also retrieve public and private rooms they are not a member of, except private rooms managed by ABAC. Users without this permission who request a private room they are not a member of receive a `400` error with `not-allowed`.\n\nThe endpoint ignores the removed `fields` and `query` parameters and returns the full room object.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Removed the `fields` parameter. Users with `view-room-administration` can read rooms they are not a member of, except ABAC-managed rooms. |\n| 9.0.0   | Added the `classificationBanner` and `abacRequiredAttributes` response fields. |\n|0.72.0   | Added       |',
    successDescription:
      "OK\n\nThe response includes the following objects:\n* `parent`: Represents the parent of a room. For discussions, this is the room where the discussion was created, identified by `prid`. For rooms inside a team, the parent will be the team's main room, identified by `team.roomId`. For other rooms, this property is undefined.\n* `team`: Represents the team a room is part of. For rooms inside a team, this is the team identified by the `teamId` property. For everything else, this is undefined.\n* `classificationBanner`: The ABAC classification banner that applies to the room, returned at the top level next to `room`. Returned only when the workspace has the ABAC license, ABAC and classification banners are enabled, and a configured banner applies. An ABAC-managed room gets the banner built from its attributes. Rooms that are not ABAC managed, including public and private channels, DMs and discussions, get a banner only from the optional non-ABAC banner list (`nonAbacBanner`) in the banner configuration. Omnichannel rooms never get a banner. The response holds only the resolved banner, never the banner configuration.\n* `abacRequiredAttributes`: The attribute keys that every ABAC room must carry. Returned only when ABAC is enabled and **Enforce ABAC across all workspace rooms** is on. The list is empty when no attribute is required.",
  })
  .input(type({ 'roomId?': type('string'), 'roomName?': type('string') }))
  .output(
    type({
      'room?': type({
        '_id?': 'string',
        'ts?': 'string',
        't?': 'string',
        'name?': 'string',
        'usernames?': type(type({})).array(),
        'msgs?': 'number.integer',
        'usersCount?': 'number.integer',
        '_updatedAt?': 'string',
        'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
        'default?': 'boolean',
        'lastMessage?': type({
          '_id?': 'string',
          't?': 'string',
          'rid?': 'string',
          'ts?': 'string',
          'msg?': 'string',
          'alias?': 'string | null',
          'attachments?': type(type({})).array(),
          'file?': type({ '_id?': 'string', 'name?': 'string', 'type?': 'string' }),
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          'groupable?': 'boolean',
          'drid?': 'string',
          '_updatedAt?': 'string',
        }),
        'lm?': 'string',
      }),
      'classificationBanner?': type({
        'style?': "'classic'",
        'uppercase?': 'boolean',
        'monospace?': 'boolean',
        'text?': type('string').describe('The banner text shown in the room.'),
        'segments?': type(
          type({
            'attrId?': type('string').describe(
              'The `id` of the attribute entry in the banner configuration.',
            ),
            'text?': 'string',
          }),
        )
          .array()
          .describe(
            'One entry per attribute shown in the banner of an ABAC-managed room. Empty for a banner from the non-ABAC banner list.',
          ),
        'backgroundColor?': type('string').describe(
          'The banner background color, in `#RRGGBB` format.',
        ),
        'color?': type('string').describe('The banner text color, in `#RRGGBB` format.'),
      }).describe(
        'The classification banner that applies to the room. Present only when a configured banner applies. Contains the resolved banner only, not the banner configuration.',
      ),
      'abacRequiredAttributes?': type('string[]').describe(
        'Attribute keys required in every ABAC room. Present only while ABAC enforcement across all workspace rooms is on.',
      ),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RoomsGetDiscussions = os
  .route({
    method: 'GET',
    path: '/api/v1/rooms.getDiscussions',
    tags: ['Rooms'],
    summary: 'Get Room Discussions',
    description:
      "Get all <a href='https://docs.rocket.chat/docs/discussions' target='_blank'>discussions</a> of a room. \n\n### Changelog\n| Version | Description   |\n| ------- | --------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 1.0.0   | Added         |",
  })
  .input(
    type({
      'roomName?': type('string'),
      'roomId?': type('string'),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('string'),
    }),
  )
  .output(
    type({
      'discussions?': type(
        type({
          '_id?': 'string',
          'fname?': 'string',
          '_updatedAt?': 'string',
          'topic?': 'string',
          'prid?': 'string',
          'encrypted?': 'boolean',
          'name?': 'string',
          't?': 'string',
          'msgs?': 'number.integer',
          'usersCount?': 'number.integer',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          'ts?': 'string',
          'ro?': 'boolean',
          'default?': 'boolean',
          'sysMes?': 'boolean',
          'lastMessage?': type({
            '_id?': 'string',
            'rid?': 'string',
            'msg?': 'string',
            'ts?': 'string',
            'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
            '_updatedAt?': 'string',
            'urls?': type(type({})).array(),
            'mentions?': type(type({})).array(),
            'channels?': type(type({})).array(),
            'md?': type(
              type({
                'type?': 'string',
                'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
              }),
            ).array(),
          }),
          'lm?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RoomsGet = os
  .route({
    method: 'GET',
    path: '/api/v1/rooms.get',
    tags: ['Rooms'],
    summary: 'Get Rooms',
    description:
      'Get all opened rooms (all joined public & private channels and all DMs) of the authenticated user.\n\n### Changelog\n| Version | Description   |\n| ------- | --------------|\n| 0.72.0  | Added         |',
  })
  .input(type({ 'updatedSince?': type('string') }))
  .output(
    type({
      'update?': type(
        type({
          '_id?': 'string',
          'ts?': 'string',
          't?': 'string',
          'name?': 'string',
          'usernames?': 'string[]',
          'msgs?': 'number.integer',
          'usersCount?': 'number.integer',
          '_updatedAt?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          'default?': 'boolean',
          'lastMessage?': type({
            '_id?': 'string',
            't?': 'string',
            'rid?': 'string',
            'ts?': 'string',
            'msg?': 'string',
            'alias?': 'string | null',
            'attachments?': type(AttachmentSchema).array(),
            'file?': type({ '_id?': 'string', 'name?': 'string', 'type?': 'string' }),
            'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
            'groupable?': 'boolean',
            'drid?': 'string',
            '_updatedAt?': 'string',
            'urls?': type(type({ 'url?': 'string', 'meta?': type({}) })).array(),
            'mentions?': type(type({})).array(),
            'channels?': type(type({})).array(),
            'md?': type(
              type({
                'type?': 'string',
                'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
              }),
            ).array(),
          }),
          'lm?': 'string',
          'uids?': 'string[]',
          'ro?': 'boolean',
          'sysMes?': 'boolean',
        }),
      ).array(),
      'remove?': type(type({})).array(),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RoomsJoin = os
  .route({
    method: 'POST',
    path: '/api/v1/rooms.join',
    tags: ['Rooms'],
    summary: 'Join a Room',
    description:
      "Join a room of any type, including public channels, private groups, and discussions. Unlike the <a href='https://developer.rocket.chat/apidocs/join-a-channel' target='_blank'>channels.join</a> endpoint, which only joins public channels, this endpoint applies to all kinds of rooms. \n\n### Changelog\n| Version      | Description |\n| ------------ | ----------- |\n| 8.6.0   | Added       |",
  })
  .input(
    type(
      type({
        roomId: type('string').describe(
          'The ID of the room to join. Provide either `roomId` or `roomName`.',
        ),
        'joinCode?': type('string').describe(
          "The join code of the room. Rooms can be password-protected. In that case, users must enter the password for access. The join code isn't needed if the user has the `join-without-join-code` permission.",
        ),
        '+': 'reject',
      }),
    ).or(
      type({
        roomName: type('string').describe(
          'The name of the room to join. Provide either `roomId` or `roomName`.',
        ),
        'joinCode?': type('string').describe(
          "The join code of the room. Rooms can be password-protected. In that case, users must enter the password for access. The join code isn't needed if the user has the `join-without-join-code` permission.",
        ),
        '+': 'reject',
      }),
    ),
  )
  .output(
    type({
      'room?': type({
        '_id?': 'string',
        'name?': 'string',
        'fname?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'usersCount?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'default?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RoomsLeave = os
  .route({
    method: 'POST',
    path: '/api/v1/rooms.leave',
    tags: ['Rooms'],
    summary: 'Leave Room',
    description:
      'Leave a room. The following permissions are required:\n* `leave-c`: To leave a public room.\n* `leave-p`: To leave private room.\n\n### Changelog\n| Version | Description   |\n| ------- | --------------|\n| 0.72.0  | Added         |',
  })
  .input(type({ 'roomId?': type('string').describe('The room ID that you want to leave.') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RoomsDelete = os
  .route({
    method: 'POST',
    path: '/api/v1/rooms.delete',
    tags: ['Rooms'],
    summary: 'Delete Room',
    description:
      "Delete a room from the workspace. The following permissions are required:\n* `delete-c`: To delete a public room.\n* `delete-d`: To delete direct messages.\n* `delete-p`: To delete private rooms.\n* `delete-team`: To delete a team.\n* `delete-team-channel`: To delete a channel within a team, also requires the `delete-c` permission.\n* `delete-team-group`: To delete a private channel within a team, also requires the `delete-p` permission.\n\n> You can't use this endpoint to delete a team's main room. Use [Delete a Team endpoint](https://developer.rocket.chat/apidocs/delete-a-team) instead.\n\n### Changelog\n| Version | Description   |\n| ------- | --------------|\n| 5.4.0   | Added         |",
  })
  .input(type({ roomId: type('string').describe('The room ID that you want to delete.') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RoomsFavorite = os
  .route({
    method: 'POST',
    path: '/api/v1/rooms.favorite',
    tags: ['Rooms'],
    summary: 'Favorite/Unfavourite a Room',
    description:
      'Mark/Unmark a room as favourite.\n\n### Changelog\n| Version | Description   |\n| ------- | --------------|\n| 0.64.0   | Added        |',
  })
  .input(
    type({
      roomId: type('string').describe(
        "The room ID. Alternatively, enter the `roomName` parameter and provide the room's name as the value. You must be a member of the room.",
      ),
      favorite: type('boolean').describe('A boolean to mark the room as favourite or not.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RoomsAutocompleteAvailableForTeams = os
  .route({
    method: 'GET',
    path: '/api/v1/rooms.autocomplete.availableForTeams',
    tags: ['Rooms'],
    summary: 'Autocomplete Room Name for Team',
    description: 'Autocompletes room name available for conversion to team.',
  })
  .input(type({ name: type('string') }))
  .output(
    type({
      'items?': type(
        type({ '_id?': 'string', 'fname?': 'string', 'name?': 'string', 't?': 'string' }),
      ).array(),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RoomsAutocompleteChannelAndPrivate = os
  .route({
    method: 'GET',
    path: '/api/v1/rooms.autocomplete.channelAndPrivate',
    tags: ['Rooms'],
    summary: 'Autocomplete Room Name for Private and Public Rooms',
    description:
      'List the public and private rooms whose names match a given string, excluding <a href="https://docs.rocket.chat/docs/discussions" target="_blank">discussions</a>, <a href="https://docs.rocket.chat/docs/direct-messages" target="_blank">DMs</a>, and <a href="https://docs.rocket.chat/docs/omnichannel" target="_blank">omnichannel rooms</a>. The endpoint is valuable when performing search operations. It returns only rooms that the user belongs to.',
  })
  .input(type({ selector: type('string') }))
  .output(
    type({
      'items?': type(
        type({ '_id?': 'string', 'fname?': 'string', 'name?': 'string', 't?': 'string' }),
      ).array(),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RoomsAutocompleteAdminRooms = os
  .route({
    method: 'GET',
    path: '/api/v1/rooms.autocomplete.adminRooms',
    tags: ['Rooms'],
    summary: 'Admin Autocomplete Room Name for Private and Public Rooms',
    description:
      'List public and private rooms whose names match a given string, excluding <a href="https://docs.rocket.chat/docs/direct-messages" target="_blank">DMs</a>, and <a href="https://docs.rocket.chat/docs/omnichannel" target="_blank">omnichannel rooms</a>. This endpoint is valuable when performing search operations. Only workspace administrators can use it. Any one of the following permissions are required:\n* `view-room-administration`\n* `can-audit`',
  })
  .input(type({ selector: type('string') }))
  .output(
    type({
      'items?': type(
        type({ '_id?': 'string', 'fname?': 'string', 'name?': 'string', 't?': 'string' }),
      ).array(),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RoomsAdminRoomsGetRoom = os
  .route({
    method: 'GET',
    path: '/api/v1/rooms.adminRooms.getRoom',
    tags: ['Rooms'],
    summary: 'Get Admin of Room',
    description:
      'Retrieves the admin of a room.\n\nPermission required: `view-room-administration`\n\n### Changelog\n| Version | Description     |\n| ------- | --------------- |\n| 8.7.0   | Restored `customFields` in the response |\n| 2.4.0   | Added           |',
  })
  .input(type({ rid: type('string') }))
  .output(
    type({
      '_id?': 'string',
      'name?': 'string',
      'fname?': 'string',
      't?': 'string',
      'msgs?': 'number.integer',
      'usersCount?': 'number.integer',
      'u?': type({ '_id?': 'string', 'username?': 'string' }),
      'ro?': 'boolean',
      'default?': 'boolean',
      'customFields?': type({}).describe('The custom fields set on the room.'),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RoomsSaveRoomSettings = os
  .route({
    method: 'POST',
    path: '/api/v1/rooms.saveRoomSettings',
    tags: ['Rooms'],
    summary: 'Save Room Settings',
    description:
      'Updates the settings of an existing room.\n\nFor ABAC-managed rooms, the following guardrails apply:\n\n- Changing `roomAnnouncement`, `roomTopic`, or `roomDescription` is rejected with `error-action-not-allowed`.\n- Setting `default: true` on an ABAC-managed room is rejected with `error-action-not-allowed`.\n- Changing `roomType` from `p` to `c` is rejected with `error-action-not-allowed`. The same guard applies to private rooms in ABAC-managed private teams.\n- When `roomType` changes to `c` (public) and conversion is allowed, existing room ABAC attributes are cleared as part of the conversion.\n\nPermission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ------------|\n| 8.5.0   | Added ABAC guardrails: announcement, topic, description, default flag, and conversion to public are blocked on ABAC-managed rooms. |\n| 3.13.0  | Added       |',
  })
  .input(
    type({
      rid: type('string').describe('The room ID.'),
      'roomName?': type('string').describe('The name of the room.'),
      'roomDescription?': type('string').describe('The description of the room.'),
      'roomAvatar?': type('string').describe('The base64 image.'),
      'featured?': type('boolean').describe('Whether the room is featured or not.'),
      'roomTopic?': type('string').describe('The topic of the room.'),
      'roomAnnouncement?': type('string').describe('The announcement of the room.'),
      'roomCustomFields?': type({}).describe('An object of the custom fields of the room.'),
      'roomType?': type('string').describe(
        'The type of the room. It could be `c` for public rooms or `p` for private rooms.',
      ),
      'readOnly?': type('boolean').describe('Whether the room is read-only or not.'),
      'reactWhenReadOnly?': type('boolean').describe(
        'Whether users can react when the room is read-only.',
      ),
      'systemMessages?': type('string[]').describe('The system messages that the room supports.'),
      'default?': type('boolean').describe('Whether the room is the default room or not.'),
      'joinCode?': type('string').describe('The join code of the room.'),
      'streamingOptions?': type({}).describe('The streaming options of the room.'),
      'retentionEnabled?': type('boolean').describe(
        'Whether retention is enabled for the room or not.',
      ),
      'retentionMaxAge?': type('string').describe(
        'The maximum age (in days) of messages to be retained in the room.',
      ),
      'retentionExcludePinned?': type('boolean').describe(
        'Whether to exclude pinned messages from retention or not.',
      ),
      'retentionFilesOnly?': type('boolean').describe(
        'Whether to retain only files in the room or not.',
      ),
      'retentionIgnoreThreads?': type('boolean').describe(
        'Whether to ignore threads when retaining messages or not.',
      ),
      'retentionOverrideGlobal?': type('boolean').describe(
        'Whether to override the global retention settings for the room or not.',
      ),
      'encrypted?': type('boolean').describe('Whether the room is encrypted or not.'),
      'favorite?': type({}).describe(
        'The favorite settings of the room. Whether the room is marked as favorite and whether it is set as the default room.',
      ),
      'sidepanel?': type({
        'items?': type('string[]').describe('The options are `discussions` and `channels`.'),
      }).describe("List the team's channels or discussions to be displayed in the sidepanel."),
    }),
  )
  .output(type({ 'rid?': 'string', 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RoomsNameExists = os
  .route({
    method: 'GET',
    path: '/api/v1/rooms.nameExists',
    tags: ['Rooms'],
    summary: 'Check if Room Name Exists',
    description: 'Check if the room name exists',
  })
  .input(type({ roomName: type('string') }))
  .output(type({ 'exists?': 'boolean', 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RoomsChangeArchivationState = os
  .route({
    method: 'POST',
    path: '/api/v1/rooms.changeArchivationState',
    tags: ['Rooms'],
    summary: 'Change Room Archive State',
    description:
      'Archive or unarchive a room. Permissions required:\n* `archive-room`: To archive a room.\n* `unarchive-room`: To unarchive a room.\n\n### Changelog\n| Version | Description      |\n| ------- | ---------------- |\n| 3.3.0  | Added             |',
  })
  .input(
    type({
      rid: type('string').describe('The room Id.'),
      action: type('string').describe('It can either be archive or otherwise unarchived.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RoomsExport = os
  .route({
    method: 'POST',
    path: '/api/v1/rooms.export',
    tags: ['Rooms'],
    summary: 'Export Room',
    description:
      'Export room messages to a file or email. When exporting to a file, the ZIP file is stored in the `/tmp` directory on the Rocket.Chat server, and its details are recorded in the `rocketchat_user_data_files` collection in MongoDB.\n\nPermission required: `mail-messages`\n\n### Changelog\n\n| Version | Description                          |\n| ------- | ------------------------------------ |\n| 3.8.0   | Added                                |\n',
  })
  .input(
    type({
      rid: type('string').describe('The room ID.'),
      type: type('string').describe(
        'How you want the room to be exported. The type of export selected determines the remaining required parameters. It can be either `email` or `file`.',
      ),
      'dateFrom?': type('string').describe(
        'Start date to begin fetching. Use `dateFrom` if  the type is `file`. By default, it selects the oldest possible date.',
      ),
      'dateTo?': type('string').describe(
        'End date for fetching. By default it selects the current date. Use `dateTo` if  the `type` is  `file`.',
      ),
      'format?': type('string').describe(
        'The file type to export as. It can either be `html` or `json`. Use `format` if  the `type` is  `file`.',
      ),
      'toUsers?': type('string[]').describe(
        'An array of users that should recieve the export. ecieve the export. It is required if `type` is `email`.',
      ),
      'toEmails?': type('string[]').describe(
        'An array of any additional emails that should recieve the export. It is required if `type` is `email`. ',
      ),
      'messages?': type('string[]').describe(
        'An array of  messageId for  the messages that should be exported. It is required if `type` is `email`.  ',
      ),
      'subject?': type('string').describe(
        'The subject of the email. It is required if `type` is `email`. ',
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RoomsMuteUser = os
  .route({
    method: 'POST',
    path: '/api/v1/rooms.muteUser',
    tags: ['Rooms'],
    summary: 'Mute User in Room',
    description:
      'Mute a particular user in a room. Permission required: `mute-user`. The room becomes read-only for the muted user. They can still view messages but cannot send any until unmuted.\n\n### Changelog\n\n| Version | Description                          |\n| ------- | ------------------------------------ |\n| 6.8.0   | Added                                |\n',
  })
  .input(
    type({
      userId: type('string').describe(
        'The user that you want to mute. Alternatively, use the `username` parameter and enter the username as the value.',
      ),
      roomId: type('string').describe('The room ID.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RoomsUnmuteUser = os
  .route({
    method: 'POST',
    path: '/api/v1/rooms.unmuteUser',
    tags: ['Rooms'],
    summary: 'Unmute User in Room',
    description:
      'Unmute a particular user in a room. Permission required: `mute-user`\n\n### Changelog\n\n| Version | Description                          |\n| ------- | ------------------------------------ |\n| 6.8.0   | Added                                |\n',
  })
  .input(
    type({
      userId: type('string').describe(
        'The user that you want to unmute. Alternatively, use the `username` parameter.',
      ),
      roomId: type('string').describe('The room ID.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RoomsCreateDiscussion = os
  .route({
    method: 'POST',
    path: '/api/v1/rooms.createDiscussion',
    tags: ['Rooms'],
    summary: 'Create Discussion',
    description:
      'Creates a new discussion for the room. It requires at least one of the following permissions: `start-discussion` OR `start-discussion-other-user`, AND must be with the following setting enabled: `Discussion_enabled`.\nThe caller must be a member of the parent room. Apps are exempt from this check.\n\nWhen **Force end-to-end encryption on private rooms** is enabled, you cannot create a discussion under an unencrypted private room. Make the parent room public or enable encryption on it before creating the discussion.\n\n### Changelog\n| Version | Description                                                                                   |\n| ------- | --------------------------------------------------------------------------------------------- |\n| 9.0.0   | Requires the caller to be a member of the parent room. Apps are exempt.                       |\n| 8.8.0   | Added forced encryption checks for private-room discussions.                                      |\n| 1.0.0   | Added                                                                                         |',
  })
  .input(
    type({
      prid: type('string').describe('Parent room ID of the discussion.'),
      t_name: type('string').describe('Discussion name.'),
      'users?': type('string[]').describe(
        'Array of users to join in the discussion, if not provided, it will be an empty array. (Note: if provided, it must be an array).',
      ),
      'pmid?': type('string').describe(
        'Parent message ID (if the discussion comes from a message).',
      ),
      'reply?': type('string').describe('The reply of the discussion.'),
    }),
  )
  .output(
    type({
      'discussion?': type({
        'rid?': 'string',
        'name?': 'string',
        'fname?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'usersCount?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'topic?': 'string',
        'prid?': 'string',
        'ts?': 'string',
        'ro?': 'boolean',
        'sysMes?': 'boolean',
        'default?': 'boolean',
        '_updatedAt?': 'string',
        '_id?': 'string',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RoomsImages = os
  .route({
    method: 'GET',
    path: '/api/v1/rooms.images',
    tags: ['Rooms'],
    summary: 'Get Room Images',
    description: 'Retrieves the images of a room that you are a member of.',
  })
  .input(
    type({
      roomId: type('string'),
      'startingFromId?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'files?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'size?': 'number.integer',
          'type?': 'string',
          'rid?': 'string',
          'userId?': 'string',
          'store?': 'string',
          '_updatedAt?': 'string',
          'identify?': type({
            'format?': 'string',
            'size?': type({ 'width?': 'number.integer', 'height?': 'number.integer' }),
          }),
          'complete?': 'boolean',
          'etag?': 'string',
          'path?': 'string',
          'progress?': 'number.integer',
          'token?': 'string',
          'uploadedAt?': 'string',
          'uploading?': 'boolean',
          'url?': 'string',
          'typeGroup?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AuditRoomsMembers = os
  .route({
    method: 'GET',
    path: '/api/v1/audit/rooms.members',
    tags: ['Rooms'],
    summary: 'Audit and Get Room Members',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nAudit any public or private room and view the room members. You don\'t need to be a member of the room.\n\nPermission required: `view-members-list-all-rooms`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 6.12.0   | Added       |',
  })
  .input(
    type({
      roomId: type('string'),
      'filter?': type('string'),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown'),
    }),
  )
  .output(
    type({
      'members?': type(
        type({
          '_id?': 'string',
          'status?': 'string',
          'name?': 'string',
          'username?': 'string',
          '_updatedAt?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RoomsMembersOrderedByRole = os
  .route({
    method: 'GET',
    path: '/api/v1/rooms.membersOrderedByRole',
    tags: ['Rooms'],
    summary: 'Get Room Members Ordered by Role',
    description:
      'Get room members ordered by their roles. This endpoint sorts the members according to their role in the room in the order `Owners` > `Moderators` > all other members. This can be reversed using the query paramter `sort={"rolePriority":-1}`. You need not be a member of the room.\n\nIf the room is a broadcast room, you need the `view-broadcast-member-list` permission to view the room members.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Returns `403` instead of `401` when the caller is not authorized.       |\n| 7.3.0   | Added       |',
  })
  .input(
    type({
      roomId: type('string'),
      'roomName?': type('string'),
      'filter?': type('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('string'),
      'status?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(
    type({
      'members?': type(
        type({
          '_id?': 'string',
          'username?': 'string',
          'status?': 'string',
          '_updatedAt?': 'string',
          'name?': 'string',
          'roles?': 'string[]',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TeamsCreate = os
  .route({
    method: 'POST',
    path: '/api/v1/teams.create',
    tags: ['Teams'],
    summary: 'Create a New Team',
    description:
      "Create a new public or private team in the workspace.\n\nPermission required: `create-team`. When you create a team from an existing room by passing `room.id`, you also need the `edit-room` permission for that room. To create an ABAC-managed private team with `abacAttributes`, you also need the `create-abac-managed-room` permission.\n\nWhile **Enforce ABAC across all workspace rooms** is on, new private teams must be ABAC-managed and carry every attribute listed in **Attributes required in all ABAC rooms**.\n\nCreating a team from an existing room with `room.id` removes that room's ABAC attributes and records the removal in the ABAC audit log. If the room has attributes, you also need the `abac-management` and `manage-abac-admin-rooms` permissions or `edit-room-abac-attributes` in that room.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Creating a team from an existing room removes the room's ABAC attributes. |\n| 9.0.0   | Added the `abacAttributes` parameter and the `skippedMembers` response field. |\n| 8.7.0   | Enforced room permission checks when creating a team from an existing room. |\n| 3.13.0  | Added |",
    successDescription: 'OK\n\nNote that the `roomId` is main room ID of the team.',
  })
  .input(
    type({
      name: type('string').describe('The team name.'),
      type: type('0 | 1').describe(
        'Privacy of the team (0 - Public, 1 - Private). Any other value is rejected with a 400 error.',
      ),
      'members?': type('string[]').describe('The user IDs to add to the team when it is created.'),
      'room?': type({
        'id?': type('string').describe(
          "The ID of an existing room to use as the team's main room.",
        ),
        'readOnly?': 'boolean',
      }),
      'sidepanel?': type({
        'items?': type('string[]').describe('The options are `discussions` and `channels`.'),
      }).describe("List the team's channels or discussions to be displayed in the sidepanel."),
      'owner?': type('string').describe('Set the owner of the team.'),
      'abacAttributes?': type({ '[string]': 'string[]' }).describe(
        'Optional. Creates the team as an ABAC-managed private team with these attributes. Map of attribute keys to the values to assign, for example `{ "clearance": ["secret"] }`. Keys and values can contain letters, digits, `_` and `-`. Use 1 to 10 keys, each with 1 to 10 unique values.\nRequires ABAC to be enabled and the `create-abac-managed-room` permission. The team `type` must be `1` (private); a public team (`type` `0`) is rejected with `error-abac-attributes-private-rooms-only`, not converted to private. You cannot combine it with `room.id`, and `owner`, if sent, must be the caller. You can only assign values returned by `GET /api/v1/abac/attributes.listAssignable`. You must meet the attributes yourself; otherwise the request fails with `error-abac-creator-not-admitted` and no team is created. Members who do not meet the attributes are not added and are listed in `skippedMembers`.',
      ),
    }),
  )
  .output(
    type({
      'team?': type({
        '_id?': 'string',
        'name?': 'string',
        'type?': 'number.integer',
        'createdAt?': 'string',
        'createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
        '_updatedAt?': 'string',
        'roomId?': 'string',
      }),
      'skippedMembers?': type('string[]').describe(
        "Usernames of the requested members who were not added because they do not meet the team's ABAC attributes. Returned only when `abacAttributes` was sent and at least one member was skipped.",
      ),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TeamsListAll = os
  .route({
    method: 'GET',
    path: '/api/v1/teams.listAll',
    tags: ['Teams'],
    summary: 'Get List of All Teams',
    description:
      'Lists all the teams and their information.\n\nPermission required: `view-all-teams`',
    successDescription: 'OK\nNote that the `roomId` is main room ID of the team.',
  })
  .input(
    type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'teams?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'type?': 'number.integer',
          'createdAt?': 'string',
          'createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
          '_updatedAt?': 'string',
          'roomId?': 'string',
          'rooms?': 'number.integer',
          'numberOfUsers?': 'number.integer',
        }),
      ).array(),
      'total?': 'number.integer',
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TeamsList = os
  .route({
    method: 'GET',
    path: '/api/v1/teams.list',
    tags: ['Teams'],
    summary: 'Get List of Teams',
    description:
      'Lists the public and private teams the request sender is part of.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Removed the `query` parameter.       |',
    successDescription: 'OK\n\nNote that the `roomId` is main room id of the team.',
  })
  .input(
    type({
      'sort?': type('unknown'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'teams?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'type?': 'number.integer',
          'createdAt?': 'string',
          'createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
          '_updatedAt?': 'string',
          'roomId?': 'string',
          'rooms?': 'number.integer',
          'numberOfUsers?': 'number.integer',
        }),
      ).array(),
      'total?': 'number.integer',
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TeamsInfo = os
  .route({
    method: 'GET',
    path: '/api/v1/teams.info',
    tags: ['Teams'],
    summary: 'Get Team Info',
    description:
      "Gets a team's information. If the team is not public, the request sender must be a member of the team, or must have the `view-all-teams` permission.",
    successDescription: 'OK\n\nNote that the `roomId` is main room id of the team.',
  })
  .input(type({ 'teamId?': type('string'), 'teamName?': type('string') }))
  .output(
    type({
      'teamInfo?': type({
        '_id?': 'string',
        'name?': 'string',
        'type?': 'number.integer',
        'createdAt?': 'string',
        'createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
        '_updatedAt?': 'string',
        'roomId?': 'string',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TeamsUpdate = os
  .route({
    method: 'POST',
    path: '/api/v1/teams.update',
    tags: ['Teams'],
    summary: 'Update a Team',
    description:
      "Updates an existing team (name and type). \n\nPermission required: `edit-team`\n\nWhile ABAC is enabled, an ABAC-managed private team cannot be made public. The request fails with `error-action-not-allowed` and no change is applied, including a name change sent in the same request. While ABAC is disabled, making the team public removes the team room's ABAC attributes. In that case, you also need the `abac-management` and `manage-abac-admin-rooms` permissions or `edit-room-abac-attributes` in the team room.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Refused making an ABAC-managed team public while ABAC is enabled, with `error-action-not-allowed`. Making a team public while ABAC is disabled removes its ABAC attributes. |",
  })
  .input(
    type({
      teamId: type('string').describe('The team ID.'),
      data: type({ 'name?': 'string', 'type?': 'number.integer' }).describe(
        'The new team name and type (0 - public, 1 - private).',
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TeamsAddMembers = os
  .route({
    method: 'POST',
    path: '/api/v1/teams.addMembers',
    tags: ['Teams'],
    summary: 'Add Members to the Team',
    description:
      'Add members to a team.\n\nPermissions required: `add-team-member` or `edit-team-member`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- | \n| 9.0.0   | Assigning roles now requires the matching permission: `set-owner`, `set-moderator` or `set-leader` for those roles, and `access-permissions` for any other role except `member`. |',
  })
  .input(
    type({
      teamId: type('string').describe(
        "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
      ),
      members: type(
        type({
          'userId?': 'string',
          'roles?': type('string[]').describe(
            "To assign roles, you also need the permission for each role in the team's main room: `set-owner` for `owner`, `set-moderator` for `moderator`, and `set-leader` for `leader`. Any other role except `member` requires `access-permissions`, and the `admin` role also requires `assign-admin-role`. If you don't have them, the request fails with a `403` error.",
          ),
        }),
      )
        .array()
        .describe('The users (IDs and roles) to add to the team.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TeamsUpdateMember = os
  .route({
    method: 'POST',
    path: '/api/v1/teams.updateMember',
    tags: ['Teams'],
    summary: 'Update Team Member Info',
    description:
      "Updates a team member's roles. \n\nPermission required: `edit-team-member`\n\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Assigning roles now requires the matching permission: `set-owner`, `set-moderator` or `set-leader` for those roles, and `access-permissions` for any other role except `member`. |",
  })
  .input(
    type({
      teamId: type('string').describe(
        "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
      ),
      member: type({
        'userId?': type('string').describe('Enter the user ID.'),
        'roles?': type('unknown[]').describe(
          "You also need the permission for each role you add or remove: `set-owner` for `owner`, `set-moderator` for `moderator`, and `set-leader` for `leader`. Any other role except `member` requires `access-permissions`, and the `admin` role also requires `assign-admin-role`. If you don't have them, the request fails with a `403` error. ",
        ),
      }).describe('The users (IDs and roles) to add or update in the team.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TeamsMembers = os
  .route({
    method: 'GET',
    path: '/api/v1/teams.members',
    tags: ['Teams'],
    summary: 'List Team Members',
    description: 'List all members of a team. Permission required: `view-all-teams`',
  })
  .input(
    type({
      'teamName?': type('string'),
      'teamId?': type('string'),
      'name?': type('string'),
      'username?': type('string'),
      'status?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(
    type({
      'members?': type(
        type({
          'user?': type({
            '_id?': 'string',
            'username?': 'string',
            'name?': 'string',
            'status?': 'string',
            'settings?': type({
              'preferences?': type({ 'themeAppearence?': 'string' }),
              'profile?': type({}),
            }),
          }),
          'roles?': 'string[]',
          'createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
          'createdAt?': 'string',
        }),
      ).array(),
      'total?': 'number.integer',
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TeamsLeave = os
  .route({
    method: 'POST',
    path: '/api/v1/teams.leave',
    tags: ['Teams'],
    summary: 'Leave a Team',
    description: 'Leave a team',
  })
  .input(
    type({
      teamId: type('string').describe(
        "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
      ),
      rooms: type('string[]').describe('The team room IDs to remove the user from.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TeamsRemoveMember = os
  .route({
    method: 'POST',
    path: '/api/v1/teams.removeMember',
    tags: ['Teams'],
    summary: 'Remove Member from Team',
    description: 'Removes a member from a team. \n\nPermission required: `edit-team-member`',
  })
  .input(
    type({
      teamId: type('string').describe(
        "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
      ),
      userId: type('string').describe('The user ID to remove from the team.'),
      'rooms?': type('string[]').describe('The rooms (IDs) from which the user should be removed.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TeamsDelete = os
  .route({
    method: 'POST',
    path: '/api/v1/teams.delete',
    tags: ['Teams'],
    summary: 'Delete a Team',
    description:
      "Removes a team. \n\nPermission required: `delete-team`\n\nThe deletion completes even if the team's main room no longer exists, for example after an interrupted deletion. In that case, the main room is skipped, the team is removed, and the team name becomes available again. You can retry an interrupted deletion with this endpoint.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Succeeds when the main room is missing. |\n| 3.13.0  | Added |",
  })
  .input(
    type({
      'teamName?': type('string').describe(
        'Enter the team name. This parameter is required if `teamId` is not provided.',
      ),
      'teamId?': type('string').describe(
        'Enter the team ID. This parameter is required if `teamName` is not provided.',
      ),
      'roomsToRemove?': type('string[]').describe('The room IDs to delete along with the team.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TeamsAutocomplete = os
  .route({
    method: 'GET',
    path: '/api/v1/teams.autocomplete',
    tags: ['Teams'],
    summary: 'Autocomplete Team',
    description: 'List the teams whose names match a given pattern.',
  })
  .input(type({ name: type('string') }))
  .output(
    type({
      'teams?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'fname?': 'string',
          't?': 'string',
          'teamId?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TeamsConvertToChannel = os
  .route({
    method: 'POST',
    path: '/api/v1/teams.convertToChannel',
    tags: ['Teams'],
    summary: 'Convert Team to Channel',
    description:
      "Convert a team to a channel. Permission required: `convert-team`\n\nThe team's main room loses its ABAC attributes in this operation. The removal is recorded in the ABAC audit log as an `abac.object.attributes.removed` event for the room, with `reason` `api` and `change` `all-deleted`. If the team room has attributes, you also need the `abac-management` and `manage-abac-admin-rooms` permissions or `edit-room-abac-attributes` in the team room. Otherwise the request fails with `error-abac-not-authorized-to-modify-room` before anything changes.\nRooms that leave the team keep their attributes.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Converting a team to a channel removes the team room's ABAC attributes. |",
  })
  .input(
    type({ teamId: type('string').describe('The team ID that you want to convert to a channel.') }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TeamsAddRooms = os
  .route({
    method: 'POST',
    path: '/api/v1/teams.addRooms',
    tags: ['Teams'],
    summary: 'Add Rooms to a Team',
    description:
      'Add existing rooms to a team.\n\nPermission required: `move-room-to-team`\n\nRooms moved into the team lose their ABAC attributes. Each removal is recorded in the ABAC audit log as an `abac.object.attributes.removed` event for the room, with `reason` `api` and `change` `all-deleted`. If a room has attributes, you also need the `abac-management` and `manage-abac-admin-rooms` permissions or `edit-room-abac-attributes` in that room. Otherwise the request fails with `error-abac-not-authorized-to-modify-room` before anything changes.\nIf you are not a member of a private room in `rooms`, the request fails with `invalid-room` and no room is moved, even with administrator permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Moving a room into a team removes its ABAC attributes. |',
  })
  .input(
    type({
      teamId: type('string').describe(
        "Enter the team ID to which you want to add the rooms. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
      ),
      rooms: type('string[]').describe('The IDs of the rooms to be added to the team.'),
    }),
  )
  .output(
    type({
      'rooms?': type(
        type({
          '_id?': 'string',
          'fname?': 'string',
          'customFields?': type({}),
          'description?': 'string',
          'broadcast?': 'boolean',
          'encrypted?': 'boolean',
          'federated?': 'boolean',
          'name?': 'string',
          't?': 'string',
          'msgs?': 'number.integer',
          'usersCount?': 'number.integer',
          'u?': type({ '_id?': 'string', 'username?': 'string' }),
          'ts?': 'string',
          'ro?': 'boolean',
          'default?': 'boolean',
          'sysMes?': 'boolean',
          '_updatedAt?': 'string',
          'lm?': 'string',
          'lastMessage?': type({
            '_id?': 'string',
            't?': 'string',
            'msg?': 'string',
            'groupable?': 'boolean',
            'blocks?': type(
              type({
                'type?': 'string',
                'blockId?': 'string',
                'callId?': 'string',
                'appId?': 'string',
              }),
            ).array(),
            'ts?': 'string',
            'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
            'rid?': 'string',
            '_updatedAt?': 'string',
            'urls?': type(type({})).array(),
            'mentions?': type(type({})).array(),
            'channels?': type(type({})).array(),
          }),
          'teamId?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TeamsRemoveRoom = os
  .route({
    method: 'POST',
    path: '/api/v1/teams.removeRoom',
    tags: ['Teams'],
    summary: 'Remove Room from the Team',
    description:
      'Removes a room from a team. \n\nPermissions required: `remove-team-channel`, `view-all-team-channels`',
  })
  .input(
    type({
      'teamName?': type('string').describe(
        'Enter the team name. This parameter is required if `teamId` is not provided.',
      ),
      'teamId?': type('string').describe(
        'Enter the team ID. This parameter is required if `teamName` is not provided.',
      ),
      'roomId?': type('string').describe('The room ID to be removed from the team.'),
    }),
  )
  .output(
    type({
      'room?': type({
        '_id?': 'string',
        'fname?': 'string',
        'customFields?': type({}),
        'description?': 'string',
        'broadcast?': 'boolean',
        'encrypted?': 'boolean',
        'federated?': 'boolean',
        'name?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'usersCount?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'default?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
        'lm?': 'string',
        'lastMessage?': type({
          '_id?': 'string',
          't?': 'string',
          'msg?': 'string',
          'groupable?': 'boolean',
          'blocks?': type(
            type({
              'type?': 'string',
              'blockId?': 'string',
              'callId?': 'string',
              'appId?': 'string',
            }),
          ).array(),
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          'rid?': 'string',
          '_updatedAt?': 'string',
          'urls?': type(type({})).array(),
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
        }),
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1TeamsUpdateRoom = os
  .route({
    method: 'POST',
    path: '/api/v1/teams.updateRoom',
    tags: ['Teams'],
    summary: 'Update Room in a Team',
    description:
      'Updates a room from a team. \n\nPermissions required: `edit-team-channel`, `view-all-team-channels`',
  })
  .input(
    type({
      roomId: type('string').describe('The room ID that you want to update.'),
      isDefault: type('boolean').describe('Sets the room as auto-join (true) or not (false).'),
    }),
  )
  .output(
    type({
      'room?': type({
        '_id?': 'string',
        'fname?': 'string',
        'customFields?': type({}),
        'description?': 'string',
        'broadcast?': 'boolean',
        'encrypted?': 'boolean',
        'federated?': 'boolean',
        'name?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'usersCount?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'default?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
        'lm?': 'string',
        'lastMessage?': type({
          '_id?': 'string',
          't?': 'string',
          'msg?': 'string',
          'groupable?': 'boolean',
          'blocks?': type(
            type({
              'type?': 'string',
              'blockId?': 'string',
              'callId?': 'string',
              'appId?': 'string',
            }),
          ).array(),
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          'rid?': 'string',
          '_updatedAt?': 'string',
          'urls?': type(type({})).array(),
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
        }),
        'teamId?': 'string',
        'teamDefault?': 'boolean',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TeamsListRooms = os
  .route({
    method: 'GET',
    path: '/api/v1/teams.listRooms',
    tags: ['Teams'],
    summary: 'List Rooms of a Team',
    description:
      'List all rooms in a team. Permissions required: `view-all-teams`, `view-all-team-channels`',
  })
  .input(
    type({
      'teamId?': type('string'),
      'teamName?': type('string'),
      'type?': type('string'),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'rooms?': type(
        type({
          '_id?': 'string',
          'fname?': 'string',
          'customFields?': type({}),
          'description?': 'string',
          'broadcast?': 'boolean',
          'encrypted?': 'boolean',
          'federated?': 'boolean',
          'name?': 'string',
          't?': 'string',
          'msgs?': 'number.integer',
          'usersCount?': 'number.integer',
          'u?': type({ '_id?': 'string', 'username?': 'string' }),
          'ts?': 'string',
          'ro?': 'boolean',
          'default?': 'boolean',
          'sysMes?': 'boolean',
          '_updatedAt?': 'string',
          'lm?': 'string',
          'lastMessage?': type({
            '_id?': 'string',
            't?': 'string',
            'msg?': 'string',
            'groupable?': 'boolean',
            'blocks?': type(
              type({
                'type?': 'string',
                'blockId?': 'string',
                'callId?': 'string',
                'appId?': 'string',
              }),
            ).array(),
            'ts?': 'string',
            'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
            'rid?': 'string',
            '_updatedAt?': 'string',
            'urls?': type(type({})).array(),
            'mentions?': type(type({})).array(),
            'channels?': type(type({})).array(),
          }),
          'teamId?': 'string',
          'teamDefault?': 'boolean',
        }),
      ).array(),
      'total?': 'number.integer',
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TeamsListRoomsOfUser = os
  .route({
    method: 'GET',
    path: '/api/v1/teams.listRoomsOfUser',
    tags: ['Teams'],
    summary: 'List User Rooms of a Team',
    description:
      "Lists only the team's rooms that a particular user has joined.\n\nPermissions required: `view-all-teams`, `view-all-team-channels`",
  })
  .input(
    type({
      'teamName?': type('string'),
      'teamId?': type('string'),
      userId: type('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'rooms?': type(
        type({
          '_id?': 'string',
          'fname?': 'string',
          'customFields?': type({}),
          'description?': 'string',
          'broadcast?': 'boolean',
          'encrypted?': 'boolean',
          'federated?': 'boolean',
          'name?': 'string',
          't?': 'string',
          'msgs?': 'number.integer',
          'usersCount?': 'number.integer',
          'u?': type({ '_id?': 'string', 'username?': 'string' }),
          'ts?': 'string',
          'ro?': 'boolean',
          'default?': 'boolean',
          'sysMes?': 'boolean',
          '_updatedAt?': 'string',
          'lm?': 'string',
          'lastMessage?': type({
            '_id?': 'string',
            't?': 'string',
            'msg?': 'string',
            'groupable?': 'boolean',
            'blocks?': type(
              type({
                'type?': 'string',
                'blockId?': 'string',
                'callId?': 'string',
                'appId?': 'string',
              }),
            ).array(),
            'ts?': 'string',
            'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
            'rid?': 'string',
            '_updatedAt?': 'string',
            'urls?': type(type({})).array(),
            'mentions?': type(type({})).array(),
            'channels?': type(type({})).array(),
          }),
          'teamId?': 'string',
          'teamDefault?': 'boolean',
          'isLastOwner?': 'boolean',
        }),
      ).array(),
      'total?': 'number.integer',
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TeamsListChildren = os
  .route({
    method: 'GET',
    path: '/api/v1/teams.listChildren',
    tags: ['Teams'],
    summary: 'List Rooms and Discussions of a Team',
    description:
      "Lists a particular team's public rooms, discussions, and the rooms (public/private) a user is part of from the team's main room.\nCurrently, this endpoint returns the discussions from the parent team rooms only; discussions from sub-channels are not returned.",
  })
  .input(
    type({
      'teamName?': type('string'),
      'teamId?': type('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown'),
      'filter?': type('string'),
      'type?': type('string'),
      'roomId?': type('string'),
    }),
  )
  .output(
    type({
      'total?': 'number.integer',
      'data?': type(
        type({
          '_id?': 'string',
          'fname?': 'string',
          '_updatedAt?': 'string',
          'topic?': 'string',
          'broadcast?': 'boolean',
          'encrypted?': 'boolean',
          'name?': 'string',
          't?': 'string',
          'msgs?': 'number.integer',
          'usersCount?': 'number.integer',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          'ts?': 'string',
          'ro?': 'boolean',
          'default?': 'boolean',
          'sysMes?': 'boolean',
          'teamId?': 'string',
          'teamMain?': 'boolean',
          'lastMessage?': type({
            '_id?': 'string',
            'rid?': 'string',
            'msg?': 'string',
            'ts?': 'string',
            'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
            '_updatedAt?': 'string',
            'urls?': type(type({})).array(),
            'mentions?': type(type({})).array(),
            'channels?': type(type({})).array(),
            'md?': type(
              type({
                'type?': 'string',
                'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
              }),
            ).array(),
          }),
          'lm?': 'string',
          'customFields?': type({}),
        }),
      ).array(),
      'offset?': 'number.integer',
      'count?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1GroupsOnline = os
  .route({
    method: 'GET',
    path: '/api/v1/groups.online',
    tags: ['Groups'],
    summary: 'Get Group Online Users',
    description:
      'Lists all online users of a particular group (private channel). You will not be able to view the users if you are not a member of this private channel, unless you have admin permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Made the `_id` parameter required. Returns `403` with `errorType: error-forbidden` instead of `400` when refused.       |\n| 0.52.0  | Added       |\n|7.0.0   | Replaced `query` parameter with `_id` parameter       |        ',
  })
  .input(type({ _id: type('string') }))
  .output(
    type({
      'online?': type(type({ '_id?': 'string', 'username?': 'string' })).array(),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1GroupsGetIntegrations = os
  .route({
    method: 'GET',
    path: '/api/v1/groups.getIntegrations',
    tags: ['Groups'],
    summary: 'Get Group Integrations',
    description:
      "Retrieves the integrations that the group/channel has. At least one of the following integration permissions is required:\n* `manage-incoming-integrations`\n* `manage-own-incoming-integrations`\n* `manage-outgoing-integrations`\n* `manage-own-outgoing-integrations`\n\nIt will return the integrations based on the user's permission. \n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Removed the `fields` and `query` parameters. Returns `403` with `errorType: error-forbidden` instead of `400` when refused.       |\n| 1.1.0  | Separate permissions in incoming and outgoing. |\n| 0.49.0 | Added                                          |",
  })
  .input(
    type({
      roomId: type('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown'),
    }),
  )
  .output(
    type({
      'integrations?': type(
        type({
          '_id?': 'string',
          'enabled?': 'boolean',
          'username?': 'string',
          'alias?': 'string',
          'avatar?': 'string',
          'name?': 'string',
          'triggerWords?': 'string[]',
          'urls?': 'string[]',
          'token?': 'string',
          'script?': 'string',
          'scriptEnabled?': 'boolean',
          'impersonateUser?': 'boolean',
          'scriptCompiled?': 'string',
          'scriptError?': 'string',
          'type?': 'string',
          'userId?': 'string',
          'channel?': 'string[]',
          '_createdAt?': 'string',
          '_createdBy?': type({ 'username?': 'string', '_id?': 'string' }),
          '_updatedAt?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GroupsAddAll = os
  .route({
    method: 'POST',
    path: '/api/v1/groups.addAll',
    tags: ['Groups'],
    summary: 'Add All Users to Group',
    description:
      'Add all workspace users to the private channel. You can do this if you are a member of the private channel or have admin permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.55.0  | Added       |',
  })
  .input(
    type({
      roomId: type('string').describe(
        "Enter the group ID. Alternatively, you can enter the name using the `roomName` query parameter. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
      ),
      'activeUsersOnly?': type('boolean').describe('Add only active users to the room.'),
    }),
  )
  .output(
    type({
      'channel?': type({
        '_id?': 'string',
        'name?': 'string',
        't?': 'string',
        'usernames?': 'string[]',
        'msgs?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GroupsAddLeader = os
  .route({
    method: 'POST',
    path: '/api/v1/groups.addLeader',
    tags: ['Groups'],
    summary: 'Add Group Leader',
    description:
      "Assign the `leader` role to a user in a private channel. Learn more about roles from the <a href='https://docs.rocket.chat/docs/roles-in-rocketchat' target='_blank'>Roles in Rocket.Chat</a> document.\n\nPermission required:  `set-leader` \n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.58.0  | Added.      |",
  })
  .input(
    type({
      roomId: type('string').describe("The groups's (private channel) ID."),
      userId: type('string').describe("The user's ID."),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GroupsAddModerator = os
  .route({
    method: 'POST',
    path: '/api/v1/groups.addModerator',
    tags: ['Groups'],
    summary: 'Add Group Moderator',
    description:
      "Assign the `moderator` role to a user in a private channel. Learn more about roles from the <a href='https://docs.rocket.chat/docs/roles-in-rocketchat' target='_blank'>Roles in Rocket.Chat</a> document.\n\nPermission required: `set-moderator`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.49.4  | Added.      |",
  })
  .input(
    type({
      roomId: type('string').describe("The groups's (private channel) ID."),
      userId: type('string').describe("The user's ID."),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GroupsAddOwner = os
  .route({
    method: 'POST',
    path: '/api/v1/groups.addOwner',
    tags: ['Groups'],
    summary: 'Add Group Owner',
    description:
      "Assign `owner` role for a user in the current private channel. Learn more about roles from the <a href='https://docs.rocket.chat/docs/roles-in-rocketchat' target='_blank'>Roles in Rocket.Chat</a> document.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.49.4  | Added.      |",
  })
  .input(
    type({
      roomId: type('string').describe("Enter the group's (private channel) ID."),
      userId: type('string').describe("Enter the user's ID."),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GroupsArchive = os
  .route({
    method: 'POST',
    path: '/api/v1/groups.archive',
    tags: ['Groups'],
    summary: 'Archive a Group',
    description:
      'Archive a private channel. You need the `archive-room` permission.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n| 0.48.0  | Added       |',
  })
  .input(
    type({
      roomId: type('string').describe(
        "The group ID that you want to archive. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GroupsClose = os
  .route({
    method: 'POST',
    path: '/api/v1/groups.close',
    tags: ['Groups'],
    summary: 'Close Group',
    description:
      "Hides the private channel from the list of channels in the workspace sidebar, only if you're part of the group. It will reappear when someone sends a new message. You can search for hidden channels using the workspace **Directory**.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.48.0  | Added       |",
  })
  .input(
    type({
      'roomId?': type('string').describe(
        "The group ID that you want to close. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1GroupsCounters = os
  .route({
    method: 'GET',
    path: '/api/v1/groups.counters',
    tags: ['Groups'],
    summary: 'Get Group Counters',
    description:
      'Get the private channel information for the authenticated user. \n\nPermission required: `view-room-administration`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.65.0  | Added       |',
    successDescription:
      'OK\n\n**Note** The response returns the following information:\n- joined - Boolean flag that shows the particular user has joined the room or not.\n- members - Count of current room members.\n- unreads - Count of unread messages for specified user (calling user or for the provided `userId`).\n- unreadsFrom - Start date-time of unread interval for specified user.\n- msgs - Count of messages in the room.\n- latest - End date-time of unread interval for specified user (or date-time of last posted message).\n- userMentions - Count of user mentions in messages.',
  })
  .input(
    type({ 'roomId?': type('string'), 'roomName?': type('string'), 'userId?': type('string') }),
  )
  .output(
    type({
      'joined?': 'boolean',
      'members?': 'number.integer',
      'unreads?': 'number.integer',
      'unreadsFrom?': 'string',
      'msgs?': 'number.integer',
      'latest?': 'string',
      'userMentions?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GroupsCreate = os
  .route({
    method: 'POST',
    path: '/api/v1/groups.create',
    tags: ['Groups'],
    summary: 'Create Group',
    description:
      "Create a new private channel, optionally including specified users. Refer to the <a href='https://docs.rocket.chat/docs/channels' target='_blank'>Channels</a> documents for information on the available room options.\n\nThe following permissions are required:\n* `create-p`: This permission is required to create a private channel.\n* `create-team-group`: This permission is required if you want to create a private channel from an existing team.\n* `create-abac-managed-room`: This permission is required if you send `abacAttributes`.\n\nWhile **Enforce ABAC across all workspace rooms** is on, new private channels must be ABAC-managed and carry every attribute listed in **Attributes required in all ABAC rooms**.\n\n### Changelog\n| Version | Description                                                                                 |\n| ------- | ------------------------------------------------------------------------------------------- |\n| 9.0.0   | Added the `extraData.xmppFederated` parameter.                                              |\n| 9.0.0   | Added the `abacAttributes` parameter and the `skippedMembers` response field.               |\n| 8.8.0   | Added support for enforcing end-to-end encryption when creating private rooms.             |\n| 6.4.1   | Added `excludeSelf` param                                                                   |\n| 0.35.0  | Added                                                                                       |",
  })
  .input(
    type({
      name: type('string').describe('The name of the new private group.'),
      'readOnly?': type('boolean').describe(
        'Set if the private channel is read-only or not. The default value is false.',
      ),
      'members?': type('string[]').describe(
        'The users to add to the private channel when it is created.',
      ),
      'excludeSelf?': type('boolean').describe(
        'If set to true, the user calling the endpoint is not added as a member of the private channel. The default value is false.',
      ),
      'customFields?': type({}).describe(
        'You add custom fields for private rooms using this parameter. Enter the key and value that you want to associate with this room. For example, `{ "company": "sell-and-more" }`. The custom fields are not displayed in the workspace UI.',
      ),
      'abacAttributes?': type({ '[string]': 'string[]' }).describe(
        'Optional. Creates the private channel as an ABAC-managed room with these attributes. Map of attribute keys to the values to assign, for example `{ "clearance": ["secret"] }`. Keys and values can contain letters, digits, `_` and `-`. Use 1 to 10 keys, each with 1 to 10 unique values.\nRequires ABAC to be enabled and the `create-abac-managed-room` permission. You can only assign values returned by `GET /api/v1/abac/attributes.listAssignable`. You must meet the attributes yourself; otherwise the request fails with `error-abac-creator-not-admitted` and no room is created. A value outside the values you are offered returns `error-abac-invalid-attributes`. Members who do not meet the attributes are not added and are listed in `skippedMembers`.',
      ),
      'extraData?': type({
        'broadcast?': type('boolean').describe(
          'Whether the group should be a broadcast group. False by default.',
        ),
        'encrypted?': type('boolean').describe(
          'Whether the private room should use end-to-end encryption. When **Force end-to-end encryption on private rooms** is enabled, omit this field or set it to `true`. Setting it to `false` returns the `error-encrypted-private-rooms-enforced` error. Federated private rooms are exempt from this policy.',
        ),
        'teamId?': type('string').describe(
          'Enter the team ID for which you want to create a group. You will get an error if the team does not exist.',
        ),
        'xmppFederated?': type('boolean').describe(
          "Set to `true` to create the private channel as an XMPP federated room that users on remote XMPP servers can join. Its XMPP address is built from the private channel name, the MUC subdomain, and the domain set for the native XMPP server.\nThe native XMPP server must be enabled with a valid domain. Otherwise, the request fails with `error-xmpp-federation-disabled`. You can't combine it with `federated`, `encrypted`, `broadcast`, or `readOnly`; the request fails with `error-xmpp-room-options-not-allowed`. With `abacAttributes`, the request fails with `error-abac-federated-room-attributes`.\nThe created private channel is returned with an `xmppFederation` object that holds its XMPP address in `muc`.",
        ),
      }).describe(
        'Enter the following details for the object:\n\nNote: For more information, see <a href="https://docs.rocket.chat/docs/channels" target="_blank">Channels</a>.',
      ),
    }),
  )
  .output(
    type({
      'group?': type({
        '_id?': 'string',
        'name?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
        'usersCount?': 'number.integer',
        'abacAttributes?': type(type({ 'key?': 'string', 'values?': 'string[]' }))
          .array()
          .describe(
            "The room's ABAC attributes. Returned when the private channel was created with `abacAttributes`.",
          ),
        'xmppFederation?': XmppFederationSchema,
      }),
      'skippedMembers?': type('string[]').describe(
        "Usernames of the requested members who were not added because they do not meet the room's ABAC attributes. Returned only when `abacAttributes` was sent and at least one member was skipped.",
      ),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GroupsDelete = os
  .route({
    method: 'POST',
    path: '/api/v1/groups.delete',
    tags: ['Groups'],
    summary: 'Delete Group',
    description:
      'Delete a private room.\n\nThe following permissions are required: \n* `delete-p`: To delete a private channel.\n* `delete-team-group`: To delete a private channel that is part of a team.\n\n### Changelog\n| Version | Description              |\n| ------- | ------------------------ |\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n| 0.71.0  | Removed `group` property |\n| 0.49.0  | Added                    |',
  })
  .input(
    type({
      'roomId?': type('string').describe(
        "Enter the room ID. This parameter is required if no `roomName` is provided. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
      ),
      'roomName?': type('string').describe(
        'Enter the room name. This parameter is required if no `roomId` is provided.',
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1GroupsHistory = os
  .route({
    method: 'GET',
    path: '/api/v1/groups.history',
    tags: ['Groups'],
    summary: 'Get Group History',
    description:
      'Retrieves the messages from a private channel you belong to.\n\n### Changelog\n| Version | Description             |\n| ------- | ----------------------- |\n| 0.75.0  | Added `offset` property |\n| 0.48.0  | Added                   |',
  })
  .input(
    type({
      roomId: type('string'),
      'latest?': type('string'),
      'oldest?': type('string'),
      'inclusive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'unreads?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'messages?': type(
        type({
          '_id?': 'string',
          'rid?': 'string',
          'msg?': 'string',
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string' }),
          '_updatedAt?': 'string',
          't?': 'string',
          'groupable?': 'boolean',
        }),
      ).array(),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1GroupsInfo = os
  .route({
    method: 'GET',
    path: '/api/v1/groups.info',
    tags: ['Groups'],
    summary: 'Get Group Information',
    description:
      'Retrieves the information about a private channel you belong to.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.48.0  | Added       |',
  })
  .input(type({ 'roomId?': type('string'), 'roomName?': type('string') }))
  .output(
    type({
      'group?': type({
        '_id?': 'string',
        'name?': 'string',
        'fname?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'usersCount?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'customFields?': type({}),
        'broadcast?': 'boolean',
        'encrypted?': 'boolean',
        'ts?': 'string',
        'ro?': 'boolean',
        'default?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GroupsInvite = os
  .route({
    method: 'POST',
    path: '/api/v1/groups.invite',
    tags: ['Groups'],
    summary: 'Invite Users to Group',
    description:
      'Invite one user or bulk users to a private channel. Any of the following permissions are required:\n* `add-user-to-joined-room`: This permission is required if you want to add users to the channel that you have joined.\n* `add-user-to-any-p-room`: This permission is required to add users to any private channel.\n\nYou can identify the group by `roomId` or `roomName`, and the user(s) by `userId`, `username`, `userIds`, or `usernames`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n| 0.48.0  | Added       |',
  })
  .input(
    type({
      'roomId?': type('string').describe(
        "The group ID. This parameter is required if no `roomName` is provided. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
      ),
      'roomName?': type('string').describe(
        'The group name. This parameter is required if no `roomId` is provided.',
      ),
      'userId?': type('string').describe(
        'The ID of the user to be invited. This parameter is required if no `username`, `userIds`, or `usernames` is provided.',
      ),
      'username?': type('string').describe(
        'The username of the user to be invited. This parameter is required if no `userId`, `userIds`, or `usernames` is provided.',
      ),
      'userIds?': type('string[]').describe(
        'An array of user IDs to invite. This parameter is required if no `userId`, `username`, or `usernames` is provided.',
      ),
      'usernames?': type('string[]').describe(
        'An array of usernames to invite. This parameter is required if no `userId`, `username`, or `userIds` is provided.',
      ),
    }),
  )
  .output(
    type({
      'group?': type({
        '_id?': 'string',
        'ts?': 'string',
        't?': 'string',
        'name?': 'string',
        'usernames?': 'string[]',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'msgs?': 'number.integer',
        '_updatedAt?': 'string',
        'lm?': 'string',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GroupsKick = os
  .route({
    method: 'POST',
    path: '/api/v1/groups.kick',
    tags: ['Groups'],
    summary: 'Remove User from Group',
    description:
      'Remove a user from the private group/channel. Permission required: `kick-user-from-any-p-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n| 0.48.0  | Added       |',
  })
  .input(
    type({
      roomId: type('string').describe(
        'Enter the private room ID from which you want to remove the user.',
      ),
      userId: type('string').describe('Enter the user ID that you want to remove.'),
    }),
  )
  .output(
    type({
      'group?': type({
        '_id?': 'string',
        'name?': 'string',
        't?': 'string',
        'usernames?': 'string[]',
        'msgs?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GroupsLeave = os
  .route({
    method: 'POST',
    path: '/api/v1/groups.leave',
    tags: ['Groups'],
    summary: 'Leave Group',
    description:
      'Leave a private channel. Leave a private channel. If a group owner is leaving, they must set another owner before leaving the group. Permission required: `leave-p`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.48.0  | Added       |',
  })
  .input(type({ 'roomId?': type('string').describe('The group ID that you want to leave.') }))
  .output(
    type({
      'group?': type({
        '_id?': 'string',
        'name?': 'string',
        't?': 'string',
        'usernames?': 'string[]',
        'msgs?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1GroupsListAll = os
  .route({
    method: 'GET',
    path: '/api/v1/groups.listAll',
    tags: ['Groups'],
    summary: 'Get List of User Groups',
    description:
      "Lists all the private groups/channels of the workspace.\n\nPermission required: `view-room-administration`\n\n### Changelog\n| Version | Description                    |\n| ------- | ------------------------------ |\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 0.62.0  | Add 'query' parameter support. |\n| 0.59.0  | Added                          |",
  })
  .input(
    type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown'),
    }),
  )
  .output(
    type({
      'groups?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'fname?': 'string',
          't?': 'string',
          'msgs?': 'number.integer',
          'u?': type({ '_id?': 'string', 'username?': 'string' }),
          'customFields?': type({ 'companyId?': 'string' }),
          'ts?': 'string',
          'ro?': 'boolean',
          'sysMes?': 'boolean',
          '_updatedAt?': 'string',
        }),
      ).array(),
      'offset?': 'number.integer',
      'count?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1GroupsList = os
  .route({
    method: 'GET',
    path: '/api/v1/groups.list',
    tags: ['Groups'],
    summary: 'Get Groups',
    description:
      'Lists all the private channels you are a member of.\n\n### Changelog\n| Version | Description                                  |\n| ------- | -------------------------------------------- |\n| 0.67.0  | Removed `query` parameter support.           |\n| 0.62.0  | Add `query` parameter support.               |\n| 0.49.0  | Count and offset query parameters supported. |\n| 0.33.0  | Added                                        |',
  })
  .input(
    type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('string'),
    }),
  )
  .output(
    type({
      'groups?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          't?': 'string',
          'msgs?': 'number.integer',
          'u?': type({ '_id?': 'string', 'username?': 'string' }),
          'ts?': 'string',
          'ro?': 'boolean',
          'sysMes?': 'boolean',
          '_updatedAt?': 'string',
        }),
      ).array(),
      'offset?': 'number.integer',
      'count?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1GroupsMembers = os
  .route({
    method: 'GET',
    path: '/api/v1/groups.members',
    tags: ['Groups'],
    summary: 'List Group Members',
    description:
      'Lists the members of a private group. \n\nPermission required if the room is broadcast.: `view-broadcast-member-list`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.59.0  | Added       |',
  })
  .input(
    type({
      'roomId?': type('string'),
      'roomName?': type('string'),
      'sort?': type('unknown'),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'status?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter?': type('string'),
    }),
  )
  .output(
    type({
      'members?': type(
        type({
          '_id?': 'string',
          'status?': 'string',
          'name?': 'string',
          'utcOffset?': 'number.integer',
          'username?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1GroupsMessages = os
  .route({
    method: 'GET',
    path: '/api/v1/groups.messages',
    tags: ['Groups'],
    summary: 'Get Group Messages',
    description:
      'Lists all the messages in a private channel. \n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Removed the `query` parameter.       |\n| 7.0.0  | Added `mentionIds`, `starredIds`, `pinned` query parameters.|\n| 0.59.0  | Added       |',
  })
  .input(
    type({
      'roomId?': type('string'),
      'roomName?': type('string'),
      'sort?': type('unknown'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'mentionIds?': type('string'),
      'starredIds?': type('string'),
      'pinned?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      'messages?': type(
        type({
          '_id?': 'string',
          'rid?': 'string',
          'msg?': 'string',
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          '_updatedAt?': 'string',
          'reactions?': type({ ':frowning2:?': type({ 'usernames?': 'string[]' }) }),
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
          'starred?': type({ '_id?': 'string' }),
          't?': 'string',
          'groupable?': 'boolean',
          'attachments?': type(AttachmentSchema).array(),
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1GroupsModerators = os
  .route({
    method: 'GET',
    path: '/api/v1/groups.moderators',
    tags: ['Groups'],
    summary: 'Get Group Moderators',
    description:
      'Lists the moderators of a private channel.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.70.0  | Added       |',
  })
  .input(type({ 'roomId?': type('string'), 'roomName?': type('string') }))
  .output(type({ 'moderators?': type(type({})).array(), 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GroupsOpen = os
  .route({
    method: 'POST',
    path: '/api/v1/groups.open',
    tags: ['Groups'],
    summary: 'Add Group to List',
    description:
      "Use this endpoint to add the private group/channel back to the list of rooms in the workspace sidebar, if you have used the <a href='https://developer.rocket.chat/apidocs/close-group' target='_blank'>groups.close</a> endpoint to remove the channel from the sidebar.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.48.0  | Added       |",
  })
  .input(
    type({
      roomId: type('string').describe(
        'The room ID that you want to add to the sidebar. Alternatively, you can use the `roomName` parameter and enter the room name, instead of the ID.',
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GroupsRemoveLeader = os
  .route({
    method: 'POST',
    path: '/api/v1/groups.removeLeader',
    tags: ['Groups'],
    summary: 'Remove Group Leader',
    description:
      'Remove the `leader` role from a user in a private channel. \n\nPermission required: `set-leader`\n\n\n### Changelog\n\n| Version | Description |\n| ------- | ----------- |\n| 0.58.0  | Added       |',
  })
  .input(
    type({
      roomId: type('string').describe(
        "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
      ),
      userId: type('string').describe('The user ID.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GroupsRemoveModerator = os
  .route({
    method: 'POST',
    path: '/api/v1/groups.removeModerator',
    tags: ['Groups'],
    summary: 'Remove Group Moderator',
    description:
      'Remove the `moderator` role from a user in a private channel. \n\nPermission required: `set-moderator`\n\n### Changelog\n\n| Version | Description |\n| ------- | ----------- |\n| 0.49.4  | Added       |',
  })
  .input(
    type({
      roomId: type('string').describe(
        "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
      ),
      userId: type('string').describe(
        'The ID of the user to be removed from moderator role. Alternatively, you can use the `userName` parameter and enter the username, instead of the ID.',
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GroupsRemoveOwner = os
  .route({
    method: 'POST',
    path: '/api/v1/groups.removeOwner',
    tags: ['Groups'],
    summary: 'Remove Group Owner',
    description:
      'Remove the `owner` role from a user in a private channel. \n\nPermission required: `set-owner` \n\n### Changelog\n\n| Version | Description |\n| ------- | ----------- |\n| 0.49.4  | Added       |\n',
  })
  .input(
    type({
      roomId: type('string').describe(
        "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
      ),
      userId: type('string').describe('The ID of the user to be removed as owner '),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GroupsRename = os
  .route({
    method: 'POST',
    path: '/api/v1/groups.rename',
    tags: ['Groups'],
    summary: 'Rename Group',
    description:
      'Rename a private channel. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.48.0  | Added       |',
  })
  .input(
    type({
      roomId: type('string').describe(
        "The private group's ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
      ),
      name: type('string').describe(
        'The new name of the private group. It can not be the same as another or the existing name.',
      ),
    }),
  )
  .output(
    type({
      'group?': type({
        '_id?': 'string',
        'name?': 'string',
        't?': 'string',
        'usernames?': 'string[]',
        'msgs?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GroupsSetAnnouncement = os
  .route({
    method: 'POST',
    path: '/api/v1/groups.setAnnouncement',
    tags: ['Groups'],
    summary: 'Set Group Announcement',
    description:
      'Set the private channel announcement. Announcements are displayed at the top of the rooms, under the header.\nPermission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.70.0  | Added       |',
  })
  .input(
    type({
      roomId: type('string').describe(
        "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
      ),
      announcement: type('string').describe('The announcement to set for the private group.'),
    }),
  )
  .output(type({ 'announcement?': 'string', 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GroupsSetCustomFields = os
  .route({
    method: 'POST',
    path: '/api/v1/groups.setCustomFields',
    tags: ['Groups'],
    summary: 'Set Group Custom Fields',
    description:
      'Set custom fields for the private channel. These custom fields are not displayed on the workspace UI.\nPermission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.62.0  | Added       |',
  })
  .input(
    type({
      roomId: type('string').describe(
        "The private group's ID. Alternatively, use the `roomName` parameter and provide the room's name as the value. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
      ),
      customFields: type({}).describe('The custom fields to set for the private group.'),
    }),
  )
  .output(
    type({
      'group?': type({
        '_id?': 'string',
        'fname?': 'string',
        '_updatedAt?': 'string',
        'name?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'usersCount?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'sidepanel?': type({ 'items?': 'string[]' }),
        'teamId?': 'string',
        'teamMain?': 'boolean',
        'rolePrioritiesCreated?': 'number.integer',
        'lastMessage?': type({
          '_id?': 'string',
          'rid?': 'string',
          'msg?': 'string',
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          '_updatedAt?': 'string',
          'urls?': type(type({})).array(),
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
          'md?': type(
            type({
              'type?': 'string',
              'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
            }),
          ).array(),
        }),
        'lm?': 'string',
        'encrypted?': 'boolean',
        'e2eKeyId?': 'string',
        'retention?': type({ 'enabled?': 'boolean', 'overrideGlobal?': 'boolean' }),
        'announcement?': 'string',
        'announcementDetails?': 'string',
        'customFields?': type({ 'company?': 'string' }),
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GroupsSetDescription = os
  .route({
    method: 'POST',
    path: '/api/v1/groups.setDescription',
    tags: ['Groups'],
    summary: 'Set Group Description',
    description:
      'Set the description for the private channel. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.48.0  | Added       |',
  })
  .input(
    type({
      roomId: type('string').describe(
        "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
      ),
      description: type('string').describe('Enter a description for the private channel.'),
    }),
  )
  .output(type({ 'description?': 'string', 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GroupsSetPurpose = os
  .route({
    method: 'POST',
    path: '/api/v1/groups.setPurpose',
    tags: ['Groups'],
    summary: 'Set Group Purpose',
    description:
      '(Obsolete) Sets the description for the group/channel (the same as `groups.setDescription`).\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.48.0  | Added       |',
  })
  .input(
    type({
      roomId: type('string').describe('The private group ID.'),
      purpose: type('string').describe('The group purpose'),
    }),
  )
  .output(type({ 'purpose?': 'string', 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GroupsSetReadOnly = os
  .route({
    method: 'POST',
    path: '/api/v1/groups.setReadOnly',
    tags: ['Groups'],
    summary: 'Set Group as Read Only',
    description:
      "Set or unset a private channel as <a href='https://docs.rocket.chat/docs/channels#readonly-channels' target='_blank'>read-only</a>. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.49.0  | Added       |",
  })
  .input(
    type({
      roomId: type('string').describe(
        "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
      ),
      readOnly: type('boolean').describe('Boolean to represent the group read-only status'),
    }),
  )
  .output(
    type({
      'group?': type({
        '_id?': 'string',
        'name?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
        'usernames?': 'string[]',
        'joinCodeRequired?': 'boolean',
        'muted?': type(type({})).array(),
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GroupsSetTopic = os
  .route({
    method: 'POST',
    path: '/api/v1/groups.setTopic',
    tags: ['Groups'],
    summary: 'Set Group Topic',
    description:
      'Sets the topic for the private channel. The topic is displayed next to the room name in the header. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.48.0  | Added       |',
  })
  .input(
    type({
      roomId: type('string').describe(
        "The group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
      ),
      topic: type('string').describe("Enter the group's topic."),
    }),
  )
  .output(type({ 'topic?': 'string', 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GroupsSetType = os
  .route({
    method: 'POST',
    path: '/api/v1/groups.setType',
    tags: ['Groups'],
    summary: 'Set Group Type',
    description:
      "Set the room type. The group type can be either `c` (public) or `p` (private). Any of the following permissions are required:\n* `create-c`: This permission is required if you are changing a private channel to a public channel.\n* `create-p`: This permission is required if you are changing a public channel to a private room.\n* `create-team-channel`: This permission is required if you are changing a team's private channel to a public channel.\n* `create-team-group`: This permission is required if you are changing a team's public channel to a private room.\n\nFor ABAC-managed private rooms, changing the type from `p` to `c` is rejected with `error-action-not-allowed`.\nWhen the type changes to `c` (public) and the group has ABAC attributes, all ABAC attributes on the group are cleared as part of the conversion.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.5.0   | Added ABAC behavior for `p` -> `c`: ABAC-managed private rooms are rejected, and successful conversions to public clear group ABAC attributes. |\n| 0.49.0  | Added       |",
  })
  .input(
    type({
      roomId: type('string').describe(
        "The group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
      ),
      type: type('string').describe('Enter the group type.'),
    }),
  )
  .output(
    type({
      'group?': type({
        '_id?': 'string',
        'name?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'sysMes?': 'boolean',
        '_updatedAt?': 'string',
        'usernames?': 'string[]',
        'joinCodeRequired?': 'boolean',
        'muted?': type(type({})).array(),
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GroupsUnarchive = os
  .route({
    method: 'POST',
    path: '/api/v1/groups.unarchive',
    tags: ['Groups'],
    summary: 'Unarchive Group',
    description:
      'Unarchive a private channel. Permission required: `unarchive-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.48.0  | Added       |',
  })
  .input(type({ roomId: type('string').describe('The room ID that you want to unarchive.') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1GroupsFiles = os
  .route({
    method: 'GET',
    path: '/api/v1/groups.files',
    tags: ['Groups'],
    summary: 'Get Group Files',
    description:
      'Get all media files shared in a private channel.  \n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 0.64.0  | Change userId to user object in response       |\n| 0.59.0  | Added                                          |',
  })
  .input(
    type({
      'roomName?': type('string'),
      'roomId?': type('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown'),
      'typeGroup?': type('string'),
      'name?': type('string'),
    }),
  )
  .output(
    type({
      'files?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'size?': 'number.integer',
          'type?': 'string',
          'rid?': 'string',
          'description?': 'string',
          'store?': 'string',
          'complete?': 'boolean',
          'uploading?': 'boolean',
          'extension?': 'string',
          'progress?': 'number.integer',
          'user?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          '_updatedAt?': 'string',
          'instanceId?': 'string',
          'etag?': 'string',
          'path?': 'string',
          'token?': 'string',
          'uploadedAt?': 'string',
          'url?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GroupsSetEncrypted = os
  .route({
    method: 'POST',
    path: '/api/v1/groups.setEncrypted',
    tags: ['Groups'],
    summary: 'Set Group as Encrypted',
    description:
      "Set a private channel as encrypted. Learn about <a href='https://docs.rocket.chat/v1/docs/end-to-end-encryption-user-guide' target='_blank'>end-to-end encryption here</a>. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 3.13.0  | Added       |",
  })
  .input(
    type({
      encrypted: type('boolean').describe('Whether or not to encrypt the room.'),
      roomId: type('string').describe(
        'The group ID. Alternatively, use the `roomName` parameter and enter the group name.',
      ),
    }),
  )
  .output(
    type({
      'group?': type({
        '_id?': 'string',
        'fname?': 'string',
        'description?': 'string',
        'broadcast?': 'boolean',
        'encrypted?': 'boolean',
        'teamMain?': 'boolean',
        'name?': 'string',
        't?': 'string',
        'msgs?': 'number.integer',
        'usersCount?': 'number.integer',
        'u?': type({ '_id?': 'string', 'username?': 'string' }),
        'ts?': 'string',
        'ro?': 'boolean',
        'teamId?': 'string',
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1GroupsConvertToTeam = os
  .route({
    method: 'POST',
    path: '/api/v1/groups.convertToTeam',
    tags: ['Groups'],
    summary: 'Convert a Group to Team',
    description:
      'Convert a private channel to a team. Permissions required: `create-team`, `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 3.13.0  | Added       |',
  })
  .input(
    type({
      roomId: type('string').describe(
        'Enter the private channel that you want to convert to a private team.',
      ),
    }),
  )
  .output(
    type({
      'team?': type({
        '_id?': 'string',
        'name?': 'string',
        'type?': 'number.integer',
        'createdAt?': 'string',
        'createdBy?': type({ '_id?': 'string', 'username?': 'string' }),
        '_updatedAt?': 'string',
        'roomId?': 'string',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1GroupsRoles = os
  .route({
    method: 'GET',
    path: '/api/v1/groups.roles',
    tags: ['Groups'],
    summary: 'List Group Roles',
    description:
      'List all the roles of users in the private channel.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.65.0  | Added       |',
  })
  .input(type({ roomId: type('string') }))
  .output(
    type({
      'roles?': type(
        type({
          'rid?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          'roles?': 'string[]',
          '_id?': 'string',
        }),
      ).array(),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Directory = os
  .route({
    method: 'GET',
    path: '/api/v1/directory',
    tags: ['Directory'],
    summary: 'Directory',
    description:
      'Search workspace directory for users, channels and teams. \n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Removed the `query` parameter.       |\n| 8.9.0   | Changed the rate limit to 100 requests every 100 seconds per client IP addres. |\n| 7.0.0   | Added `type`, `workspace` and `text` query parameters |\n| 1.0.0   | Added workspace query param |\n| 0.65.0  | Added Pagination fields: count, total, offset |\n| 0.64.0  | Added |',
  })
  .input(
    type({
      'text?': type('string'),
      'type?': type('string'),
      'workspace?': type('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown'),
    }),
  )
  .output(
    type({
      'result?': type(
        type({
          '_id?': 'string',
          'createdAt?': 'string',
          'emails?': type(type({ 'address?': 'string', 'verified?': 'boolean' })).array(),
          'name?': 'string',
          'username?': 'string',
          'avatarETag?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RoomsOpen = os
  .route({
    method: 'POST',
    path: '/api/v1/rooms.open',
    tags: ['Rooms'],
    summary: 'Open a Room',
    description:
      'Marks a room as "open" for the user, i.e. removes it from the\nuser\'s list of hidden rooms and puts it back in the sidebar.',
  })
  .input(type({ roomId: type('string').describe('The ID of the room to open.') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RoomsHide = os
  .route({
    method: 'POST',
    path: '/api/v1/rooms.hide',
    tags: ['Rooms'],
    summary: 'Hide Room',
    description:
      'Hide rooms without restrictions based on type. You can only hide a room if you have access to it.\n\n### Changelog\n\n| Version | Description                          |\n| ------- | ------------------------------------ |\n|9.0.0   | Returns `403` instead of `401` when the caller is not authorized.       |\n| 7.4.0   | Added                                |\n',
  })
  .input(type({ 'roomId?': 'string' }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1FindOrCreateInvite = os
  .route({
    method: 'POST',
    path: '/api/v1/findOrCreateInvite',
    tags: ['Room Invites'],
    summary: 'Find or Create Invite',
    description:
      'Creates or return an existing invite with the specified parameters. \n\n<a href="https://docs.rocket.chat/docs/permissions" target="_blank">Permission</a> required: `create-invite-links`',
  })
  .input(
    type({
      rid: type('string').describe('The room ID that the invite is being created for.'),
      days: type('number.integer').describe(
        'The number of days that the invite will be valid for. Send `0` for unlimited.',
      ),
      maxUses: type('number.integer').describe(
        'The number of times that the invite can be used. Send `0` for unlimited.',
      ),
    }),
  )
  .output(
    type(
      type({
        '_id?': 'string',
        'days?': 'number.integer',
        'maxUses?': 'number.integer',
        'rid?': 'string',
        'userId?': 'string',
        'createdAt?': 'string',
        'expires?': 'string | null',
        'uses?': 'number.integer',
        '_updatedAt?': 'string',
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RoomsRoles = os
  .route({
    method: 'GET',
    path: '/api/v1/rooms.roles',
    tags: ['Rooms'],
    summary: 'Get Room Roles',
    description:
      "Get the list of roles in a specific room. This endpoint returns users with the `Owner`, `Leader`, and `Moderator` room roles. You can refer to the <a href='https://docs.rocket.chat/docs/roles-in-rocketchat' target='_blank'>Roles user guide</a> for more details on roles in Rocket.Chat.\n\n### Changelog\n| Version | Description                          |\n| ------- | ------------------------------------ |\n| 7.10.0   | Added                               |",
  })
  .input(type({ rid: type('string') }))
  .output(
    type({
      'roles?': type(
        type({
          '_id?': 'string',
          'rid?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          'roles?': 'string[]',
        }),
      ).array(),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RoomsIsMember = os
  .route({
    method: 'GET',
    path: '/api/v1/rooms.isMember',
    tags: ['Rooms'],
    summary: 'Check Room Member',
    description:
      'Use this endpoint to check whether or not a user is a member of a specific room. If the user is not a member of the room, an error response (`error-user-not-found`) is returned. You can only get the results for the rooms that you are a member of. Otherwise, you get a forbidden error response.',
  })
  .input(type({ roomId: type('string'), userId: type('string') }))
  .output(type({ 'isMember?': 'boolean', 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1RoomsAutocompleteChannelAndPrivateWithPagination = os
  .route({
    method: 'GET',
    path: '/api/v1/rooms.autocomplete.channelAndPrivate.withPagination',
    tags: ['Rooms'],
    summary: 'Autocomplete Room Name With Pagination',
    description:
      'List the public and private rooms whose names match a given string, excluding discussions, DMs, and omnichannel rooms. The endpoint is valuable when performing search operations. It returns only rooms that the user belongs to. This endpoint includes pagination query parameters.',
  })
  .input(
    type({
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('unknown'),
      selector: type('string'),
    }),
  )
  .output(
    type({
      'items?': type(
        type({ '_id?': 'string', 'fname?': 'string', 'name?': 'string', 't?': 'string' }),
      ).array(),
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RoomsMediaRid = os
  .route({
    method: 'POST',
    path: '/api/v1/rooms.media/{rid}',
    tags: ['Rooms'],
    summary: 'Upload Media Files to a Room',
    description:
      "Only users who have access to send messages in a room can upload files there. \n\nYou can't upload any file that exceeds the configured [Maximum File Upload Size](https://docs.rocket.chat/docs/file-upload#general-file-upload-settings1).\n\nTo upload media files to a room, follow these steps:\n 1. Call this endpoint first. This endpoint uploads the file to the database and returns a file object with the file ID and URL data. Save the file ID, you will need this to send the file in the next step.\n 2. To send the file to a room, use the <a href='https://developer.rocket.chat/apidocs/check-uploaded-file' target='_blank'>Send Uploaded File to a Room</a> endpoint.\n\n The upload is temporary and expires 24 hours after this call. If you don't confirm it within that window, it is discarded and never appears in the room. ",
  })
  .input(type({ rid: type('string') }))
  .output(type({ 'file?': type({ '_id?': 'string', 'url?': 'string' }), 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1RoomsMediaConfirmRidFileId = os
  .route({
    method: 'POST',
    path: '/api/v1/rooms.mediaConfirm/{rid}/{fileId}',
    tags: ['Rooms'],
    summary: 'Send Uploaded File to a Room',
    description:
      "Use this endpoint to send an uploaded file to a room. You can use this endpoint only after calling the <a href='https://developer.rocket.chat/apidocs/upload-media-files-to-a-room' target='_blank'>Upload Media Files to a Room</a> endpoint and getting the file ID.\n\nCall it within 24 hours of the upload, using the same user account and room that uploaded the file. Otherwise, the request fails with `invalid-file`.",
  })
  .input(
    type({
      rid: type('string'),
      fileId: type('string'),
      'description?': type('string').describe('Enter a file description.'),
      'fileName?': type('string').describe('Overrides the file name stored during upload.'),
      'fileContent?': type({}).describe('Overrides the file content stored during upload.'),
      'emoji?': type('string').describe(
        'The emoji you enter will be displayed as the avatar when the message is sent.',
      ),
      'groupable?': type('boolean').describe('Whether or not multiple messages can be grouped.'),
      'msg?': type('string').describe('Enter a message to be sent with the file.'),
      'tmid?': type('string').describe(
        'If you want to send the file to a thread, enter the thread ID here.',
      ),
      'avatar?': type('string').describe(
        'Enter the avatar that will be displayed when the message is sent. You need the `message-impersonate` permission.',
      ),
      'alias?': type('string').describe(
        'Enter the alias that will be used instead of your username when sending the message. You need the `message-impersonate` permission.',
      ),
      'customFields?': type('string').describe(
        "Enter custom fields if you have defined them in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
      ),
    }),
  )
  .output(
    type({
      'message?': type({
        '_id?': 'string',
        'rid?': 'string',
        'ts?': 'string',
        'msg?': 'string',
        'file?': type({
          '_id?': 'string',
          'name?': 'string',
          'type?': 'string',
          'size?': 'number.integer',
          'format?': 'string',
        }),
        'files?': type(
          type({
            '_id?': 'string',
            'name?': 'string',
            'type?': 'string',
            'size?': 'number.integer',
            'format?': 'string',
          }),
        ).array(),
        'attachments?': type(
          type({
            'title?': 'string',
            'title_link?': 'string',
            'title_link_download?': 'boolean',
            'image_dimensions?': type({ 'width?': 'number.integer', 'height?': 'number.integer' }),
            'image_preview?': 'string',
            'image_url?': 'string',
            'image_type?': 'string',
            'image_size?': 'number.integer',
            'type?': 'string',
          }),
        ).array(),
        'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
        '_updatedAt?': 'string',
        'urls?': type(type({})).array(),
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UploadsDelete = os
  .route({
    method: 'POST',
    path: '/api/v1/uploads.delete',
    tags: ['Rooms'],
    summary: 'Delete Uploaded File',
    description:
      "Delete a specific file uploaded to a room. The response includes the list of files that were successfully removed. It may include additional files such as image thumbnails. \n\nUsers can delete messages only in the following cases:\n * The **Allow Message Deleting** setting is enabled in the workspace's **<a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a>** settings.\n * If the `Block Message Deleting After (n) Minutes` message setting has a non-zero value, the `bypass-time-limit-edit-and-delete` permission is required to delete messages after the defined time limit.\n * In read-only rooms, the `post-readonly` permission is required to delete messages.\n * The `delete-own-message` permission is required to delete users' own messages.\n * The `delete-message` permission is required for users to delete messages from other users.\n \n ### Changelog\n | Version | Description |\n | ------- | ----------- |\n | 8.2.0   | Added       |",
  })
  .input(
    type({
      fileId: type('string').describe(
        "Enter the file ID of the file that you want to delete. You can get this value from the <a href='https://developer.rocket.chat/apidocs/get-room-images' target='_blank'>Get Room Images</a> endpoint.",
      ),
    }),
  )
  .output(type({ 'deletedFiles?': 'string[]', 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ListInvites = os
  .route({
    method: 'GET',
    path: '/api/v1/listInvites',
    tags: ['Room Invites'],
    summary: 'List Invites',
    description:
      'Lists all of the invites on the workspace. \n\n<a href="https://docs.rocket.chat/docs/permissions" target="_blank">Permission</a> required: `create-invite-links`',
  })
  .output(
    type(
      type({
        '_id?': 'string',
        'days?': 'number.integer',
        'maxUses?': 'number.integer',
        'rid?': 'string',
        'userId?': 'string',
        'createdAt?': 'string',
        'expires?': 'string | null',
        'uses?': 'number.integer',
        '_updatedAt?': 'string',
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1RemoveInviteId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/removeInvite/{_id}',
    tags: ['Room Invites'],
    summary: 'Delete Invite by ID',
    description:
      "Deletes an invite from the workspace.\r\n\r\n<a href='https://docs.rocket.chat/docs/permissions' target='_blank'>Permission</a> required: `create-invite-links`",
  })
  .input(type({ _id: type('string') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UseInviteToken = os
  .route({
    method: 'POST',
    path: '/api/v1/useInviteToken',
    tags: ['Room Invites'],
    summary: 'Use Invite Token',
    description:
      'Uses an invite token to join a channel or room.\n\nThis endpoint also checks whether the user is banned from the target room before\nallowing them to use the invite link. A banned user must be unbanned first\nbefore they can join via an invite token.\n\n### Changelog\n| Version | Description |\n|---------|--------|\n| 8.4.0   | Added ban check — banned users can no longer join via invite token |',
  })
  .input(type({ token: type('string').describe('The invite token to use.') }))
  .output(
    type({
      'room?': type({ '_id?': 'string', 'name?': 'string', 'topic?': 'string' }).describe(
        'The room information.',
      ),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AbacRoomsRidAttributes = os
  .route({
    method: 'POST',
    path: '/api/v1/abac/rooms/:rid/attributes',
    tags: ['ABAC'],
    summary: 'Replace room ABAC attributes',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Replaces the full ABAC attribute set for a room.\n- Sets the complete set of ABAC attributes on the specified room by providing an attributes object that maps attribute keys to arrays of allowed values; any previously assigned attributes not included in the request are removed. Send an empty `attributes` object to remove every attribute from the room.\n- Requires the ABAC license and the global setting `ABAC_Enabled` to be turned on.\n- Permissions required: `abac-management` and `manage-abac-admin-rooms`, or `edit-room-abac-attributes` in the room. Administrators and room owners have `edit-room-abac-attributes` by default.\n- Users who edit through `edit-room-abac-attributes` have extra limits. With the local Policy Decision Point and **Restrict room creators and editors to attributes they hold** on (the default), they can only add values they hold. While **Enforce ABAC across all workspace rooms** is on and attributes are required, they cannot remove a required attribute or every attribute. These errors use the ABAC error contract: the key is in both `error` and `errorType`, and `details` lists the refused values or keys. ABAC administrators are not subject to these limits.\n- With **Restrict room creators and editors to attributes they hold** off, a room owner can add a value they do not hold. The owner then loses access to the room along with every other member who does not hold it.\n- Room members without `edit-room-abac-attributes` and users who are not room members receive a `403` error.\n- The change applies as soon as the request succeeds. Members who do not hold every value listed for each key are removed from the room, including the caller. To see who would lose access before saving, call `POST /api/v1/abac/rooms.evaluateMembership` with the room ID and the proposed attributes.\n- Errors outside the ABAC error contract, such as `error-abac-not-enabled`, `error-invalid-attribute-values` and `error-attribute-definition-not-found`, return only `error`, without `errorType`.\n- Adding attributes to a federated room or a discussion is refused for every user.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Added the `edit-room-abac-attributes` room permission as an alternative to the ABAC administration permissions. An empty `attributes` object now clears the room. Federated rooms and discussions are refused. |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-rooms` granular permission requirement. |',
  })
  .input(
    type({
      'attributes?': type({ '[string]': 'string[]' }).describe(
        'Map of attribute keys to the values the room requires, for example `{ "department": ["navControl"] }`. Replaces every attribute the room has. A member must hold every value listed for a key to keep access. Send an empty object to remove all attributes.',
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1AbacRoomsRidAttributes = os
  .route({
    method: 'DELETE',
    path: '/api/v1/abac/rooms/:rid/attributes',
    tags: ['ABAC'],
    summary: 'Delete all ABAC attributes',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Clears all ABAC attributes from a room.\n- Removes every ABAC attribute key and value currently assigned to the specified room, leaving it with no ABAC attributes configured.\n- Requires the `abac-management` and `manage-abac-admin-rooms` permissions. This call does not require the global setting `ABAC_Enabled` to be on, so attributes can be cleared after disabling ABAC.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-rooms` granular permission requirement. |',
  })
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AbacRoomsRidAttributesKey = os
  .route({
    method: 'POST',
    path: '/api/v1/abac/rooms/:rid/attributes/:key',
    tags: ['ABAC'],
    summary: 'Add ABAC attribute key to room',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Adds a single ABAC attribute key to a room.\n- Creates a new ABAC attribute on the specified room for the given key, assigning it the provided values array; fails if the room already has this key or if the key/values are not allowed by the global attribute definition.\n- Members who do not hold the attribute are removed from the room as soon as the attribute is added, including the room owner and the administrator who made the call.\n- Default rooms and team default rooms can carry attributes. New users and team members are only added automatically to the attributed rooms they qualify for.\n- Requires the ABAC license, the `abac-management` and `manage-abac-admin-rooms` permissions, and the global setting `ABAC_Enabled` to be turned on.\n- The `edit-room-abac-attributes` room permission does not grant access to this endpoint. Room owners who hold only that permission receive a `403` error. They can change a room\'s attributes with `POST /api/v1/abac/rooms/:rid/attributes`.\n- Errors such as `error-duplicate-attribute-key`, `error-room-not-found` and `error-invalid-attribute-values` return only `error`, without `errorType` or `details`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Federated rooms and discussions are refused with `error-abac-federated-room-attributes` and `error-abac-discussion-room-attributes`. |\n| 9.0.0   | Default rooms can carry ABAC attributes. Removed the `error-cannot-convert-default-room-to-abac` error. |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-rooms` granular permission requirement. |',
  })
  .input(type({ 'values?': 'string[]' }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1AbacRoomsRidAttributesKey = os
  .route({
    method: 'PUT',
    path: '/api/v1/abac/rooms/:rid/attributes/:key',
    tags: ['ABAC'],
    summary: 'Set room ABAC attribute values',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Sets the values of a single ABAC attribute on a room.\n- Replaces the existing values for the given attribute key on the specified room with the provided values array (or creates the attribute if it does not yet exist), enforcing the global attribute definition and ABAC validation rules. Other keys on the room are not changed.\n- Members who do not hold every value of the key are removed from the room as soon as the values are saved.\n- Requires the ABAC license, the `abac-management` and `manage-abac-admin-rooms` permissions, and the global setting `ABAC_Enabled` to be turned on.\n- The `edit-room-abac-attributes` room permission does not grant access to this endpoint. Room owners who hold only that permission receive a `403` error. They can change a room\'s attributes with `POST /api/v1/abac/rooms/:rid/attributes`.\n- Errors such as `error-room-not-found` and `error-invalid-attribute-values` return only `error`, without `errorType` or `details`. An empty `values` array returns `error-invalid-params`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Federated rooms and discussions are refused with `error-abac-federated-room-attributes` and `error-abac-discussion-room-attributes`. |\n| 9.0.0   | Default rooms can carry ABAC attributes. Removed the `error-cannot-convert-default-room-to-abac` error. |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-rooms` granular permission requirement. |',
  })
  .input(type({ 'values?': 'string[]' }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1AbacRoomsRidAttributesKey = os
  .route({
    method: 'DELETE',
    path: '/api/v1/abac/rooms/:rid/attributes/:key',
    tags: ['ABAC'],
    summary: 'Delete room ABAC attribute key',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Removes a single ABAC attribute key from a room.\n- Deletes the specified attribute key and all its values from the room\'s ABAC configuration, leaving other attributes unchanged.\n- Requires the `abac-management` and `manage-abac-admin-rooms` permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-rooms` granular permission requirement. |',
  })
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AbacAttributes = os
  .route({
    method: 'GET',
    path: '/api/v1/abac/attributes',
    tags: ['ABAC'],
    summary: 'List ABAC attribute definitions',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Lists all ABAC attribute definitions.\n- Returns a paginated list of attribute definitions (key and allowed values).\n- Supports optional filtering by attribute key or value, and pagination via offset and count query parameters.\n- Requires the `abac-management` and `manage-abac-admin-room-attributes` permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-room-attributes` granular permission requirement. |',
  })
  .input(
    type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'key?': type('string'),
      'values?': type('string'),
    }),
  )
  .output(
    type({
      'success?': 'boolean',
      'attributes?': type(
        type({ '_id?': 'string', 'key?': 'string', 'values?': 'string[]' }),
      ).array(),
      'offset?': 'number.integer',
      'count?': 'number.integer',
      'total?': 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AbacAttributes = os
  .route({
    method: 'POST',
    path: '/api/v1/abac/attributes',
    tags: ['ABAC'],
    summary: 'Create ABAC attribute definition',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Creates a new ABAC attribute definition.\n- Registers a global ABAC attribute by specifying its key and the list of allowed values, making it available for use on rooms and users.\n- Requires the ABAC license, the `abac-management` and `manage-abac-admin-room-attributes` permissions, and the global setting `ABAC_Enabled` to be turned on.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-room-attributes` granular permission requirement. |',
  })
  .input(type({ 'key?': 'string', 'values?': 'string[]' }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AbacUsersSync = os
  .route({
    method: 'POST',
    path: '/api/v1/abac/users/sync',
    tags: ['ABAC'],
    summary: 'Sync users ABAC attributes from LDAP',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Syncs ABAC attributes for specified users from LDAP.\n- Refreshes user ABAC attributes by reading current data from LDAP and applying the configured LDAP → ABAC attribute mapping.\n- Users can be identified by usernames, ids, emails, or ldapIds.\n- Requires the LDAP Enterprise and ABAC licenses, the `abac-management` and `manage-abac-admin-room-attributes` permissions, and the global setting `ABAC_Enabled` to be turned on.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-room-attributes` granular permission requirement. |',
  })
  .input(
    type({
      'usernames?': 'string[]',
      'ids?': 'string[]',
      'emails?': 'string[]',
      'ldapIds?': 'string[]',
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AbacAttributesId = os
  .route({
    method: 'GET',
    path: '/api/v1/abac/attributes/:_id',
    tags: ['ABAC'],
    summary: 'Get ABAC attribute definition by ID',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Retrieves a single ABAC attribute definition by ID.\n- Returns the attribute key and its allowed values for the definition identified by `_id`.\n- Requires the `abac-management` and `manage-abac-admin-room-attributes` permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-room-attributes` granular permission requirement. |',
  })
  .output(type({ 'success?': 'boolean', 'key?': 'string', 'values?': 'string[]' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1AbacAttributesId = os
  .route({
    method: 'PUT',
    path: '/api/v1/abac/attributes/:_id',
    tags: ['ABAC'],
    summary: 'Update ABAC attribute definition',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Updates an existing ABAC attribute definition.\n- Modifies the attribute identified by `_id`, allowing you to rename its key, change its list of allowed values, or both, subject to in-use and validation checks.\n- Requires the ABAC license, the `abac-management` and `manage-abac-admin-room-attributes` permissions, and the global setting `ABAC_Enabled` to be turned on.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-room-attributes` granular permission requirement. |',
  })
  .input(type({ key: 'string', values: 'string[]' }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1AbacAttributesId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/abac/attributes/:_id',
    tags: ['ABAC'],
    summary: 'Delete ABAC attribute definition by ID',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Deletes an ABAC attribute definition by ID.\n- Removes the attribute definition identified by `_id`. The delete fails if the attribute is currently in use, for example assigned to any room.\n- Requires the `abac-management` and `manage-abac-admin-room-attributes` permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-room-attributes` granular permission requirement. |',
  })
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AbacAttributesKeyIsInUse = os
  .route({
    method: 'GET',
    path: '/api/v1/abac/attributes/:key/is-in-use',
    tags: ['ABAC'],
    summary: 'Check if ABAC attribute is in use',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Checks whether an ABAC attribute definition is currently used by any room.\n- Requires the `abac-management` and `manage-abac-admin-room-attributes` permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-room-attributes` granular permission requirement. |',
  })
  .output(type({ 'success?': 'boolean', 'inUse?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AbacAttributesListKeys = os
  .route({
    method: 'GET',
    path: '/api/v1/abac/attributes.listKeys',
    tags: ['ABAC'],
    summary: 'List ABAC Attribute Keys',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\nLists the attribute keys in the active attribute store, sorted alphabetically. Use the returned keys as the values of the **Attributes required in all ABAC rooms** setting (`ABAC_Required_Attributes`), which applies while **Enforce ABAC across all workspace rooms** is on.\n\nEach item has a `key` and a `label`. Both hold the attribute key.\n\nPermission required: `manage-abac-admin-settings`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Added |',
  })
  .output(
    type({
      'data?': type(type({ 'key?': 'string', 'label?': 'string' })).array(),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AbacAttributesListAssignable = os
  .route({
    method: 'GET',
    path: '/api/v1/abac/attributes.listAssignable',
    tags: ['ABAC'],
    summary: 'List Assignable ABAC Attributes',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\nLists the ABAC attributes and values the caller can assign, sorted by key. ABAC must be enabled.\n\n* Without `rid`, the list covers a new ABAC-managed private room or team. Permission required: `create-abac-managed-room`.\n* With `rid`, the list covers the attributes of that existing room. Permissions required: `abac-management` and `manage-abac-admin-rooms`, or `edit-room-abac-attributes` in that room.\n\nWith the local attribute store, the list contains every attribute definition. When **Restrict room creators and editors to attributes they hold** is on, it is limited to the values the caller holds plus, with `rid`, the values the room already has. ABAC administrators editing an existing room and users with `bypass-abac-store-validation` are not limited. With an external attribute store such as Virtru, the list contains the caller\'s entitlements.\n\n`requiredKeys` lists the attribute keys every ABAC room must carry while **Enforce ABAC across all workspace rooms** is on. It is empty otherwise.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Added |',
  })
  .input(type({ 'rid?': type('string') }))
  .output(
    type({
      'attributes?': type(type({ 'key?': 'string', 'values?': 'string[]' })).array(),
      'requiredKeys?': 'string[]',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AbacRooms = os
  .route({
    method: 'GET',
    path: '/api/v1/abac/rooms',
    tags: ['ABAC'],
    summary: 'List rooms with ABAC attributes',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Lists rooms with ABAC attributes.\n- Returns a paginated list of rooms that have ABAC attributes configured, with optional filtering by room name, attribute key, or attribute value using the `filter` and `filterType` query parameters.\n- Requires the `abac-management` and `manage-abac-admin-rooms` permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-rooms` granular permission requirement. |',
  })
  .input(
    type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'filter?': type('string'),
      'filterType?': type('string'),
    }),
  )
  .output(
    type({
      'success?': 'boolean',
      'rooms?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          't?': 'string',
          'abacAttributes?': type(type({ 'key?': 'string', 'values?': 'string[]' })).array(),
        }),
      ).array(),
      'offset?': 'number.integer',
      'count?': 'number.integer',
      'total?': 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AbacRoomsEvaluateMembership = os
  .route({
    method: 'POST',
    path: '/api/v1/abac/rooms.evaluateMembership',
    tags: ['ABAC'],
    summary: 'Evaluate ABAC Room Membership',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\nPreviews which users would be admitted to a private room with the given ABAC attributes, without saving anything. ABAC must be enabled. The request body takes one of two forms:\n\n* **New room**: send `members` and `attributes` (and optionally `excludeSelf`) to preview who would be added when creating an ABAC-managed private room or team. The response sorts the named users into `compliant`, `nonCompliant` and `inconclusive`, and returns the caller\'s own verdict in `creator`. If the caller does not meet the attributes and `excludeSelf` is not `true`, the request fails with `error-abac-creator-not-admitted`. Permission required: `create-abac-managed-room`. The named users, plus the caller unless `excludeSelf` is `true`, cannot exceed the **API_User_Limit** setting.\n* **Existing room**: send `rid` and the proposed `attributes` to preview which current members keep or lose access if the room\'s attributes change. Results are paginated with the `after` cursor and can be narrowed with `filter` and `group`. Each member has a `verdict`. On the first page, `editor` holds the caller\'s own verdict when the caller is a member. Permissions required: `abac-management` and `manage-abac-admin-rooms`, or `edit-room-abac-attributes` in that room. Room members without that permission and users who are not room members receive a `403` error.\n\nA member is `compliant` only if they hold every value listed for each key. The existing room form does not accept `count` or `offset` in the body (`error-invalid-params`), and ignores them as query parameters.\n\nSuccessful new room previews are recorded in the ABAC audit log as an `abac.membership.evaluated` event. Existing room previews and failed requests are not recorded. The endpoint is rate limited to 20 requests every 10 seconds, except for users with the `abac-management` and `manage-abac-admin-rooms` permissions.\n\nABAC errors such as `error-abac-not-enabled` use the ABAC error contract: the key is returned in both `error` and `errorType`, and `details` names the attribute or cause at fault when there is one. `error-room-not-found` and `error-invalid-attribute-values` return only `error`, without `errorType`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Added |',
  })
  .input(
    type({
      'members?': type('string[]').describe(
        'New room form only (required). Usernames of the users to evaluate. Values must be unique.',
      ),
      'excludeSelf?': type('boolean').describe(
        'New room form only. If `true`, the caller is not evaluated as a member. Defaults to `false`.',
      ),
      'rid?': type('string').describe(
        'Existing room form only (required). The ID of the private room whose members you want to evaluate.',
      ),
      attributes: type({ '[string]': 'string[]' }).describe(
        'Required. Map of attribute keys to the values to evaluate. Keys and values can contain letters, digits, `_` and `-`. Each key takes 1 to 10 unique values, and up to 10 keys are allowed.\nIn the new room form, at least one key is required. In the existing room form, an empty object previews clearing all attributes.',
      ),
      'filter?': type('string').describe(
        'Existing room form only. Text to search members by. Matches the username or the name.',
      ),
      'group?': type("'loses' | 'retains'").describe(
        'Existing room form only. Return only the members who would lose access (`loses`) or keep it (`retains`).',
      ),
      'after?': type({ '_id?': 'string', 'username?': 'string' }).describe(
        'Existing room form only. The `next` cursor from the previous response, used to fetch the next page.',
      ),
    }),
  )
  .output(
    type({
      'compliant?': type(type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }))
        .array()
        .describe('New room form. Users who would be added.'),
      'nonCompliant?': type(type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }))
        .array()
        .describe('New room form. Users who would be skipped.'),
      'inconclusive?': type(type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }))
        .array()
        .describe('New room form. Users whose access could not be decided.'),
      'creator?': type("'compliant' | 'nonCompliant' | 'inconclusive'").describe(
        "New room form. The caller's verdict.",
      ),
      'members?': type(
        type({
          '_id?': 'string',
          'username?': 'string',
          'name?': 'string',
          'verdict?': "'compliant' | 'nonCompliant' | 'inconclusive'",
          'roles?': type('string[]').describe(
            "The member's room roles, for example `owner`. Omitted for members without a room role.",
          ),
        }),
      )
        .array()
        .describe('Existing room form. The evaluated members on this page.'),
      'count?': type('number.integer').describe(
        'Existing room form. Number of members returned on this page.',
      ),
      'checked?': type('number.integer').describe(
        'Existing room form. Number of members checked to build this page.',
      ),
      'total?': type('number.integer').describe(
        'Existing room form. Total number of room members, when known.',
      ),
      'next?': type({ '_id?': 'string', 'username?': 'string' }).describe(
        'Existing room form. Cursor to pass as `after` for the next page. Absent on the last page.',
      ),
      'editor?': type("'compliant' | 'nonCompliant' | 'inconclusive'").describe(
        "Existing room form, first page only. The caller's verdict when the caller is a room member.",
      ),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AbacAudit = os
  .route({
    method: 'GET',
    path: '/api/v1/abac/audit',
    tags: ['ABAC'],
    summary: 'List ABAC audit events',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Lists ABAC audit events.\n- Returns a paginated audit log of ABAC-related actions (attribute changes, room attribute changes/removals, ABAC actions, and membership previews), filterable by time range (`start`, `end`) and optional `actor`, with optional sorting.\n- Membership previews are recorded only for successful new room previews from `POST /api/v1/abac/rooms.evaluateMembership`. Existing room previews and failed requests are not recorded.\n- Requires the ABAC and Auditing licenses, the `abac-management` and `view-abac-admin-audit` permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Added the `abac.membership.evaluated` event, recorded by `POST /api/v1/abac/rooms.evaluateMembership`. |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `view-abac-admin-audit` granular permission requirement. |',
  })
  .input(
    type({
      'start?': type('string'),
      'end?': type('string'),
      'actor?': type('string'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'sort?': type('string'),
    }),
  )
  .output(
    type({
      'success?': 'boolean',
      'events?': type(
        type({
          '_id?': 'string',
          'ts?': 'string',
          't?': type('string').describe(
            'The event type, for example `abac.membership.evaluated`, `abac.attribute.changed`, `abac.object.attribute.changed` or `abac.action.performed`.',
          ),
          'actor?': type({
            'type?': 'string',
            '_id?': 'string',
            'username?': 'string',
            'ip?': 'string',
            'useragent?': 'string',
          }),
          'data?': type(type({ 'key?': 'string', 'value?': 'unknown' }))
            .array()
            .describe(
              'Event details as a list of key and value pairs. The keys depend on the event type.',
            ),
        }),
      ).array(),
      'offset?': 'number.integer',
      'count?': 'number.integer',
      'total?': 'number.integer',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AbacPdpHealth = os
  .route({
    method: 'GET',
    path: '/api/v1/abac/pdp/health',
    tags: ['ABAC'],
    summary: 'Get PDP Health Status',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\nChecks the health and availability of the configured Policy Decision Point (PDP)\nfor Attribute-Based Access Control (ABAC).\n\nThis endpoint is used by administrators to verify that the external PDP service\nis operational and properly configured. It includes rate limiting to prevent abuse.\n\nPermissions required: `abac-management` and `manage-abac-admin-settings`.\n\n### Changelog\n| Version | Description |\n|---------|--------|\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-settings` granular permission requirement. |\n| 8.4.0   | Added endpoint to check external PDP health status |',
    successDescription: 'OK - PDP is available and healthy',
  })
  .output(
    type({
      'available?': type('true').describe('Indicates whether the PDP is available.'),
      'message?': type('string').describe('Health check message.'),
      'success?': type('boolean').describe('Indicates if the request was successful.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SubscriptionsGet = os
  .route({
    method: 'GET',
    path: '/api/v1/subscriptions.get',
    tags: ['Subscriptions'],
    summary: 'Get All Subscriptions',
    description:
      "Get the room notification subscription details and the latest updates. Note that the unread counter value depends on your settings in the **Manage** > **Workspace** > <a href='https://docs.rocket.chat/docs/general' target='_blank'>**General**</a> section.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|8.8.0             | Added the `threadDrafts` field |\n|0.60.0            | Added       |",
  })
  .input(type({ 'updatedSince?': type('string') }))
  .output(
    type({
      'update?': type(SubscriptionSchema).array(),
      'remove?': type(type({})).array(),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1SubscriptionsGetOne = os
  .route({
    method: 'GET',
    path: '/api/v1/subscriptions.getOne',
    tags: ['Subscriptions'],
    summary: 'Get Subscription Room',
    description:
      "Get the notification subscription details for a specific room. Note that the unread counter value depends on your settings at the **Manage** > **Workspace** > <a href='https://docs.rocket.chat/docs/general' target='_blank'>**General**</a> section.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|8.8.0             | Added the `threadDrafts` field |\n|0.63.0            | Added       |",
  })
  .input(type({ roomId: type('string') }))
  .output(type({ 'subscription?': SubscriptionSchema, 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsRead = os
  .route({
    method: 'POST',
    path: '/api/v1/subscriptions.read',
    tags: ['Subscriptions'],
    summary: 'Mark Channel as Read',
    description:
      '### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.11.0            | `roomId` can be used as argument instead of `rid`.       |\n|0.61.0            | Added       |',
  })
  .input(
    type(type({ roomId: type('string').describe('The room ID.'), 'readThreads?': 'boolean' })).or(
      type({ rid: type('string').describe('The room ID.'), 'readThreads?': 'boolean' }),
    ),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1SubscriptionsUnread = os
  .route({
    method: 'POST',
    path: '/api/v1/subscriptions.unread',
    tags: ['Subscriptions'],
    summary: 'Mark Channel as Unread',
    description:
      'Mark messages as unread by room ID or from a message. \n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.65.0            | Added       |',
  })
  .input(
    type(type({ roomId: type('string').describe('The room ID.') })).or(
      type({
        firstUnreadMessage: type({
          '_id?': type('string').describe('The message ID.'),
          ' _id': 'unknown',
        }),
      }),
    ),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
