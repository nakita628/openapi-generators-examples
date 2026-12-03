import { oc } from '@orpc/contract'
import * as z from 'zod'
import { AttachmentSchema, SubscriptionSchema, XmppFederationSchema } from './components'

export const contract = {
  postApiV1ChannelsCreate: oc
    .route({
      method: 'POST',
      path: '/api/v1/channels.create',
      tags: ['Channels'],
      summary: 'Create Channel',
      description:
        'Create a public channel. Optionally, include specified users. The channel creator is included as a member by default. Permission required: `create-c`.\nChannel naming has restraints following the regex filter `[0-9a-zA-Z-_.]+` by default. See <a href="https://docs.rocket.chat/docs/general#utf8" target="_blank">UTF8 Settings</a> to modify regex filter for channel names. Channel names must not allow for any whitespaces.\n\n### Changelog\n\n| Version | Description               |\n| ------- | ------------------------- |\n| 6.4.1   | Added `excludeSelf` param |\n| 0.13.0  | Added                     |',
    })
    .input(
      z.object({
        name: z.string().meta({ description: 'The name of the channel.' }),
        members: z
          .array(z.string())
          .meta({
            description: 'An array of the users to be added to the channel when it is created.',
          })
          .exactOptional(),
        readOnly: z
          .boolean()
          .meta({
            description: 'Set if the channel is read only or not. It is `false` by default.',
          })
          .exactOptional(),
        excludeSelf: z
          .boolean()
          .meta({
            description:
              'If set to true, the user calling the endpoint is not automatically added as a member of the channel. The default `value` is false.',
          })
          .exactOptional(),
        customFields: z
          .object({})
          .meta({
            description:
              "If you have defined custom fields for your workspace, you can provide them in this object parameter. For details, see the <a href='https://docs.rocket.chat/docs/custom-fields' target='_blank'>Custom Fields</a> document.",
          })
          .exactOptional(),
        extraData: z
          .strictObject({
            broadcast: z
              .boolean()
              .meta({ description: 'Whether the channel should be a broadcast room.' })
              .exactOptional(),
            encrypted: z
              .boolean()
              .meta({ description: 'Whether the channel should be encrypted.' })
              .exactOptional(),
            teamId: z
              .string()
              .meta({
                description:
                  'An existing team ID to associate with this channel. Requires the `create-team-channel` permission.',
              })
              .exactOptional(),
            topic: z.string().meta({ description: 'The topic of the channel.' }).exactOptional(),
            federated: z
              .boolean()
              .meta({ description: 'Whether the channel should be federated (Matrix federation).' })
              .exactOptional(),
          })
          .meta({
            description:
              "Additional channel settings applied at creation.\nFor more information, see <a href='https://docs.rocket.chat/use-rocket.chat/user-guides/rooms/channels#channel-privacy-and-encryption' target='_blank'>Channels</a>.",
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        channel: z
          .object({
            _id: z.string().exactOptional(),
            fname: z.string().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            customFields: z.object({}).exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            usersCount: z.int().exactOptional(),
            u: z
              .object({
                _id: z.string().exactOptional(),
                username: z.string().exactOptional(),
                name: z.string().exactOptional(),
              })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            default: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1ChannelsAddAll: oc
    .route({
      method: 'POST',
      path: '/api/v1/channels.addAll',
      tags: ['Channels'],
      summary: 'Add all Users to a Channel',
      description:
        "Adds all users in the workspace to a public room. Permission required: `add-all-to-room`.\nThe maximum number of users you can add at once depends on your workspace's REST API settings. To access this setting, go to **Manage** > **Workspace** > **Settings** > **General** > **REST API** > **User Limit for Adding All Users to Channel**.\n\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n|0.55.0   | Added `activeUsersOnly` param |\n|0.48.0   | Renamed to `channels.addAll` from `channel.addAll`|",
    })
    .input(
      z.object({
        roomId: z.string().meta({ description: "The channel's ID." }),
        activeUsersOnly: z
          .boolean()
          .meta({ description: 'Add only active users. It is `false` by default.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        channel: z
          .object({
            _id: z.string().exactOptional(),
            fname: z.string().exactOptional(),
            customFields: z.object({}).exactOptional(),
            topic: z.string().exactOptional(),
            broadcast: z.boolean().exactOptional(),
            encrypted: z.boolean().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            usersCount: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            default: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            lastMessage: z
              .object({
                _id: z.string().exactOptional(),
                rid: z.string().exactOptional(),
                msg: z.string().exactOptional(),
                ts: z.string().exactOptional(),
                u: z
                  .object({
                    _id: z.string().exactOptional(),
                    username: z.string().exactOptional(),
                    name: z.string().exactOptional(),
                  })
                  .exactOptional(),
                _updatedAt: z.string().exactOptional(),
                urls: z.array(z.object({})).exactOptional(),
                mentions: z.array(z.object({})).exactOptional(),
                channels: z.array(z.object({})).exactOptional(),
                md: z
                  .array(
                    z.object({
                      type: z.string().exactOptional(),
                      value: z
                        .array(
                          z.object({
                            type: z.string().exactOptional(),
                            value: z.string().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            lm: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1ChannelsAddLeader: oc
    .route({
      method: 'POST',
      path: '/api/v1/channels.addLeader',
      tags: ['Channels'],
      summary: 'Add Channel Leader',
      description:
        "Assign the role of `leader` to a channel member. See <a href='https://docs.rocket.chat/docs/room-roles' target='_blank'>Room Roles</a> for details about the roles.\n\nPermission required: `set-leader`\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.75.0   | Added                    |",
    })
    .input(
      z.object({
        roomId: z.string().meta({ description: 'The channel ID.' }),
        userId: z.string().meta({ description: 'The ID of the user to be made leader.' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1ChannelsAddModerator: oc
    .route({
      method: 'POST',
      path: '/api/v1/channels.addModerator',
      tags: ['Channels'],
      summary: 'Add Channel Moderator',
      description:
        "Assign the `moderator` role to a channel member. See <a href='https://docs.rocket.chat/docs/room-roles' target='_blank'>Room Roles</a> for details about the roles.\n\nPermission required: `set-moderator`\n\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.49.4  | Added                     |",
    })
    .input(
      z.object({
        roomId: z.string().meta({ description: 'The channel ID.' }),
        userId: z
          .string()
          .meta({ description: 'The user ID that you want to set as the moderator.' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1ChannelsAddOwner: oc
    .route({
      method: 'POST',
      path: '/api/v1/channels.addOwner',
      tags: ['Channels'],
      summary: 'Add Channel Owner',
      description:
        "Assign the `owner` role to a channel member. See <a href='https://docs.rocket.chat/docs/room-roles' target='_blank'>Room Roles</a> for details about the roles.\n\nPermission required:  `set-owner`\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.49.4   | Added                    |",
    })
    .input(
      z.object({
        roomId: z.string().meta({ description: 'The channel ID.' }),
        userId: z
          .string()
          .meta({ description: 'The user ID that you want to set as the channel owner.' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1ChannelsAnonymousread: oc
    .route({
      method: 'GET',
      path: '/api/v1/channels.anonymousread',
      tags: ['Channels'],
      summary: 'Read Channel Messages Anonymously',
      description:
        'Fetch the messages in a public channel to an anonymous user. You must enable `Accounts_AllowAnonymousRead` <a href="https://docs.rocket.chat/docs/accounts" target="_blank">setting</a> in the workspace.\n\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 1.2.0   | Added                     |',
    })
    .input(
      z.object({
        roomId: z.string().exactOptional(),
        roomName: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        messages: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              t: z.string().exactOptional(),
              msg: z.string().exactOptional(),
              groupable: z.boolean().exactOptional(),
              blocks: z
                .array(
                  z.object({
                    type: z.string().exactOptional(),
                    blockId: z.string().exactOptional(),
                    callId: z.string().exactOptional(),
                    appId: z.string().exactOptional(),
                  }),
                )
                .exactOptional(),
              ts: z.string().exactOptional(),
              u: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
              rid: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              urls: z.array(z.object({})).exactOptional(),
              mentions: z.array(z.object({})).exactOptional(),
              channels: z.array(z.object({})).exactOptional(),
              md: z
                .array(
                  z.object({
                    type: z.string().exactOptional(),
                    value: z
                      .array(
                        z.object({
                          type: z.string().exactOptional(),
                          value: z.string().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              attachments: z.array(AttachmentSchema).exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1ChannelsArchive: oc
    .route({
      method: 'POST',
      path: '/api/v1/channels.archive',
      tags: ['Channels'],
      summary: 'Archive Channel',
      description:
        'Archive a channel. Permission required: `archive-room`\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.48.0  | Added                    |',
    })
    .input(
      z.object({
        roomId: z.string().meta({ description: 'The channel ID that you want to archive.' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1ChannelsClose: oc
    .route({
      method: 'POST',
      path: '/api/v1/channels.close',
      tags: ['Channels'],
      summary: 'Close Channel',
      description:
        "Remove a channel from the user's list of channels in the workspace sidebar. You can access it again from the **Directory**.\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.48.0  | Added                     |",
    })
    .input(
      z.object({
        roomId: z
          .string()
          .meta({ description: 'The channel ID that you want to close from your list.' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1ChannelsCounters: oc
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
      z.object({
        roomId: z.string().exactOptional(),
        roomName: z.string().exactOptional(),
        userId: z
          .string()
          .meta({ examples: ['RtycPC29hqLJfT9xj'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        joined: z.boolean().exactOptional(),
        members: z.int().exactOptional(),
        unreads: z.int().exactOptional(),
        unreadsFrom: z.string().exactOptional(),
        msgs: z.int().exactOptional(),
        latest: z.string().exactOptional(),
        userMentions: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1ChannelsDelete: oc
    .route({
      method: 'POST',
      path: '/api/v1/channels.delete',
      tags: ['Channels'],
      summary: 'Delete Channel',
      description:
        'Delete a channel. Any of the permssions are required:\n* `delete-c`: Delete a public channel.\n* `delete-team-channel`: Delete a channel part of a team. You also need the `delete-c` permission.\n\n### Changelog\n\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.71.0  | Removed `channel` property|\n| 0.49.0  | Added                     |',
    })
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              'Enter the room ID. This parameter is required if no `roomName` is provided.',
            examples: ['ByehQjC44FwMeiLbX'],
          })
          .exactOptional(),
        roomName: z
          .string()
          .meta({
            description:
              'Enter the room name. This parameter is required if no `roomId` is provided.',
            examples: ['general'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1ChannelsFiles: oc
    .route({
      method: 'GET',
      path: '/api/v1/channels.files',
      tags: ['Channels'],
      summary: 'Get Channel Files',
      description:
        'Retrieves all the media files from a channel.\n\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 0.64.0 | Change userId to user object in response                    |\n| 0.59.0  | Added                  |',
    })
    .input(
      z.object({
        roomId: z.string().exactOptional(),
        roomName: z.string().exactOptional(),
        sort: z.any().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        typeGroup: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        files: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              size: z.int().exactOptional(),
              type: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              userId: z.string().exactOptional(),
              store: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              identify: z
                .object({
                  format: z.string().exactOptional(),
                  size: z
                    .object({ width: z.int().exactOptional(), height: z.int().exactOptional() })
                    .exactOptional(),
                })
                .exactOptional(),
              complete: z.boolean().exactOptional(),
              etag: z.string().exactOptional(),
              path: z.string().exactOptional(),
              progress: z.int().exactOptional(),
              token: z.string().exactOptional(),
              uploadedAt: z.string().exactOptional(),
              uploading: z.boolean().exactOptional(),
              url: z.string().exactOptional(),
              typeGroup: z.string().exactOptional(),
              user: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1ChannelsHistory: oc
    .route({
      method: 'GET',
      path: '/api/v1/channels.history',
      tags: ['Channels'],
      summary: 'Get Channel History',
      description:
        'Retrieves the history of a channel. You must be a member of the channel or have the `preview-c-room` permission.\n\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.75.0 | Added offset property      |\n| 0.47.0  | Added                     |',
    })
    .input(
      z.object({
        roomId: z.string().exactOptional(),
        roomName: z.string().exactOptional(),
        sort: z.any().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        latest: z.string().exactOptional(),
        oldest: z.string().exactOptional(),
        inclusive: z.stringbool().exactOptional(),
        showThreadMessages: z.stringbool().exactOptional(),
        unreads: z.stringbool().exactOptional(),
      }),
    )
    .output(
      z.object({
        files: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              size: z.int().exactOptional(),
              type: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              userId: z.string().exactOptional(),
              store: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              identify: z
                .object({
                  format: z.string().exactOptional(),
                  size: z
                    .object({ width: z.int().exactOptional(), height: z.int().exactOptional() })
                    .exactOptional(),
                })
                .exactOptional(),
              complete: z.boolean().exactOptional(),
              etag: z.string().exactOptional(),
              path: z.string().exactOptional(),
              progress: z.int().exactOptional(),
              token: z.string().exactOptional(),
              uploadedAt: z.string().exactOptional(),
              uploading: z.boolean().exactOptional(),
              url: z.string().exactOptional(),
              typeGroup: z.string().exactOptional(),
              user: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1ChannelsInfo: oc
    .route({
      method: 'GET',
      path: '/api/v1/channels.info',
      tags: ['Channels'],
      summary: 'Get Channel Information',
      description:
        'Retrieves the information about the channel. This does not include archived channels. You must be a member of the channel.\n\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.48.0  | Added                  |',
    })
    .input(z.object({ roomId: z.string().exactOptional(), roomName: z.string().exactOptional() }))
    .output(
      z.object({
        channel: z
          .object({
            _id: z.string().exactOptional(),
            fname: z.string().exactOptional(),
            customFields: z.object({}).exactOptional(),
            topic: z.string().exactOptional(),
            broadcast: z.boolean().exactOptional(),
            encrypted: z.boolean().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            usersCount: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            default: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            lastMessage: z
              .object({
                _id: z.string().exactOptional(),
                rid: z.string().exactOptional(),
                msg: z.string().exactOptional(),
                ts: z.string().exactOptional(),
                u: z
                  .object({
                    _id: z.string().exactOptional(),
                    username: z.string().exactOptional(),
                    name: z.string().exactOptional(),
                  })
                  .exactOptional(),
                _updatedAt: z.string().exactOptional(),
                urls: z.array(z.object({})).exactOptional(),
                mentions: z.array(z.object({})).exactOptional(),
                channels: z.array(z.object({})).exactOptional(),
                md: z
                  .array(
                    z.object({
                      type: z.string().exactOptional(),
                      value: z
                        .array(
                          z.object({
                            type: z.string().exactOptional(),
                            value: z.string().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            lm: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1ChannelsInvite: oc
    .route({
      method: 'POST',
      path: '/api/v1/channels.invite',
      tags: ['Channels'],
      summary: 'Add Users to Channel',
      description:
        'Add a user or bulk users to a channel.\n\nFor a user to invite other users, they must match at least one of the following premises:\n- The user is a member of the channel and has the `add-user-to-joined-room` (Add user to any joined channel) permission.\n- The user has the `add-user-to-any-c-room` (Add user to any public channel) permission.\n\nYou can identify the channel by `roomId` or `roomName`, and the users either by ID (`userId`, `userIds`) or by username (`username`, `user`, `usernames`). You cannot mix IDs and usernames in the same request.\n\nUsers that do not exist are skipped and the valid users are invited. If none of the users you provide exist, the request fails with `invalid-user-invite-list`. Users who are already members of the channel are ignored, and the request still succeeds.\n\n### Changelog\n\n| Version | Description               |\n| ------- | ------------------------- |\n| 9.0.0   | Added the `userIds` and `usernames` parameters to invite multiple users in one request. |\n| 0.48.0  | Added                  |',
    })
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The channel's ID. This parameter is required if no `roomName` is provided.",
            examples: ['nSYqWzZ4GsKTX4dyK'],
          })
          .exactOptional(),
        roomName: z
          .string()
          .meta({
            description:
              "The channel's name. This parameter is required if no `roomId` is provided.",
            examples: ['general'],
          })
          .exactOptional(),
        userId: z
          .string()
          .meta({
            description:
              'The ID of the user to invite. Cannot be combined with `username`, `user`, or `usernames`.',
            examples: ['ByehQjC44FwMeiLbX'],
          })
          .exactOptional(),
        userIds: z
          .array(z.string())
          .meta({
            description:
              'An array of IDs of the users to invite. Cannot be combined with `username`, `user`, or `usernames`.',
            examples: [['ByehQjC44FwMeiLbX', 'Wq3kLm8TzR2vNpX5d']],
          })
          .exactOptional(),
        username: z
          .string()
          .meta({
            description:
              'The username of the user to invite. Cannot be combined with `userId` or `userIds`.',
            examples: ['john.doe'],
          })
          .exactOptional(),
        user: z
          .string()
          .meta({
            description:
              'The username of the user to invite. Alternative to `username`. Cannot be combined with `userId` or `userIds`.',
            examples: ['john.doe'],
          })
          .exactOptional(),
        usernames: z
          .array(z.string())
          .meta({
            description:
              'An array of usernames of the users to invite. Cannot be combined with `userId` or `userIds`.',
            examples: [['john.doe', 'jane.doe']],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        channel: z
          .object({
            _id: z.string().exactOptional(),
            fname: z.string().exactOptional(),
            customFields: z.object({}).exactOptional(),
            description: z.string().exactOptional(),
            broadcast: z.boolean().exactOptional(),
            encrypted: z.boolean().exactOptional(),
            federated: z.boolean().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            usersCount: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            default: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            lm: z.string().exactOptional(),
            lastMessage: z
              .object({
                _id: z.string().exactOptional(),
                t: z.string().exactOptional(),
                msg: z.string().exactOptional(),
                groupable: z.boolean().exactOptional(),
                blocks: z
                  .array(
                    z.object({
                      type: z.string().exactOptional(),
                      blockId: z.string().exactOptional(),
                      callId: z.string().exactOptional(),
                      appId: z.string().exactOptional(),
                    }),
                  )
                  .exactOptional(),
                ts: z.string().exactOptional(),
                u: z
                  .object({
                    _id: z.string().exactOptional(),
                    username: z.string().exactOptional(),
                    name: z.string().exactOptional(),
                  })
                  .exactOptional(),
                rid: z.string().exactOptional(),
                _updatedAt: z.string().exactOptional(),
                urls: z.array(z.object({})).exactOptional(),
                mentions: z.array(z.object({})).exactOptional(),
                channels: z.array(z.object({})).exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1ChannelsJoin: oc
    .route({
      method: 'POST',
      path: '/api/v1/channels.join',
      tags: ['Channels'],
      summary: 'Join a Channel',
      description:
        'Join a public channel.\n\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.49.0  | Added                  |',
    })
    .input(
      z.object({
        roomId: z.string().meta({ description: 'The channel ID.' }),
        joinCode: z
          .string()
          .meta({
            description:
              "The join code of the room. Channels can be password-protected. In that case, users must enter the password for access. See <a href='https://docs.rocket.chat/docs/channels#channel-information' target='_blank'>Channel information</a> for details.\nThe join code isn't needed if the user has the `join-without-join-code` permission.",
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        channel: z
          .object({
            _id: z.string().exactOptional(),
            fname: z.string().exactOptional(),
            customFields: z.object({}).exactOptional(),
            topic: z.string().exactOptional(),
            broadcast: z.boolean().exactOptional(),
            encrypted: z.boolean().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            usersCount: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            default: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            lastMessage: z
              .object({
                _id: z.string().exactOptional(),
                rid: z.string().exactOptional(),
                msg: z.string().exactOptional(),
                ts: z.string().exactOptional(),
                u: z
                  .object({
                    _id: z.string().exactOptional(),
                    username: z.string().exactOptional(),
                    name: z.string().exactOptional(),
                  })
                  .exactOptional(),
                _updatedAt: z.string().exactOptional(),
                urls: z.array(z.object({})).exactOptional(),
                mentions: z.array(z.object({})).exactOptional(),
                channels: z.array(z.object({})).exactOptional(),
                md: z
                  .array(
                    z.object({
                      type: z.string().exactOptional(),
                      value: z
                        .array(
                          z.object({
                            type: z.string().exactOptional(),
                            value: z.string().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            lm: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1ChannelsKick: oc
    .route({
      method: 'POST',
      path: '/api/v1/channels.kick',
      tags: ['Channels'],
      summary: 'Remove User from Channel',
      description:
        'Remove a user from the channel.\n\nPermissions required:\n* `remove-user`: To remove a user from any room.\n* `kick-user-from-any-c-room`: To remove a user from a public channel. You also need the `remove-user` permission.\n\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.48.0  | Added                     |',
    })
    .input(
      z.object({
        roomId: z.string().meta({ description: "The channel's id" }),
        userId: z.string().meta({ description: 'The id of the user to be removed.' }),
      }),
    )
    .output(
      z.object({
        channel: z
          .object({
            _id: z.string().exactOptional(),
            fname: z.string().exactOptional(),
            customFields: z.object({}).exactOptional(),
            topic: z.string().exactOptional(),
            broadcast: z.boolean().exactOptional(),
            encrypted: z.boolean().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            usersCount: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            default: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            lastMessage: z
              .object({
                _id: z.string().exactOptional(),
                rid: z.string().exactOptional(),
                msg: z.string().exactOptional(),
                ts: z.string().exactOptional(),
                u: z
                  .object({
                    _id: z.string().exactOptional(),
                    username: z.string().exactOptional(),
                    name: z.string().exactOptional(),
                  })
                  .exactOptional(),
                _updatedAt: z.string().exactOptional(),
                urls: z.array(z.object({})).exactOptional(),
                mentions: z.array(z.object({})).exactOptional(),
                channels: z.array(z.object({})).exactOptional(),
                md: z
                  .array(
                    z.object({
                      type: z.string().exactOptional(),
                      value: z
                        .array(
                          z.object({
                            type: z.string().exactOptional(),
                            value: z.string().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            lm: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1ChannelsLeave: oc
    .route({
      method: 'POST',
      path: '/api/v1/channels.leave',
      tags: ['Channels'],
      summary: 'Leave  Channel',
      description:
        'Leave a public channel. Permission required: `leave-c`\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.48.0  | Added                  |',
    })
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description: 'The channel ID that you want to leave.',
            examples: ['ByehQjC44FwMeiLbX'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        channel: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            usernames: z.array(z.string()).exactOptional(),
            msgs: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1ChannelsListJoined: oc
    .route({
      method: 'GET',
      path: '/api/v1/channels.list.joined',
      tags: ['Channels'],
      summary: 'Get List of Joined Channels',
      description:
        'Lists all the channels the authenticated user has joined. \n### Changelog\n| Version | Description                                  |\n| ------- | -------------------------------------------- |\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 0.62.0  | Add `query` parameter support.               |\n| 0.49.0  | Count and offset query parameters supported. |\n| 0.48.0  | Added                                        |',
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        channels: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              fname: z.string().exactOptional(),
              customFields: z.object({}).exactOptional(),
              description: z.string().exactOptional(),
              broadcast: z.boolean().exactOptional(),
              encrypted: z.boolean().exactOptional(),
              federated: z.boolean().exactOptional(),
              name: z.string().exactOptional(),
              t: z.string().exactOptional(),
              msgs: z.int().exactOptional(),
              usersCount: z.int().exactOptional(),
              u: z
                .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
                .exactOptional(),
              ts: z.string().exactOptional(),
              ro: z.boolean().exactOptional(),
              default: z.boolean().exactOptional(),
              sysMes: z.boolean().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              lm: z.string().exactOptional(),
              lastMessage: z
                .object({
                  _id: z.string().exactOptional(),
                  t: z.string().exactOptional(),
                  msg: z.string().exactOptional(),
                  groupable: z.boolean().exactOptional(),
                  blocks: z
                    .array(
                      z.object({
                        type: z.string().exactOptional(),
                        blockId: z.string().exactOptional(),
                        callId: z.string().exactOptional(),
                        appId: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  ts: z.string().exactOptional(),
                  u: z
                    .object({
                      _id: z.string().exactOptional(),
                      username: z.string().exactOptional(),
                      name: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  rid: z.string().exactOptional(),
                  _updatedAt: z.string().exactOptional(),
                  urls: z.array(z.object({})).exactOptional(),
                  mentions: z.array(z.object({})).exactOptional(),
                  channels: z.array(z.object({})).exactOptional(),
                  md: z
                    .array(
                      z.object({
                        type: z.string().exactOptional(),
                        value: z
                          .array(
                            z.object({
                              type: z.string().exactOptional(),
                              value: z.string().exactOptional(),
                            }),
                          )
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                })
                .exactOptional(),
              topic: z.string().exactOptional(),
              muted: z.array(z.object({})).exactOptional(),
              unmuted: z.array(z.string()).exactOptional(),
            }),
          )
          .exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1ChannelsList: oc
    .route({
      method: 'GET',
      path: '/api/v1/channels.list',
      tags: ['Channels'],
      summary: 'Get Channel List',
      description:
        'Lists all the channels in the workspace. Any of the following permissions are required:\n* `view-c-room`\n* `view-joined-room`\n\n### Changelog\n| Version | Description                                  |\n| ------- | -------------------------------------------- |\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 0.49.0  | Count and offset query parameters supported. |\n| 0.48.0  | Added                                        |',
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        channels: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              fname: z.string().exactOptional(),
              customFields: z.object({}).exactOptional(),
              topic: z.string().exactOptional(),
              broadcast: z.boolean().exactOptional(),
              encrypted: z.boolean().exactOptional(),
              name: z.string().exactOptional(),
              t: z.string().exactOptional(),
              msgs: z.int().exactOptional(),
              usersCount: z.int().exactOptional(),
              u: z
                .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
                .exactOptional(),
              ts: z.string().exactOptional(),
              ro: z.boolean().exactOptional(),
              default: z.boolean().exactOptional(),
              sysMes: z.boolean().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              lastMessage: z
                .object({
                  _id: z.string().exactOptional(),
                  rid: z.string().exactOptional(),
                  msg: z.string().exactOptional(),
                  ts: z.string().exactOptional(),
                  u: z
                    .object({
                      _id: z.string().exactOptional(),
                      username: z.string().exactOptional(),
                      name: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  _updatedAt: z.string().exactOptional(),
                  urls: z.array(z.object({})).exactOptional(),
                  mentions: z.array(z.object({})).exactOptional(),
                  channels: z.array(z.object({})).exactOptional(),
                  md: z
                    .array(
                      z.object({
                        type: z.string().exactOptional(),
                        value: z
                          .array(
                            z.object({
                              type: z.string().exactOptional(),
                              value: z.string().exactOptional(),
                            }),
                          )
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  groupable: z.boolean().exactOptional(),
                  blocks: z
                    .array(
                      z.object({
                        type: z.string().exactOptional(),
                        text: z
                          .object({
                            type: z.string().exactOptional(),
                            text: z.string().exactOptional(),
                          })
                          .exactOptional(),
                        blockId: z.string().exactOptional(),
                        appId: z.string().exactOptional(),
                        elements: z
                          .array(
                            z.object({
                              type: z.string().exactOptional(),
                              text: z.string().exactOptional(),
                              emoji: z.boolean().exactOptional(),
                            }),
                          )
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  editedAt: z.string().exactOptional(),
                  editedBy: z
                    .object({
                      _id: z.string().exactOptional(),
                      username: z.string().exactOptional(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
              lm: z.string().exactOptional(),
              description: z.string().exactOptional(),
              federated: z.boolean().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1ChannelsMembers: oc
    .route({
      method: 'GET',
      path: '/api/v1/channels.members',
      tags: ['Channels'],
      summary: 'Get Members of a Channel',
      description:
        'Lists all channel users. The list of elements a user can use to sort the list is limited. The current sortable element is: `username`.\n\nIf the channel is a broadcast channel, you need the `view-broadcast-member-list` permission.\n\n### Changelog\n| Version | Description                                  |\n| ------- | -------------------------------------------- |\n| 0.59.0  | Added                                        |',
    })
    .input(
      z.object({
        roomId: z.string().exactOptional(),
        roomName: z.string().exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: ["['online', 'away']"] })
          .exactOptional(),
        filter: z
          .string()
          .meta({ examples: ['my-nickname'] })
          .exactOptional(),
        sort: z.any().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        members: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              status: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              name: z.string().exactOptional(),
              nickname: z.string().exactOptional(),
              avatarETag: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1ChannelsMessages: oc
    .route({
      method: 'GET',
      path: '/api/v1/channels.messages',
      tags: ['Channels'],
      summary: 'Get Channel Messages',
      description:
        "Lists all the channel's messages. Permissions required: `view-c-room`, `view-joined-room`\n\n### Changelog\n\n| Version | Description                                  |\n| ------- | -------------------------------------------- |\n|9.0.0   | Removed the `query` parameter.       |\n| 7.0.0  | Added `mentionIds`, `starredIds`, `pinned` query parameters.|        \n| 0.59.0  | Added                                        |",
    })
    .input(
      z.object({
        roomId: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        mentionIds: z.string().exactOptional(),
        starredIds: z.string().exactOptional(),
        pinned: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        messages: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              msg: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              u: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
              _updatedAt: z.string().exactOptional(),
              urls: z.array(z.object({})).exactOptional(),
              mentions: z.array(z.object({})).exactOptional(),
              channels: z.array(z.object({})).exactOptional(),
              md: z
                .array(
                  z.object({
                    type: z.string().exactOptional(),
                    value: z
                      .array(
                        z.object({
                          type: z.string().exactOptional(),
                          value: z.string().exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              replies: z.array(z.string()).exactOptional(),
              tcount: z.int().exactOptional(),
              tlm: z.string().exactOptional(),
              attachments: z.array(AttachmentSchema).exactOptional(),
              editedAt: z.string().exactOptional(),
              editedBy: z
                .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
                .exactOptional(),
              reactions: z.object({}).exactOptional(),
              t: z.string().exactOptional(),
              _hidden: z.boolean().exactOptional(),
              parent: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1ChannelsModerators: oc
    .route({
      method: 'GET',
      path: '/api/v1/channels.moderators',
      tags: ['Channels'],
      summary: 'Get Channel Moderators',
      description:
        '\nList all the moderators in a channel.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.70.0 | Added        |',
    })
    .input(z.object({ roomId: z.string().exactOptional(), roomName: z.string().exactOptional() }))
    .output(
      z.object({
        moderators: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1ChannelsOnline: oc
    .route({
      method: 'GET',
      path: '/api/v1/channels.online',
      tags: ['Channels'],
      summary: 'List Online Users in a Channel',
      description:
        'List all online users in a particular channel. \n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Made the `_id` parameter required.       |\n|0.52.0   | Added       |\n|7.0.0   | Replaced `query` parameter with `_id` parameter       |',
    })
    .input(z.object({ _id: z.string().meta({ examples: ['5HmCfpoB7jp2uibTC'] }) }))
    .output(
      z.object({
        online: z
          .array(
            z.object({ _id: z.string().exactOptional(), username: z.string().exactOptional() }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1ChannelsOpen: oc
    .route({
      method: 'POST',
      path: '/api/v1/channels.open',
      tags: ['Channels'],
      summary: 'Add Channel to User List',
      description:
        "Add a channel back to the user's list of channels in the workspace's sidebar.\n### Changelog\n\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Removed the `query` parameter.       |\n|0.48.0   | Added       |",
    })
    .input(z.object({ roomId: z.string().meta({ description: "The channel's ID." }) }))
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1ChannelsRemoveLeader: oc
    .route({
      method: 'POST',
      path: '/api/v1/channels.removeLeader',
      tags: ['Channels'],
      summary: 'Remove Channel  Leader',
      description:
        'Remove the `leader` role from a user in a channel. \n\nPermission required: `set-leader` .\n\n### Changelog\n\n| Version | Description |\n| ------- | ----------- |\n|0.75.0  | Added       |\n',
    })
    .input(
      z.object({
        roomId: z.string().meta({ description: "The channel's id" }),
        userId: z.string().meta({ description: "The user's id" }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1ChannelsRemoveModerator: oc
    .route({
      method: 'POST',
      path: '/api/v1/channels.removeModerator',
      tags: ['Channels'],
      summary: 'Remove Channel Moderator',
      description:
        'Remove the `moderator` role from a user in a channel.\n\nPermission required: `set-moderator`.\n\n### Changelog\n\n| Version | Description |\n| ------- | ----------- |\n|0.49.4  | Added       |\n',
    })
    .input(
      z.object({
        roomId: z.string().meta({ description: "The channel's id" }),
        userId: z.string().meta({ description: "The user's id" }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1ChannelsRemoveOwner: oc
    .route({
      method: 'POST',
      path: '/api/v1/channels.removeOwner',
      tags: ['Channels'],
      summary: 'Remove Channel Owner',
      description:
        'Remove the `owner` role from a user in a channel. \n\nPermission required:`set-owner`.\n\n### Changelog\n\n| Version | Description |\n| ------- | ----------- |\n|0.49.4  | Added       |\n',
    })
    .input(
      z.object({
        roomId: z.string().meta({ description: "The channel's id" }),
        userId: z.string().meta({ description: "The user's id" }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1ChannelsRename: oc
    .route({
      method: 'POST',
      path: '/api/v1/channels.rename',
      tags: ['Channels'],
      summary: 'Rename a Channel',
      description:
        'Change the name of a channel. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.48.0  | Added        | ',
    })
    .input(
      z.object({
        roomId: z.string().meta({ description: "The channel's ID." }),
        name: z
          .string()
          .meta({
            description: 'The new name of the channel. It can not be the same as the current name.',
          }),
      }),
    )
    .output(
      z.object({
        channel: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            usernames: z.array(z.string()).exactOptional(),
            msgs: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1ChannelsRoles: oc
    .route({
      method: 'GET',
      path: '/api/v1/channels.roles',
      tags: ['Channels'],
      summary: 'Get Channel Roles',
      description:
        "Lists all user's roles in the channel.\n\n### Changelog\n\n| Version | Description |\n| ------- | ----------- |\n|0.65.0  | Added        |",
    })
    .input(z.object({ roomId: z.string().exactOptional(), roomName: z.string().exactOptional() }))
    .output(
      z.object({
        roles: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              u: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
              roles: z.array(z.string()).exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1ChannelsSetAnnouncement: oc
    .route({
      method: 'POST',
      path: '/api/v1/channels.setAnnouncement',
      tags: ['Channels'],
      summary: 'Set Channel Announcement',
      description:
        'Set an announcement for the channel. Permission required: `edit-room`\n### Changelog\n\n| Version | Description |\n| ------- | ----------- |\n|0.63.0  | Added        |',
    })
    .input(
      z.object({
        roomId: z.string().meta({ description: "The channel's id" }),
        announcement: z.string().meta({ description: 'The announcement to set for the channel.' }),
      }),
    )
    .output(
      z.object({ announcement: z.string().exactOptional(), success: z.boolean().exactOptional() }),
    ),
  postApiV1ChannelsSetCustomFields: oc
    .route({
      method: 'POST',
      path: '/api/v1/channels.setCustomFields',
      tags: ['Channels'],
      summary: 'Set Channel Custom Fields',
      description:
        "Sets the custom fields for a channel. Permission required: `edit-room`.\n\nSee the <a href='https://docs.rocket.chat/docs/custom-fields' target='_blank'>Configure Custom Fields for Users</a> document for configuration information.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.62.0  | Added        |",
    })
    .input(
      z
        .looseObject({
          roomId: z
            .string()
            .meta({
              description:
                "The channel's ID. Alternatively, enter the `roomName` parameter and provide the room's name as the value.",
            }),
          customFields: z
            .object({ organization: z.string().exactOptional() })
            .meta({ description: 'The custom fields to set for the channel.' }),
        })
        .refine((val) => ['organization'].every((key) => key in val)),
    )
    .output(
      z.object({
        channel: z
          .object({
            _id: z.string().exactOptional(),
            fname: z.string().exactOptional(),
            customFields: z.object({ organization: z.string().exactOptional() }).exactOptional(),
            topic: z.string().exactOptional(),
            broadcast: z.boolean().exactOptional(),
            encrypted: z.boolean().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            usersCount: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            default: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            lastMessage: z
              .object({
                _id: z.string().exactOptional(),
                rid: z.string().exactOptional(),
                msg: z.string().exactOptional(),
                ts: z.string().exactOptional(),
                u: z
                  .object({
                    _id: z.string().exactOptional(),
                    username: z.string().exactOptional(),
                    name: z.string().exactOptional(),
                  })
                  .exactOptional(),
                _updatedAt: z.string().exactOptional(),
                urls: z.array(z.object({})).exactOptional(),
                mentions: z.array(z.object({})).exactOptional(),
                channels: z.array(z.object({})).exactOptional(),
                md: z
                  .array(
                    z.object({
                      type: z.string().exactOptional(),
                      value: z
                        .array(
                          z.object({
                            type: z.string().exactOptional(),
                            value: z.string().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            lm: z.string().exactOptional(),
            announcement: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1ChannelsSetDefault: oc
    .route({
      method: 'POST',
      path: '/api/v1/channels.setDefault',
      tags: ['Channels'],
      summary: 'Set Default Channel',
      description:
        'Set whether the channel is a default channel or not. All new users will automatically join this channel. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.66.0  | Added        |',
    })
    .input(
      z.object({
        roomId: z.string().meta({ description: 'The channel ID.' }),
        default: z
          .boolean()
          .meta({ description: 'Boolean of whether the room is default or not.' }),
      }),
    )
    .output(
      z.object({
        channel: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            usernames: z.array(z.string()).exactOptional(),
            joinCodeRequired: z.boolean().exactOptional(),
            muted: z.array(z.object({})).exactOptional(),
            default: z.boolean().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1ChannelsSetDescription: oc
    .route({
      method: 'POST',
      path: '/api/v1/channels.setDescription',
      tags: ['Channels'],
      summary: 'Set Channel Description',
      description:
        'Set the description for a channel. Permission required: `edit-room`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.48.4  | Added        |',
    })
    .input(
      z.object({
        roomId: z.string().meta({ description: 'The channel ID.' }),
        description: z.string().meta({ description: 'The description to set for the channel.' }),
      }),
    )
    .output(
      z.object({ description: z.string().exactOptional(), success: z.boolean().exactOptional() }),
    ),
  postApiV1ChannelsSetJoinCode: oc
    .route({
      method: 'POST',
      path: '/api/v1/channels.setJoinCode',
      tags: ['Channels'],
      summary: 'Set Channel Join Code',
      description:
        'Set the code required to join the channel. If it is set, users must use the join code to successfully join the channel. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.49.0  | Added        |',
    })
    .input(
      z.object({
        roomId: z.string().meta({ description: "The channel's ID." }),
        joinCode: z
          .string()
          .meta({
            description: 'The join code that will be required for any user to join this channel.',
          }),
      }),
    )
    .output(
      z.object({
        channel: z
          .object({
            _id: z.string().exactOptional(),
            fname: z.string().exactOptional(),
            customFields: z.object({ organization: z.string().exactOptional() }).exactOptional(),
            topic: z.string().exactOptional(),
            broadcast: z.boolean().exactOptional(),
            encrypted: z.boolean().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            usersCount: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            default: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            lastMessage: z
              .object({
                _id: z.string().exactOptional(),
                rid: z.string().exactOptional(),
                msg: z.string().exactOptional(),
                ts: z.string().exactOptional(),
                u: z
                  .object({
                    _id: z.string().exactOptional(),
                    username: z.string().exactOptional(),
                    name: z.string().exactOptional(),
                  })
                  .exactOptional(),
                _updatedAt: z.string().exactOptional(),
                urls: z.array(z.object({})).exactOptional(),
                mentions: z.array(z.object({})).exactOptional(),
                channels: z.array(z.object({})).exactOptional(),
                md: z
                  .array(
                    z.object({
                      type: z.string().exactOptional(),
                      value: z
                        .array(
                          z.object({
                            type: z.string().exactOptional(),
                            value: z.string().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            lm: z.string().exactOptional(),
            announcement: z.string().exactOptional(),
            description: z.string().exactOptional(),
            joinCodeRequired: z.boolean().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1ChannelsSetPurpose: oc
    .route({
      method: 'POST',
      path: '/api/v1/channels.setPurpose',
      tags: ['Channels'],
      summary: 'Set Channel Purpose',
      description:
        'Set the purpose or description of the channel.\nIt is the same as Set Channel Description. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.48.0  | Added        |',
    })
    .input(
      z.object({
        roomId: z.string().meta({ description: "The channel's id" }),
        purpose: z.string().meta({ description: 'The description to set for the channel.' }),
      }),
    )
    .output(
      z.object({ purpose: z.string().exactOptional(), success: z.boolean().exactOptional() }),
    ),
  postApiV1ChannelsSetReadOnly: oc
    .route({
      method: 'POST',
      path: '/api/v1/channels.setReadOnly',
      tags: ['Channels'],
      summary: 'Set Channel ReadOnly',
      description:
        'Set a channel to be read-only or not. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.49.0  | Added        |',
    })
    .input(
      z.object({
        roomId: z.string().meta({ description: 'The channel ID.' }),
        readOnly: z
          .boolean()
          .meta({ description: 'Boolean of whether the room is read-only or not.' }),
      }),
    )
    .output(
      z.object({
        channel: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            usernames: z.array(z.string()).exactOptional(),
            joinCodeRequired: z.boolean().exactOptional(),
            muted: z.array(z.object({})).exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1ChannelsSetTopic: oc
    .route({
      method: 'POST',
      path: '/api/v1/channels.setTopic',
      tags: ['Channels'],
      summary: 'Set Channel Topic',
      description:
        'Set the topic for a channel. Permission required: `edit-room`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.13.0  | Added        |',
    })
    .input(
      z.object({
        roomId: z.string().meta({ description: "The channel's ID." }),
        topic: z.string().meta({ description: "The channel's topic" }),
      }),
    )
    .output(z.object({ topic: z.string().exactOptional(), success: z.boolean().exactOptional() })),
  postApiV1ChannelsSetType: oc
    .route({
      method: 'POST',
      path: '/api/v1/channels.setType',
      tags: ['Channels'],
      summary: 'Set Channel Type',
      description:
        'Set the channel type. The channel type can be either `c` (public) or `p` (private). The following permissions are required:\n* `create-c`: To change a private group to a public channel.\n* `create-p`: To change a public channel to a private room.\n\nFor ABAC-managed private rooms, changing the type from `p` to `c` is rejected with `error-action-not-allowed`.\nWhen the type changes to `c` (public) and the room has ABAC attributes, all ABAC attributes on the room are cleared as part of the conversion.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.5.0   | Added ABAC behavior for `p` -> `c`: ABAC-managed private rooms are rejected, and successful conversions to public clear room ABAC attributes. |\n| 0.49.0  | Added       |',
    })
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The channel's ID. Alternatively, enter the `channelName` parameter and provide the channel's name as the value.",
          }),
        type: z
          .string()
          .meta({
            description:
              "The channel's type. The type of room this channel should be, either c or p. \n\n`c` is for channel and `p` is for private.",
          }),
      }),
    )
    .output(
      z.object({
        channel: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            usernames: z.array(z.string()).exactOptional(),
            joinCodeRequired: z.boolean().exactOptional(),
            muted: z.array(z.object({})).exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1ChannelsUnarchive: oc
    .route({
      method: 'POST',
      path: '/api/v1/channels.unarchive',
      tags: ['Channels'],
      summary: 'Unarchive a Channel',
      description:
        'Unarchive a channel. Permission required: `unarchive-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.48.0   | Added       |',
    })
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description: 'The channel ID that you want to unarchive.',
            examples: ['ByehQjC44FwMeiLbX'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1ChannelsGetAllUserMentionsByChannel: oc
    .route({
      method: 'GET',
      path: '/api/v1/channels.getAllUserMentionsByChannel',
      tags: ['Channels'],
      summary: 'Get User Mentions in a Channel',
      description:
        'Get all the mentions of the authenticated user in a channel.\n\n### Changelog\n| Version | Description|\n| ------- | -----------|\n|9.0.0   | Removed the `query` parameter.       |\n|0.63.0  | Added       |',
    })
    .input(
      z.object({
        roomId: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        mentions: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              msg: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              u: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
              _updatedAt: z.string().exactOptional(),
              urls: z.array(z.object({})).exactOptional(),
              mentions: z
                .array(
                  z.object({
                    _id: z.string().exactOptional(),
                    username: z.string().exactOptional(),
                    name: z.string().exactOptional(),
                    type: z.string().exactOptional(),
                  }),
                )
                .exactOptional(),
              channels: z.array(z.object({})).exactOptional(),
              md: z
                .array(
                  z.object({
                    type: z.string().exactOptional(),
                    value: z
                      .array(
                        z.object({
                          type: z.string().exactOptional(),
                          value: z
                            .object({
                              type: z.string().exactOptional(),
                              value: z.string().exactOptional(),
                            })
                            .exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1ChannelsGetIntegrations: oc
    .route({
      method: 'GET',
      path: '/api/v1/channels.getIntegrations',
      tags: ['Channels'],
      summary: 'Get Channel Integrations',
      description:
        "Retrieves the integrations that the channel has.\nThe endpoint requires at least one of the following integration permissions: \n- `manage-incoming-integrations`\n- `manage-own-incoming-integrations`\n- `manage-outgoing-integrations`\n- `manage-own-outgoing-integrations`. \n\nIt will return the integrations based on the user's permission. \n\n### Changelog\n| Version | Description                                     |\n| ------- | -------------------------------------------------- |\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 1.1.0   | Separate permissions in `incoming` and `outgoing`. |\n| 0.49.0  | Added                                              |",
    })
    .input(
      z.object({
        roomId: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        integrations: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              enabled: z.boolean().exactOptional(),
              username: z.string().exactOptional(),
              alias: z.string().exactOptional(),
              avatar: z.string().exactOptional(),
              name: z.string().exactOptional(),
              triggerWords: z.array(z.string()).exactOptional(),
              urls: z.array(z.string()).exactOptional(),
              token: z.string().exactOptional(),
              script: z.string().exactOptional(),
              scriptEnabled: z.boolean().exactOptional(),
              impersonateUser: z.boolean().exactOptional(),
              scriptCompiled: z.string().exactOptional(),
              scriptError: z.string().exactOptional(),
              type: z.string().exactOptional(),
              userId: z.string().exactOptional(),
              channel: z.array(z.object({})).exactOptional(),
              _createdAt: z.string().exactOptional(),
              _createdBy: z
                .object({ username: z.string().exactOptional(), _id: z.string().exactOptional() })
                .exactOptional(),
              _updatedAt: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1ChannelsConvertToTeam: oc
    .route({
      method: 'POST',
      path: '/api/v1/channels.convertToTeam',
      tags: ['Channels'],
      summary: 'Convert Channel to Team',
      description:
        'Convert a channel to a team.\n\nPermissions required: `create-team`, `edit-room`. Both permissions are checked against the target channel, whether you identify it by `channelId` or `channelName`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.7.0   | Enforced room permission checks regardless of whether the channel is identified by ID or name. |\n| 3.13.0  | Added |',
    })
    .input(z.xor([z.any(), z.any()]))
    .output(
      z.object({
        team: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            type: z.int().exactOptional(),
            createdAt: z.string().exactOptional(),
            createdBy: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            _updatedAt: z.string().exactOptional(),
            roomId: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1RoomsSaveNotification: oc
    .route({
      method: 'POST',
      path: '/api/v1/rooms.saveNotification',
      tags: ['Rooms'],
      summary: 'Set Room Notifications',
      description:
        "Set the <a href='https://docs.rocket.chat/docs/room-actions#manage-room-notifications' target='_blank'>notification settings</a> of a specific room.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.63.0  | Added        |",
    })
    .input(
      z.object({
        roomId: z.string().meta({ description: "The channel's id" }),
        notifications: z
          .object({
            desktopNotifications: z
              .string()
              .meta({
                description:
                  'The value for desktop notifications. The options are: \n- nothing\n- mentions\n- all\n- default',
              })
              .exactOptional(),
            disableNotifications: z
              .string()
              .meta({
                description:
                  "The value to disable/enable channel's notifications. \n\nThe options are:\n- 0\n- 1",
              })
              .exactOptional(),
            emailNotifications: z
              .string()
              .meta({
                description:
                  'The value for email notifications. \nThe options are:\n- nothing\n- mentions\n- all\n- default',
              })
              .exactOptional(),
            audioNotificationValue: z
              .string()
              .meta({ description: 'The value for audio notification sound.' })
              .exactOptional(),
            desktopNotificationDuration: z
              .string()
              .meta({ description: 'The value for desktop notification duration.' })
              .exactOptional(),
            audioNotifications: z
              .string()
              .meta({
                description:
                  'The value for audio notifications. \n\nThe options are:\n- nothing\n- mentions\n- all\n- default',
              })
              .exactOptional(),
            unreadAlert: z
              .string()
              .meta({
                description:
                  'The value for unread alerts notifications. \n\nThe options are:\n- nothing\n- mentions\n- all\n- default',
              })
              .exactOptional(),
            hideUnreadStatus: z
              .string()
              .meta({
                description:
                  'The value to disable/enable number of unread messages. \nThe options are:\n- 0\n- 1',
              })
              .exactOptional(),
            mobilePushNotifications: z
              .string()
              .meta({
                description:
                  'The value for mobile push notifications. \n\nThe options are:\n- nothing\n- mentions\n- all\n- default',
              })
              .exactOptional(),
          })
          .meta({ description: 'The object that contains the following parameters.' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1RoomsSaveDraft: oc
    .route({
      method: 'POST',
      path: '/api/v1/rooms.saveDraft',
      tags: ['Rooms'],
      summary: 'Save Room Draft',
      description:
        "Save or clear the authenticated user's message draft for a room or an existing thread. The user must have a subscription to the room.\n\nTo save a room draft, omit `tmid`. To save a thread draft, provide the ID of the thread's main message in `tmid`. Send an empty `draft` to clear the corresponding room or thread draft. The draft cannot exceed the workspace's `Message_MaxAllowedSize` setting.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.8.0   | Added the optional `tmid` parameter to save thread drafts |\n| 8.5.0   | Added |",
    })
    .input(
      z.strictObject({
        rid: z.string().min(1).meta({ description: 'The room ID.' }),
        draft: z
          .string()
          .meta({ description: 'The draft text. Send an empty string to clear the draft.' }),
        tmid: z
          .string()
          .regex(/^[^.$]+$/)
          .min(1)
          .meta({
            description:
              "The ID of the thread's main message. Omit this parameter to save or clear the main room draft.",
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1RoomsAdminRooms: oc
    .route({
      method: 'GET',
      path: '/api/v1/rooms.adminRooms',
      tags: ['Rooms'],
      summary: 'Get All Room Admins',
      description:
        'Retrieves all rooms and admin information.\n\nPermission required: `view-room-administration`\n\n### Changelog\n| Version | Description  |\n| ------- |--------------|\n| 8.7.0  | Restored `customFields` in the response |\n| 2.4.0  | Added         |',
    })
    .input(
      z.object({
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        rooms: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              fname: z.string().exactOptional(),
              description: z.string().exactOptional(),
              broadcast: z.boolean().exactOptional(),
              federated: z.boolean().exactOptional(),
              name: z.string().exactOptional(),
              t: z.string().exactOptional(),
              msgs: z.int().exactOptional(),
              usersCount: z.int().exactOptional(),
              u: z
                .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
                .exactOptional(),
              ro: z.boolean().exactOptional(),
              default: z.boolean().exactOptional(),
              topic: z.string().exactOptional(),
              announcement: z.string().exactOptional(),
              customFields: z
                .object({})
                .meta({ description: 'The custom fields set on the room.' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1RoomsCleanHistory: oc
    .route({
      method: 'POST',
      path: '/api/v1/rooms.cleanHistory',
      tags: ['Rooms'],
      summary: 'Clear Room History',
      description:
        "Cleans up a room by removing messages from the provided time range. For details, see the <a href='https://docs.rocket.chat/docs/room-actions#prune-messages-from-a-room' target='_blank'>Prune messages from a room</a> section.\n\nPermission required: `clean-channel-history`\n\n### Changelog\n| Version | Description            |\n| ------- | ---------------------- |\n| 9.1.0   | Added the `ignoreDiscussionOrigin` parameter. |\n| 0.67.0  | Added fields `limit`, `excludePinned`, `filesOnly` and `users` |\n| 0.64.0  | Added                  |",
    })
    .input(
      z.object({
        roomId: z.string().meta({ description: 'The room ID.' }),
        latest: z.string().meta({ description: 'The end of time range of messages.' }),
        oldest: z.string().meta({ description: 'The start of the time range of messages.' }),
        inclusive: z
          .boolean()
          .meta({
            description:
              'Whether messages which land on the latest and oldest dates should be included. By default, the value is false.',
          })
          .exactOptional(),
        excludePinned: z
          .boolean()
          .meta({
            description:
              'Whether pinned messages should be deleted. By default, the value is false.',
          })
          .exactOptional(),
        filesOnly: z
          .boolean()
          .meta({
            description:
              'Whether to only delete files and keep messages intact. By default, the value is false.',
          })
          .exactOptional(),
        users: z
          .array(z.string())
          .meta({
            description:
              'Specific set of users whose content to delete. By default, the value is [], that is, everyone.',
          })
          .exactOptional(),
        limit: z
          .int()
          .meta({
            description: 'The amount of messages to prune. By default, the value is 0 (all).',
          })
          .exactOptional(),
        ignoreDiscussion: z
          .boolean()
          .default(false)
          .meta({
            description: "If true, discussions aren't pruned. By default, the value is false.",
          })
          .exactOptional(),
        ignoreDiscussionOrigin: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If true, keeps the message each discussion started from, and its file. Takes effect only when `ignoreDiscussion` is true. Applies to discussions started after the workspace was updated; older discussions are pruned as before. By default, the value is false.',
          })
          .exactOptional(),
        ignoreThreads: z
          .boolean()
          .default(false)
          .meta({ description: "If true, threads aren't pruned. By default, the value is false." })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1RoomsHistory: oc
    .route({
      method: 'GET',
      path: '/api/v1/rooms.history',
      tags: ['Rooms'],
      summary: 'Get Room History',
      description:
        'Returns the message history of a room of any type, with cursor-based pagination. Hidden system messages are excluded.\n\nWhen the **Allow Anonymous Read** (`Accounts_AllowAnonymousRead`) setting is enabled, public channels can be read without authentication.\n\nThis endpoint replaces the `loadHistory`, `loadNextMessages`, and `loadSurroundingMessages` Realtime API methods, which were removed in 9.0.0.\n\nPermission required: `preview-c-room` (only to read a public channel you have not joined)\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |',
    })
    .input(
      z.object({
        roomId: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(20)
          .exactOptional(),
        previous: z.string().exactOptional(),
        next: z.string().exactOptional(),
        aroundId: z.string().exactOptional(),
        lastSeen: z.iso.datetime({ offset: true }).exactOptional(),
        showThreadMessages: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(
      z.object({
        messages: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              msg: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              u: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
              _updatedAt: z.string().exactOptional(),
              mentions: z.array(z.object({})).exactOptional(),
              channels: z.array(z.object({})).exactOptional(),
            }),
          )
          .meta({ description: 'The messages, ordered newest first.' })
          .exactOptional(),
        cursor: z
          .object({
            next: z
              .string()
              .nullable()
              .meta({ description: 'The cursor for newer messages, or `null` if there are none.' })
              .exactOptional(),
            previous: z
              .string()
              .nullable()
              .meta({ description: 'The cursor for older messages, or `null` if there are none.' })
              .exactOptional(),
          })
          .exactOptional(),
        firstUnread: z
          .object({})
          .meta({
            description:
              'The oldest unread message that was not loaded in this response. Returned only when `lastSeen` is provided and unread messages exist beyond the returned messages.',
          })
          .exactOptional(),
        unreadNotLoaded: z
          .int()
          .meta({
            description:
              'The number of unread messages newer than `lastSeen` that were not loaded in this response.',
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1RoomsInfo: oc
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
    .input(z.object({ roomId: z.string().exactOptional(), roomName: z.string().exactOptional() }))
    .output(
      z.object({
        room: z
          .object({
            _id: z.string().exactOptional(),
            ts: z.string().exactOptional(),
            t: z.string().exactOptional(),
            name: z.string().exactOptional(),
            usernames: z.array(z.object({})).exactOptional(),
            msgs: z.int().exactOptional(),
            usersCount: z.int().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            u: z
              .object({
                _id: z.string().exactOptional(),
                username: z.string().exactOptional(),
                name: z.string().exactOptional(),
              })
              .exactOptional(),
            default: z.boolean().exactOptional(),
            lastMessage: z
              .object({
                _id: z.string().exactOptional(),
                t: z.string().exactOptional(),
                rid: z.string().exactOptional(),
                ts: z.string().exactOptional(),
                msg: z.string().exactOptional(),
                alias: z.string().nullable().exactOptional(),
                attachments: z.array(z.object({})).exactOptional(),
                file: z
                  .object({
                    _id: z.string().exactOptional(),
                    name: z.string().exactOptional(),
                    type: z.string().exactOptional(),
                  })
                  .exactOptional(),
                u: z
                  .object({
                    _id: z.string().exactOptional(),
                    username: z.string().exactOptional(),
                    name: z.string().exactOptional(),
                  })
                  .exactOptional(),
                groupable: z.boolean().exactOptional(),
                drid: z.string().exactOptional(),
                _updatedAt: z.string().exactOptional(),
              })
              .exactOptional(),
            lm: z.string().exactOptional(),
          })
          .exactOptional(),
        classificationBanner: z
          .object({
            style: z.literal('classic').exactOptional(),
            uppercase: z.boolean().exactOptional(),
            monospace: z.boolean().exactOptional(),
            text: z
              .string()
              .meta({ description: 'The banner text shown in the room.' })
              .exactOptional(),
            segments: z
              .array(
                z.object({
                  attrId: z
                    .string()
                    .meta({
                      description: 'The `id` of the attribute entry in the banner configuration.',
                    })
                    .exactOptional(),
                  text: z.string().exactOptional(),
                }),
              )
              .meta({
                description:
                  'One entry per attribute shown in the banner of an ABAC-managed room. Empty for a banner from the non-ABAC banner list.',
              })
              .exactOptional(),
            backgroundColor: z
              .string()
              .meta({ description: 'The banner background color, in `#RRGGBB` format.' })
              .exactOptional(),
            color: z
              .string()
              .meta({ description: 'The banner text color, in `#RRGGBB` format.' })
              .exactOptional(),
          })
          .meta({
            description:
              'The classification banner that applies to the room. Present only when a configured banner applies. Contains the resolved banner only, not the banner configuration.',
          })
          .exactOptional(),
        abacRequiredAttributes: z
          .array(z.string())
          .meta({
            description:
              'Attribute keys required in every ABAC room. Present only while ABAC enforcement across all workspace rooms is on.',
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1RoomsGetDiscussions: oc
    .route({
      method: 'GET',
      path: '/api/v1/rooms.getDiscussions',
      tags: ['Rooms'],
      summary: 'Get Room Discussions',
      description:
        "Get all <a href='https://docs.rocket.chat/docs/discussions' target='_blank'>discussions</a> of a room. \n\n### Changelog\n| Version | Description   |\n| ------- | --------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 1.0.0   | Added         |",
    })
    .input(
      z.object({
        roomName: z.string().exactOptional(),
        roomId: z.string().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        discussions: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              fname: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              topic: z.string().exactOptional(),
              prid: z.string().exactOptional(),
              encrypted: z.boolean().exactOptional(),
              name: z.string().exactOptional(),
              t: z.string().exactOptional(),
              msgs: z.int().exactOptional(),
              usersCount: z.int().exactOptional(),
              u: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
              ts: z.string().exactOptional(),
              ro: z.boolean().exactOptional(),
              default: z.boolean().exactOptional(),
              sysMes: z.boolean().exactOptional(),
              lastMessage: z
                .object({
                  _id: z.string().exactOptional(),
                  rid: z.string().exactOptional(),
                  msg: z.string().exactOptional(),
                  ts: z.string().exactOptional(),
                  u: z
                    .object({
                      _id: z.string().exactOptional(),
                      username: z.string().exactOptional(),
                      name: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  _updatedAt: z.string().exactOptional(),
                  urls: z.array(z.object({})).exactOptional(),
                  mentions: z.array(z.object({})).exactOptional(),
                  channels: z.array(z.object({})).exactOptional(),
                  md: z
                    .array(
                      z.object({
                        type: z.string().exactOptional(),
                        value: z
                          .array(
                            z.object({
                              type: z.string().exactOptional(),
                              value: z.string().exactOptional(),
                            }),
                          )
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                })
                .exactOptional(),
              lm: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1RoomsGet: oc
    .route({
      method: 'GET',
      path: '/api/v1/rooms.get',
      tags: ['Rooms'],
      summary: 'Get Rooms',
      description:
        'Get all opened rooms (all joined public & private channels and all DMs) of the authenticated user.\n\n### Changelog\n| Version | Description   |\n| ------- | --------------|\n| 0.72.0  | Added         |',
    })
    .input(z.object({ updatedSince: z.string().exactOptional() }))
    .output(
      z.object({
        update: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              t: z.string().exactOptional(),
              name: z.string().exactOptional(),
              usernames: z.array(z.string()).exactOptional(),
              msgs: z.int().exactOptional(),
              usersCount: z.int().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              u: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
              default: z.boolean().exactOptional(),
              lastMessage: z
                .object({
                  _id: z.string().exactOptional(),
                  t: z.string().exactOptional(),
                  rid: z.string().exactOptional(),
                  ts: z.string().exactOptional(),
                  msg: z.string().exactOptional(),
                  alias: z.string().nullable().exactOptional(),
                  attachments: z.array(AttachmentSchema).exactOptional(),
                  file: z
                    .object({
                      _id: z.string().exactOptional(),
                      name: z.string().exactOptional(),
                      type: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  u: z
                    .object({
                      _id: z.string().exactOptional(),
                      username: z.string().exactOptional(),
                      name: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  groupable: z.boolean().exactOptional(),
                  drid: z.string().exactOptional(),
                  _updatedAt: z.string().exactOptional(),
                  urls: z
                    .array(
                      z.object({
                        url: z.string().exactOptional(),
                        meta: z.object({}).exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  mentions: z.array(z.object({})).exactOptional(),
                  channels: z.array(z.object({})).exactOptional(),
                  md: z
                    .array(
                      z.object({
                        type: z.string().exactOptional(),
                        value: z
                          .array(
                            z.object({
                              type: z.string().exactOptional(),
                              value: z.string().exactOptional(),
                            }),
                          )
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                })
                .exactOptional(),
              lm: z.string().exactOptional(),
              uids: z.array(z.string()).exactOptional(),
              ro: z.boolean().exactOptional(),
              sysMes: z.boolean().exactOptional(),
            }),
          )
          .exactOptional(),
        remove: z.array(z.object({})).exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1RoomsJoin: oc
    .route({
      method: 'POST',
      path: '/api/v1/rooms.join',
      tags: ['Rooms'],
      summary: 'Join a Room',
      description:
        "Join a room of any type, including public channels, private groups, and discussions. Unlike the <a href='https://developer.rocket.chat/apidocs/join-a-channel' target='_blank'>channels.join</a> endpoint, which only joins public channels, this endpoint applies to all kinds of rooms. \n\n### Changelog\n| Version      | Description |\n| ------------ | ----------- |\n| 8.6.0   | Added       |",
    })
    .input(
      z.xor([
        z.strictObject({
          roomId: z
            .string()
            .meta({
              description: 'The ID of the room to join. Provide either `roomId` or `roomName`.',
              examples: ['ByehQjC44FwMeiLbX'],
            }),
          joinCode: z
            .string()
            .meta({
              description:
                "The join code of the room. Rooms can be password-protected. In that case, users must enter the password for access. The join code isn't needed if the user has the `join-without-join-code` permission.",
              examples: ['1234'],
            })
            .exactOptional(),
        }),
        z.strictObject({
          roomName: z
            .string()
            .meta({
              description: 'The name of the room to join. Provide either `roomId` or `roomName`.',
              examples: ['general'],
            }),
          joinCode: z
            .string()
            .meta({
              description:
                "The join code of the room. Rooms can be password-protected. In that case, users must enter the password for access. The join code isn't needed if the user has the `join-without-join-code` permission.",
              examples: ['1234'],
            })
            .exactOptional(),
        }),
      ]),
    )
    .output(
      z.object({
        room: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            fname: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            usersCount: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            default: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1RoomsLeave: oc
    .route({
      method: 'POST',
      path: '/api/v1/rooms.leave',
      tags: ['Rooms'],
      summary: 'Leave Room',
      description:
        'Leave a room. The following permissions are required:\n* `leave-c`: To leave a public room.\n* `leave-p`: To leave private room.\n\n### Changelog\n| Version | Description   |\n| ------- | --------------|\n| 0.72.0  | Added         |',
    })
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description: 'The room ID that you want to leave.',
            examples: ['ByehQjC44FwMeiLbX'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1RoomsDelete: oc
    .route({
      method: 'POST',
      path: '/api/v1/rooms.delete',
      tags: ['Rooms'],
      summary: 'Delete Room',
      description:
        "Delete a room from the workspace. The following permissions are required:\n* `delete-c`: To delete a public room.\n* `delete-d`: To delete direct messages.\n* `delete-p`: To delete private rooms.\n* `delete-team`: To delete a team.\n* `delete-team-channel`: To delete a channel within a team, also requires the `delete-c` permission.\n* `delete-team-group`: To delete a private channel within a team, also requires the `delete-p` permission.\n\n> You can't use this endpoint to delete a team's main room. Use [Delete a Team endpoint](https://developer.rocket.chat/apidocs/delete-a-team) instead.\n\n### Changelog\n| Version | Description   |\n| ------- | --------------|\n| 5.4.0   | Added         |",
    })
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description: 'The room ID that you want to delete.',
            examples: ['ByehQjC44FwMeiLbX'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1RoomsFavorite: oc
    .route({
      method: 'POST',
      path: '/api/v1/rooms.favorite',
      tags: ['Rooms'],
      summary: 'Favorite/Unfavourite a Room',
      description:
        'Mark/Unmark a room as favourite.\n\n### Changelog\n| Version | Description   |\n| ------- | --------------|\n| 0.64.0   | Added        |',
    })
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The room ID. Alternatively, enter the `roomName` parameter and provide the room's name as the value. You must be a member of the room.",
          }),
        favorite: z
          .boolean()
          .meta({ description: 'A boolean to mark the room as favourite or not.' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1RoomsAutocompleteAvailableForTeams: oc
    .route({
      method: 'GET',
      path: '/api/v1/rooms.autocomplete.availableForTeams',
      tags: ['Rooms'],
      summary: 'Autocomplete Room Name for Team',
      description: 'Autocompletes room name available for conversion to team.',
    })
    .input(z.object({ name: z.string() }))
    .output(
      z.object({
        items: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              fname: z.string().exactOptional(),
              name: z.string().exactOptional(),
              t: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1RoomsAutocompleteChannelAndPrivate: oc
    .route({
      method: 'GET',
      path: '/api/v1/rooms.autocomplete.channelAndPrivate',
      tags: ['Rooms'],
      summary: 'Autocomplete Room Name for Private and Public Rooms',
      description:
        'List the public and private rooms whose names match a given string, excluding <a href="https://docs.rocket.chat/docs/discussions" target="_blank">discussions</a>, <a href="https://docs.rocket.chat/docs/direct-messages" target="_blank">DMs</a>, and <a href="https://docs.rocket.chat/docs/omnichannel" target="_blank">omnichannel rooms</a>. The endpoint is valuable when performing search operations. It returns only rooms that the user belongs to.',
    })
    .input(z.object({ selector: z.string().meta({ examples: ['{"name":"ran"}'] }) }))
    .output(
      z.object({
        items: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              fname: z.string().exactOptional(),
              name: z.string().exactOptional(),
              t: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1RoomsAutocompleteAdminRooms: oc
    .route({
      method: 'GET',
      path: '/api/v1/rooms.autocomplete.adminRooms',
      tags: ['Rooms'],
      summary: 'Admin Autocomplete Room Name for Private and Public Rooms',
      description:
        'List public and private rooms whose names match a given string, excluding <a href="https://docs.rocket.chat/docs/direct-messages" target="_blank">DMs</a>, and <a href="https://docs.rocket.chat/docs/omnichannel" target="_blank">omnichannel rooms</a>. This endpoint is valuable when performing search operations. Only workspace administrators can use it. Any one of the following permissions are required:\n* `view-room-administration`\n* `can-audit`',
    })
    .input(z.object({ selector: z.string().meta({ examples: ['{"name":"ran"}'] }) }))
    .output(
      z.object({
        items: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              fname: z.string().exactOptional(),
              name: z.string().exactOptional(),
              t: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1RoomsAdminRoomsGetRoom: oc
    .route({
      method: 'GET',
      path: '/api/v1/rooms.adminRooms.getRoom',
      tags: ['Rooms'],
      summary: 'Get Admin of Room',
      description:
        'Retrieves the admin of a room.\n\nPermission required: `view-room-administration`\n\n### Changelog\n| Version | Description     |\n| ------- | --------------- |\n| 8.7.0   | Restored `customFields` in the response |\n| 2.4.0   | Added           |',
    })
    .input(z.object({ rid: z.string() }))
    .output(
      z.object({
        _id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        fname: z.string().exactOptional(),
        t: z.string().exactOptional(),
        msgs: z.int().exactOptional(),
        usersCount: z.int().exactOptional(),
        u: z
          .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
          .exactOptional(),
        ro: z.boolean().exactOptional(),
        default: z.boolean().exactOptional(),
        customFields: z
          .object({})
          .meta({ description: 'The custom fields set on the room.' })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1RoomsSaveRoomSettings: oc
    .route({
      method: 'POST',
      path: '/api/v1/rooms.saveRoomSettings',
      tags: ['Rooms'],
      summary: 'Save Room Settings',
      description:
        'Updates the settings of an existing room.\n\nFor ABAC-managed rooms, the following guardrails apply:\n\n- Changing `roomAnnouncement`, `roomTopic`, or `roomDescription` is rejected with `error-action-not-allowed`.\n- Setting `default: true` on an ABAC-managed room is rejected with `error-action-not-allowed`.\n- Changing `roomType` from `p` to `c` is rejected with `error-action-not-allowed`. The same guard applies to private rooms in ABAC-managed private teams.\n- When `roomType` changes to `c` (public) and conversion is allowed, existing room ABAC attributes are cleared as part of the conversion.\n\nPermission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ------------|\n| 8.5.0   | Added ABAC guardrails: announcement, topic, description, default flag, and conversion to public are blocked on ABAC-managed rooms. |\n| 3.13.0  | Added       |',
    })
    .input(
      z.object({
        rid: z.string().meta({ description: 'The room ID.' }),
        roomName: z.string().meta({ description: 'The name of the room.' }).exactOptional(),
        roomDescription: z
          .string()
          .meta({ description: 'The description of the room.' })
          .exactOptional(),
        roomAvatar: z.string().meta({ description: 'The base64 image.' }).exactOptional(),
        featured: z
          .boolean()
          .meta({ description: 'Whether the room is featured or not.' })
          .exactOptional(),
        roomTopic: z.string().meta({ description: 'The topic of the room.' }).exactOptional(),
        roomAnnouncement: z
          .string()
          .meta({ description: 'The announcement of the room.' })
          .exactOptional(),
        roomCustomFields: z
          .object({})
          .meta({ description: 'An object of the custom fields of the room.' })
          .exactOptional(),
        roomType: z
          .string()
          .meta({
            description:
              'The type of the room. It could be `c` for public rooms or `p` for private rooms.',
          })
          .exactOptional(),
        readOnly: z
          .boolean()
          .meta({ description: 'Whether the room is read-only or not.' })
          .exactOptional(),
        reactWhenReadOnly: z
          .boolean()
          .meta({ description: 'Whether users can react when the room is read-only.' })
          .exactOptional(),
        systemMessages: z
          .array(z.string())
          .meta({ description: 'The system messages that the room supports.' })
          .exactOptional(),
        default: z
          .boolean()
          .meta({ description: 'Whether the room is the default room or not.' })
          .exactOptional(),
        joinCode: z.string().meta({ description: 'The join code of the room.' }).exactOptional(),
        streamingOptions: z
          .object({})
          .meta({ description: 'The streaming options of the room.' })
          .exactOptional(),
        retentionEnabled: z
          .boolean()
          .meta({ description: 'Whether retention is enabled for the room or not.' })
          .exactOptional(),
        retentionMaxAge: z
          .string()
          .meta({
            description: 'The maximum age (in days) of messages to be retained in the room.',
          })
          .exactOptional(),
        retentionExcludePinned: z
          .boolean()
          .meta({ description: 'Whether to exclude pinned messages from retention or not.' })
          .exactOptional(),
        retentionFilesOnly: z
          .boolean()
          .meta({ description: 'Whether to retain only files in the room or not.' })
          .exactOptional(),
        retentionIgnoreThreads: z
          .boolean()
          .meta({ description: 'Whether to ignore threads when retaining messages or not.' })
          .exactOptional(),
        retentionOverrideGlobal: z
          .boolean()
          .meta({
            description: 'Whether to override the global retention settings for the room or not.',
          })
          .exactOptional(),
        encrypted: z
          .boolean()
          .meta({ description: 'Whether the room is encrypted or not.' })
          .exactOptional(),
        favorite: z
          .object({})
          .meta({
            description:
              'The favorite settings of the room. Whether the room is marked as favorite and whether it is set as the default room.',
          })
          .exactOptional(),
        sidepanel: z
          .object({
            items: z
              .array(z.string().meta({ examples: ['["discussions", "channels"]'] }))
              .meta({ description: 'The options are `discussions` and `channels`.' })
              .exactOptional(),
          })
          .meta({
            description:
              "List the team's channels or discussions to be displayed in the sidepanel.",
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ rid: z.string().exactOptional(), success: z.boolean().exactOptional() })),
  getApiV1RoomsNameExists: oc
    .route({
      method: 'GET',
      path: '/api/v1/rooms.nameExists',
      tags: ['Rooms'],
      summary: 'Check if Room Name Exists',
      description: 'Check if the room name exists',
    })
    .input(z.object({ roomName: z.string() }))
    .output(
      z.object({ exists: z.boolean().exactOptional(), success: z.boolean().exactOptional() }),
    ),
  postApiV1RoomsChangeArchivationState: oc
    .route({
      method: 'POST',
      path: '/api/v1/rooms.changeArchivationState',
      tags: ['Rooms'],
      summary: 'Change Room Archive State',
      description:
        'Archive or unarchive a room. Permissions required:\n* `archive-room`: To archive a room.\n* `unarchive-room`: To unarchive a room.\n\n### Changelog\n| Version | Description      |\n| ------- | ---------------- |\n| 3.3.0  | Added             |',
    })
    .input(
      z.object({
        rid: z.string().meta({ description: 'The room Id.' }),
        action: z
          .string()
          .meta({ description: 'It can either be archive or otherwise unarchived.' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1RoomsExport: oc
    .route({
      method: 'POST',
      path: '/api/v1/rooms.export',
      tags: ['Rooms'],
      summary: 'Export Room',
      description:
        'Export room messages to a file or email. When exporting to a file, the ZIP file is stored in the `/tmp` directory on the Rocket.Chat server, and its details are recorded in the `rocketchat_user_data_files` collection in MongoDB.\n\nPermission required: `mail-messages`\n\n### Changelog\n\n| Version | Description                          |\n| ------- | ------------------------------------ |\n| 3.8.0   | Added                                |\n',
    })
    .input(
      z.object({
        rid: z.string().meta({ description: 'The room ID.' }),
        type: z
          .string()
          .meta({
            description:
              'How you want the room to be exported. The type of export selected determines the remaining required parameters. It can be either `email` or `file`.',
          }),
        dateFrom: z
          .string()
          .meta({
            description:
              'Start date to begin fetching. Use `dateFrom` if  the type is `file`. By default, it selects the oldest possible date.',
          })
          .exactOptional(),
        dateTo: z
          .string()
          .meta({
            description:
              'End date for fetching. By default it selects the current date. Use `dateTo` if  the `type` is  `file`.',
          })
          .exactOptional(),
        format: z
          .string()
          .meta({
            description:
              'The file type to export as. It can either be `html` or `json`. Use `format` if  the `type` is  `file`.',
          })
          .exactOptional(),
        toUsers: z
          .array(z.string())
          .meta({
            description:
              'An array of users that should recieve the export. ecieve the export. It is required if `type` is `email`.',
          })
          .exactOptional(),
        toEmails: z
          .array(z.string())
          .meta({
            description:
              'An array of any additional emails that should recieve the export. It is required if `type` is `email`. ',
          })
          .exactOptional(),
        messages: z
          .array(z.string())
          .meta({
            description:
              'An array of  messageId for  the messages that should be exported. It is required if `type` is `email`.  ',
          })
          .exactOptional(),
        subject: z
          .string()
          .meta({ description: 'The subject of the email. It is required if `type` is `email`. ' })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1RoomsMuteUser: oc
    .route({
      method: 'POST',
      path: '/api/v1/rooms.muteUser',
      tags: ['Rooms'],
      summary: 'Mute User in Room',
      description:
        'Mute a particular user in a room. Permission required: `mute-user`. The room becomes read-only for the muted user. They can still view messages but cannot send any until unmuted.\n\n### Changelog\n\n| Version | Description                          |\n| ------- | ------------------------------------ |\n| 6.8.0   | Added                                |\n',
    })
    .input(
      z.object({
        userId: z
          .string()
          .meta({
            description:
              'The user that you want to mute. Alternatively, use the `username` parameter and enter the username as the value.',
            examples: ['CkCPNfjfhiwWLqC'],
          }),
        roomId: z.string().meta({ description: 'The room ID.', examples: ['JZ8Y2dLfYhsg323Rf'] }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1RoomsUnmuteUser: oc
    .route({
      method: 'POST',
      path: '/api/v1/rooms.unmuteUser',
      tags: ['Rooms'],
      summary: 'Unmute User in Room',
      description:
        'Unmute a particular user in a room. Permission required: `mute-user`\n\n### Changelog\n\n| Version | Description                          |\n| ------- | ------------------------------------ |\n| 6.8.0   | Added                                |\n',
    })
    .input(
      z.object({
        userId: z
          .string()
          .meta({
            description:
              'The user that you want to unmute. Alternatively, use the `username` parameter.',
            examples: ['CkCPNfjfhiwWLqC'],
          }),
        roomId: z.string().meta({ description: 'The room ID.', examples: ['JZ8Y2dLfYhsg323Rf'] }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1RoomsCreateDiscussion: oc
    .route({
      method: 'POST',
      path: '/api/v1/rooms.createDiscussion',
      tags: ['Rooms'],
      summary: 'Create Discussion',
      description:
        'Creates a new discussion for the room. It requires at least one of the following permissions: `start-discussion` OR `start-discussion-other-user`, AND must be with the following setting enabled: `Discussion_enabled`.\nThe caller must be a member of the parent room. Apps are exempt from this check.\n\nWhen **Force end-to-end encryption on private rooms** is enabled, you cannot create a discussion under an unencrypted private room. Make the parent room public or enable encryption on it before creating the discussion.\n\n### Changelog\n| Version | Description                                                                                   |\n| ------- | --------------------------------------------------------------------------------------------- |\n| 9.0.0   | Requires the caller to be a member of the parent room. Apps are exempt.                       |\n| 8.8.0   | Added forced encryption checks for private-room discussions.                                      |\n| 1.0.0   | Added                                                                                         |',
    })
    .input(
      z.object({
        prid: z.string().meta({ description: 'Parent room ID of the discussion.' }),
        t_name: z.string().meta({ description: 'Discussion name.' }),
        users: z
          .array(z.string())
          .meta({
            description:
              'Array of users to join in the discussion, if not provided, it will be an empty array. (Note: if provided, it must be an array).',
          })
          .exactOptional(),
        pmid: z
          .string()
          .meta({ description: 'Parent message ID (if the discussion comes from a message).' })
          .exactOptional(),
        reply: z.string().meta({ description: 'The reply of the discussion.' }).exactOptional(),
      }),
    )
    .output(
      z.object({
        discussion: z
          .object({
            rid: z.string().exactOptional(),
            name: z.string().exactOptional(),
            fname: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            usersCount: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            topic: z.string().exactOptional(),
            prid: z.string().exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            default: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            _id: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1RoomsImages: oc
    .route({
      method: 'GET',
      path: '/api/v1/rooms.images',
      tags: ['Rooms'],
      summary: 'Get Room Images',
      description: 'Retrieves the images of a room that you are a member of.',
    })
    .input(
      z.object({
        roomId: z.string().meta({ examples: ['6630e42b72f069422b1022c1'] }),
        startingFromId: z
          .preprocess((val) => (val === '' ? undefined : val), z.string())
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        files: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              size: z.int().exactOptional(),
              type: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              userId: z.string().exactOptional(),
              store: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              identify: z
                .object({
                  format: z.string().exactOptional(),
                  size: z
                    .object({ width: z.int().exactOptional(), height: z.int().exactOptional() })
                    .exactOptional(),
                })
                .exactOptional(),
              complete: z.boolean().exactOptional(),
              etag: z.string().exactOptional(),
              path: z.string().exactOptional(),
              progress: z.int().exactOptional(),
              token: z.string().exactOptional(),
              uploadedAt: z.string().exactOptional(),
              uploading: z.boolean().exactOptional(),
              url: z.string().exactOptional(),
              typeGroup: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1AuditRoomsMembers: oc
    .route({
      method: 'GET',
      path: '/api/v1/audit/rooms.members',
      tags: ['Rooms'],
      summary: 'Audit and Get Room Members',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nAudit any public or private room and view the room members. You don\'t need to be a member of the room.\n\nPermission required: `view-members-list-all-rooms`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 6.12.0   | Added       |',
    })
    .input(
      z.object({
        roomId: z.string().meta({ examples: ['66cd971f6fcbb8e8b3cf8e69'] }),
        filter: z.string().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        members: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              status: z.string().exactOptional(),
              name: z.string().exactOptional(),
              username: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1RoomsMembersOrderedByRole: oc
    .route({
      method: 'GET',
      path: '/api/v1/rooms.membersOrderedByRole',
      tags: ['Rooms'],
      summary: 'Get Room Members Ordered by Role',
      description:
        'Get room members ordered by their roles. This endpoint sorts the members according to their role in the room in the order `Owners` > `Moderators` > all other members. This can be reversed using the query paramter `sort={"rolePriority":-1}`. You need not be a member of the room.\n\nIf the room is a broadcast room, you need the `view-broadcast-member-list` permission to view the room members.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Returns `403` instead of `401` when the caller is not authorized.       |\n| 7.3.0   | Added       |',
    })
    .input(
      z.object({
        roomId: z.string().meta({ examples: ['66cd971f6fcbb8e8b3cf8e69'] }),
        roomName: z
          .string()
          .meta({ examples: ['test-team'] })
          .exactOptional(),
        filter: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        members: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              status: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              name: z.string().exactOptional(),
              roles: z.array(z.string()).exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1TeamsCreate: oc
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
      z.object({
        name: z.string().meta({ description: 'The team name.' }),
        type: z
          .union([z.literal(0), z.literal(1)])
          .meta({
            description:
              'Privacy of the team (0 - Public, 1 - Private). Any other value is rejected with a 400 error.',
          }),
        members: z
          .array(z.string())
          .meta({ description: 'The user IDs to add to the team when it is created.' })
          .exactOptional(),
        room: z
          .object({
            id: z
              .string()
              .meta({ description: "The ID of an existing room to use as the team's main room." })
              .exactOptional(),
            readOnly: z.boolean().exactOptional(),
          })
          .exactOptional(),
        sidepanel: z
          .object({
            items: z
              .array(z.string().meta({ examples: ['["discussions", "channels"]'] }))
              .meta({ description: 'The options are `discussions` and `channels`.' })
              .exactOptional(),
          })
          .meta({
            description:
              "List the team's channels or discussions to be displayed in the sidepanel.",
          })
          .exactOptional(),
        owner: z.string().meta({ description: 'Set the owner of the team.' }).exactOptional(),
        abacAttributes: z
          .record(z.string(), z.array(z.string()))
          .meta({
            description:
              'Optional. Creates the team as an ABAC-managed private team with these attributes. Map of attribute keys to the values to assign, for example `{ "clearance": ["secret"] }`. Keys and values can contain letters, digits, `_` and `-`. Use 1 to 10 keys, each with 1 to 10 unique values.\nRequires ABAC to be enabled and the `create-abac-managed-room` permission. The team `type` must be `1` (private); a public team (`type` `0`) is rejected with `error-abac-attributes-private-rooms-only`, not converted to private. You cannot combine it with `room.id`, and `owner`, if sent, must be the caller. You can only assign values returned by `GET /api/v1/abac/attributes.listAssignable`. You must meet the attributes yourself; otherwise the request fails with `error-abac-creator-not-admitted` and no team is created. Members who do not meet the attributes are not added and are listed in `skippedMembers`.',
            examples: [{ clearance: ['secret'] }],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        team: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            type: z.int().exactOptional(),
            createdAt: z.string().exactOptional(),
            createdBy: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            _updatedAt: z.string().exactOptional(),
            roomId: z.string().exactOptional(),
          })
          .exactOptional(),
        skippedMembers: z
          .array(z.string())
          .meta({
            description:
              "Usernames of the requested members who were not added because they do not meet the team's ABAC attributes. Returned only when `abacAttributes` was sent and at least one member was skipped.",
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1TeamsListAll: oc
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
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        teams: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              type: z.int().exactOptional(),
              createdAt: z.string().exactOptional(),
              createdBy: z
                .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
                .exactOptional(),
              _updatedAt: z.string().exactOptional(),
              roomId: z.string().exactOptional(),
              rooms: z.int().exactOptional(),
              numberOfUsers: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
        total: z.int().exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1TeamsList: oc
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
      z.object({
        sort: z.any().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        teams: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              type: z.int().exactOptional(),
              createdAt: z.string().exactOptional(),
              createdBy: z
                .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
                .exactOptional(),
              _updatedAt: z.string().exactOptional(),
              roomId: z.string().exactOptional(),
              rooms: z.int().exactOptional(),
              numberOfUsers: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
        total: z.int().exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1TeamsInfo: oc
    .route({
      method: 'GET',
      path: '/api/v1/teams.info',
      tags: ['Teams'],
      summary: 'Get Team Info',
      description:
        "Gets a team's information. If the team is not public, the request sender must be a member of the team, or must have the `view-all-teams` permission.",
      successDescription: 'OK\n\nNote that the `roomId` is main room id of the team.',
    })
    .input(z.object({ teamId: z.string().exactOptional(), teamName: z.string().exactOptional() }))
    .output(
      z.object({
        teamInfo: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            type: z.int().exactOptional(),
            createdAt: z.string().exactOptional(),
            createdBy: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            _updatedAt: z.string().exactOptional(),
            roomId: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1TeamsUpdate: oc
    .route({
      method: 'POST',
      path: '/api/v1/teams.update',
      tags: ['Teams'],
      summary: 'Update a Team',
      description:
        "Updates an existing team (name and type). \n\nPermission required: `edit-team`\n\nWhile ABAC is enabled, an ABAC-managed private team cannot be made public. The request fails with `error-action-not-allowed` and no change is applied, including a name change sent in the same request. While ABAC is disabled, making the team public removes the team room's ABAC attributes. In that case, you also need the `abac-management` and `manage-abac-admin-rooms` permissions or `edit-room-abac-attributes` in the team room.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Refused making an ABAC-managed team public while ABAC is enabled, with `error-action-not-allowed`. Making a team public while ABAC is disabled removes its ABAC attributes. |",
    })
    .input(
      z.object({
        teamId: z.string().meta({ description: 'The team ID.' }),
        data: z
          .object({ name: z.string().exactOptional(), type: z.int().exactOptional() })
          .meta({ description: 'The new team name and type (0 - public, 1 - private).' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1TeamsAddMembers: oc
    .route({
      method: 'POST',
      path: '/api/v1/teams.addMembers',
      tags: ['Teams'],
      summary: 'Add Members to the Team',
      description:
        'Add members to a team.\n\nPermissions required: `add-team-member` or `edit-team-member`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- | \n| 9.0.0   | Assigning roles now requires the matching permission: `set-owner`, `set-moderator` or `set-leader` for those roles, and `access-permissions` for any other role except `member`. |',
    })
    .input(
      z.object({
        teamId: z
          .string()
          .meta({
            description:
              "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
          }),
        members: z
          .array(
            z.object({
              userId: z.string().exactOptional(),
              roles: z
                .array(z.string())
                .meta({
                  description:
                    "To assign roles, you also need the permission for each role in the team's main room: `set-owner` for `owner`, `set-moderator` for `moderator`, and `set-leader` for `leader`. Any other role except `member` requires `access-permissions`, and the `admin` role also requires `assign-admin-role`. If you don't have them, the request fails with a `403` error.",
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'The users (IDs and roles) to add to the team.' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1TeamsUpdateMember: oc
    .route({
      method: 'POST',
      path: '/api/v1/teams.updateMember',
      tags: ['Teams'],
      summary: 'Update Team Member Info',
      description:
        "Updates a team member's roles. \n\nPermission required: `edit-team-member`\n\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Assigning roles now requires the matching permission: `set-owner`, `set-moderator` or `set-leader` for those roles, and `access-permissions` for any other role except `member`. |",
    })
    .input(
      z.object({
        teamId: z
          .string()
          .meta({
            description:
              "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
          }),
        member: z
          .object({
            userId: z.string().meta({ description: 'Enter the user ID.' }).exactOptional(),
            roles: z
              .array(z.any())
              .meta({
                description:
                  "You also need the permission for each role you add or remove: `set-owner` for `owner`, `set-moderator` for `moderator`, and `set-leader` for `leader`. Any other role except `member` requires `access-permissions`, and the `admin` role also requires `assign-admin-role`. If you don't have them, the request fails with a `403` error. ",
              })
              .exactOptional(),
          })
          .meta({ description: 'The users (IDs and roles) to add or update in the team.' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1TeamsMembers: oc
    .route({
      method: 'GET',
      path: '/api/v1/teams.members',
      tags: ['Teams'],
      summary: 'List Team Members',
      description: 'List all members of a team. Permission required: `view-all-teams`',
    })
    .input(
      z.object({
        teamName: z.string().exactOptional(),
        teamId: z.string().exactOptional(),
        name: z.string().exactOptional(),
        username: z.string().exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        members: z
          .array(
            z.object({
              user: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                  status: z.string().exactOptional(),
                  settings: z
                    .object({
                      preferences: z
                        .object({ themeAppearence: z.string().exactOptional() })
                        .exactOptional(),
                      profile: z.object({}).exactOptional(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
              roles: z.array(z.string()).exactOptional(),
              createdBy: z
                .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
                .exactOptional(),
              createdAt: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        total: z.int().exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1TeamsLeave: oc
    .route({
      method: 'POST',
      path: '/api/v1/teams.leave',
      tags: ['Teams'],
      summary: 'Leave a Team',
      description: 'Leave a team',
    })
    .input(
      z.object({
        teamId: z
          .string()
          .meta({
            description:
              "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
          }),
        rooms: z
          .array(z.string())
          .meta({ description: 'The team room IDs to remove the user from.' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1TeamsRemoveMember: oc
    .route({
      method: 'POST',
      path: '/api/v1/teams.removeMember',
      tags: ['Teams'],
      summary: 'Remove Member from Team',
      description: 'Removes a member from a team. \n\nPermission required: `edit-team-member`',
    })
    .input(
      z.object({
        teamId: z
          .string()
          .meta({
            description:
              "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
          }),
        userId: z.string().meta({ description: 'The user ID to remove from the team.' }),
        rooms: z
          .array(z.string())
          .meta({ description: 'The rooms (IDs) from which the user should be removed.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1TeamsDelete: oc
    .route({
      method: 'POST',
      path: '/api/v1/teams.delete',
      tags: ['Teams'],
      summary: 'Delete a Team',
      description:
        "Removes a team. \n\nPermission required: `delete-team`\n\nThe deletion completes even if the team's main room no longer exists, for example after an interrupted deletion. In that case, the main room is skipped, the team is removed, and the team name becomes available again. You can retry an interrupted deletion with this endpoint.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Succeeds when the main room is missing. |\n| 3.13.0  | Added |",
    })
    .input(
      z.object({
        teamName: z
          .string()
          .meta({
            description:
              'Enter the team name. This parameter is required if `teamId` is not provided.',
          })
          .exactOptional(),
        teamId: z
          .string()
          .meta({
            description:
              'Enter the team ID. This parameter is required if `teamName` is not provided.',
          })
          .exactOptional(),
        roomsToRemove: z
          .array(z.string().meta({ examples: ['8dugqGhuRvCBLdZft'] }))
          .meta({ description: 'The room IDs to delete along with the team.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1TeamsAutocomplete: oc
    .route({
      method: 'GET',
      path: '/api/v1/teams.autocomplete',
      tags: ['Teams'],
      summary: 'Autocomplete Team',
      description: 'List the teams whose names match a given pattern.',
    })
    .input(z.object({ name: z.string() }))
    .output(
      z.object({
        teams: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              fname: z.string().exactOptional(),
              t: z.string().exactOptional(),
              teamId: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1TeamsConvertToChannel: oc
    .route({
      method: 'POST',
      path: '/api/v1/teams.convertToChannel',
      tags: ['Teams'],
      summary: 'Convert Team to Channel',
      description:
        "Convert a team to a channel. Permission required: `convert-team`\n\nThe team's main room loses its ABAC attributes in this operation. The removal is recorded in the ABAC audit log as an `abac.object.attributes.removed` event for the room, with `reason` `api` and `change` `all-deleted`. If the team room has attributes, you also need the `abac-management` and `manage-abac-admin-rooms` permissions or `edit-room-abac-attributes` in the team room. Otherwise the request fails with `error-abac-not-authorized-to-modify-room` before anything changes.\nRooms that leave the team keep their attributes.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Converting a team to a channel removes the team room's ABAC attributes. |",
    })
    .input(
      z.object({
        teamId: z
          .string()
          .meta({ description: 'The team ID that you want to convert to a channel.' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1TeamsAddRooms: oc
    .route({
      method: 'POST',
      path: '/api/v1/teams.addRooms',
      tags: ['Teams'],
      summary: 'Add Rooms to a Team',
      description:
        'Add existing rooms to a team.\n\nPermission required: `move-room-to-team`\n\nRooms moved into the team lose their ABAC attributes. Each removal is recorded in the ABAC audit log as an `abac.object.attributes.removed` event for the room, with `reason` `api` and `change` `all-deleted`. If a room has attributes, you also need the `abac-management` and `manage-abac-admin-rooms` permissions or `edit-room-abac-attributes` in that room. Otherwise the request fails with `error-abac-not-authorized-to-modify-room` before anything changes.\nIf you are not a member of a private room in `rooms`, the request fails with `invalid-room` and no room is moved, even with administrator permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Moving a room into a team removes its ABAC attributes. |',
    })
    .input(
      z.object({
        teamId: z
          .string()
          .meta({
            description:
              "Enter the team ID to which you want to add the rooms. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
          }),
        rooms: z
          .array(z.string())
          .meta({ description: 'The IDs of the rooms to be added to the team.' }),
      }),
    )
    .output(
      z.object({
        rooms: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              fname: z.string().exactOptional(),
              customFields: z.object({}).exactOptional(),
              description: z.string().exactOptional(),
              broadcast: z.boolean().exactOptional(),
              encrypted: z.boolean().exactOptional(),
              federated: z.boolean().exactOptional(),
              name: z.string().exactOptional(),
              t: z.string().exactOptional(),
              msgs: z.int().exactOptional(),
              usersCount: z.int().exactOptional(),
              u: z
                .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
                .exactOptional(),
              ts: z.string().exactOptional(),
              ro: z.boolean().exactOptional(),
              default: z.boolean().exactOptional(),
              sysMes: z.boolean().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              lm: z.string().exactOptional(),
              lastMessage: z
                .object({
                  _id: z.string().exactOptional(),
                  t: z.string().exactOptional(),
                  msg: z.string().exactOptional(),
                  groupable: z.boolean().exactOptional(),
                  blocks: z
                    .array(
                      z.object({
                        type: z.string().exactOptional(),
                        blockId: z.string().exactOptional(),
                        callId: z.string().exactOptional(),
                        appId: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  ts: z.string().exactOptional(),
                  u: z
                    .object({
                      _id: z.string().exactOptional(),
                      username: z.string().exactOptional(),
                      name: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  rid: z.string().exactOptional(),
                  _updatedAt: z.string().exactOptional(),
                  urls: z.array(z.object({})).exactOptional(),
                  mentions: z.array(z.object({})).exactOptional(),
                  channels: z.array(z.object({})).exactOptional(),
                })
                .exactOptional(),
              teamId: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1TeamsRemoveRoom: oc
    .route({
      method: 'POST',
      path: '/api/v1/teams.removeRoom',
      tags: ['Teams'],
      summary: 'Remove Room from the Team',
      description:
        'Removes a room from a team. \n\nPermissions required: `remove-team-channel`, `view-all-team-channels`',
    })
    .input(
      z.object({
        teamName: z
          .string()
          .meta({
            description:
              'Enter the team name. This parameter is required if `teamId` is not provided.',
            examples: ['team01'],
          })
          .exactOptional(),
        teamId: z
          .string()
          .meta({
            description:
              'Enter the team ID. This parameter is required if `teamName` is not provided.',
            examples: ['d8eiFT9fIwfs'],
          })
          .exactOptional(),
        roomId: z
          .string()
          .meta({
            description: 'The room ID to be removed from the team.',
            examples: ['8dugqGhuRvCBLdZft'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        room: z
          .object({
            _id: z.string().exactOptional(),
            fname: z.string().exactOptional(),
            customFields: z.object({}).exactOptional(),
            description: z.string().exactOptional(),
            broadcast: z.boolean().exactOptional(),
            encrypted: z.boolean().exactOptional(),
            federated: z.boolean().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            usersCount: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            default: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            lm: z.string().exactOptional(),
            lastMessage: z
              .object({
                _id: z.string().exactOptional(),
                t: z.string().exactOptional(),
                msg: z.string().exactOptional(),
                groupable: z.boolean().exactOptional(),
                blocks: z
                  .array(
                    z.object({
                      type: z.string().exactOptional(),
                      blockId: z.string().exactOptional(),
                      callId: z.string().exactOptional(),
                      appId: z.string().exactOptional(),
                    }),
                  )
                  .exactOptional(),
                ts: z.string().exactOptional(),
                u: z
                  .object({
                    _id: z.string().exactOptional(),
                    username: z.string().exactOptional(),
                    name: z.string().exactOptional(),
                  })
                  .exactOptional(),
                rid: z.string().exactOptional(),
                _updatedAt: z.string().exactOptional(),
                urls: z.array(z.object({})).exactOptional(),
                mentions: z.array(z.object({})).exactOptional(),
                channels: z.array(z.object({})).exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1TeamsUpdateRoom: oc
    .route({
      method: 'POST',
      path: '/api/v1/teams.updateRoom',
      tags: ['Teams'],
      summary: 'Update Room in a Team',
      description:
        'Updates a room from a team. \n\nPermissions required: `edit-team-channel`, `view-all-team-channels`',
    })
    .input(
      z.object({
        roomId: z.string().meta({ description: 'The room ID that you want to update.' }),
        isDefault: z
          .boolean()
          .meta({ description: 'Sets the room as auto-join (true) or not (false).' }),
      }),
    )
    .output(
      z.object({
        room: z
          .object({
            _id: z.string().exactOptional(),
            fname: z.string().exactOptional(),
            customFields: z.object({}).exactOptional(),
            description: z.string().exactOptional(),
            broadcast: z.boolean().exactOptional(),
            encrypted: z.boolean().exactOptional(),
            federated: z.boolean().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            usersCount: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            default: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            lm: z.string().exactOptional(),
            lastMessage: z
              .object({
                _id: z.string().exactOptional(),
                t: z.string().exactOptional(),
                msg: z.string().exactOptional(),
                groupable: z.boolean().exactOptional(),
                blocks: z
                  .array(
                    z.object({
                      type: z.string().exactOptional(),
                      blockId: z.string().exactOptional(),
                      callId: z.string().exactOptional(),
                      appId: z.string().exactOptional(),
                    }),
                  )
                  .exactOptional(),
                ts: z.string().exactOptional(),
                u: z
                  .object({
                    _id: z.string().exactOptional(),
                    username: z.string().exactOptional(),
                    name: z.string().exactOptional(),
                  })
                  .exactOptional(),
                rid: z.string().exactOptional(),
                _updatedAt: z.string().exactOptional(),
                urls: z.array(z.object({})).exactOptional(),
                mentions: z.array(z.object({})).exactOptional(),
                channels: z.array(z.object({})).exactOptional(),
              })
              .exactOptional(),
            teamId: z.string().exactOptional(),
            teamDefault: z.boolean().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1TeamsListRooms: oc
    .route({
      method: 'GET',
      path: '/api/v1/teams.listRooms',
      tags: ['Teams'],
      summary: 'List Rooms of a Team',
      description:
        'List all rooms in a team. Permissions required: `view-all-teams`, `view-all-team-channels`',
    })
    .input(
      z.object({
        teamId: z.string().exactOptional(),
        teamName: z.string().exactOptional(),
        type: z.string().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        rooms: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              fname: z.string().exactOptional(),
              customFields: z.object({}).exactOptional(),
              description: z.string().exactOptional(),
              broadcast: z.boolean().exactOptional(),
              encrypted: z.boolean().exactOptional(),
              federated: z.boolean().exactOptional(),
              name: z.string().exactOptional(),
              t: z.string().exactOptional(),
              msgs: z.int().exactOptional(),
              usersCount: z.int().exactOptional(),
              u: z
                .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
                .exactOptional(),
              ts: z.string().exactOptional(),
              ro: z.boolean().exactOptional(),
              default: z.boolean().exactOptional(),
              sysMes: z.boolean().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              lm: z.string().exactOptional(),
              lastMessage: z
                .object({
                  _id: z.string().exactOptional(),
                  t: z.string().exactOptional(),
                  msg: z.string().exactOptional(),
                  groupable: z.boolean().exactOptional(),
                  blocks: z
                    .array(
                      z.object({
                        type: z.string().exactOptional(),
                        blockId: z.string().exactOptional(),
                        callId: z.string().exactOptional(),
                        appId: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  ts: z.string().exactOptional(),
                  u: z
                    .object({
                      _id: z.string().exactOptional(),
                      username: z.string().exactOptional(),
                      name: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  rid: z.string().exactOptional(),
                  _updatedAt: z.string().exactOptional(),
                  urls: z.array(z.object({})).exactOptional(),
                  mentions: z.array(z.object({})).exactOptional(),
                  channels: z.array(z.object({})).exactOptional(),
                })
                .exactOptional(),
              teamId: z.string().exactOptional(),
              teamDefault: z.boolean().exactOptional(),
            }),
          )
          .exactOptional(),
        total: z.int().exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1TeamsListRoomsOfUser: oc
    .route({
      method: 'GET',
      path: '/api/v1/teams.listRoomsOfUser',
      tags: ['Teams'],
      summary: 'List User Rooms of a Team',
      description:
        "Lists only the team's rooms that a particular user has joined.\n\nPermissions required: `view-all-teams`, `view-all-team-channels`",
    })
    .input(
      z.object({
        teamName: z.string().exactOptional(),
        teamId: z.string().exactOptional(),
        userId: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        rooms: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              fname: z.string().exactOptional(),
              customFields: z.object({}).exactOptional(),
              description: z.string().exactOptional(),
              broadcast: z.boolean().exactOptional(),
              encrypted: z.boolean().exactOptional(),
              federated: z.boolean().exactOptional(),
              name: z.string().exactOptional(),
              t: z.string().exactOptional(),
              msgs: z.int().exactOptional(),
              usersCount: z.int().exactOptional(),
              u: z
                .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
                .exactOptional(),
              ts: z.string().exactOptional(),
              ro: z.boolean().exactOptional(),
              default: z.boolean().exactOptional(),
              sysMes: z.boolean().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              lm: z.string().exactOptional(),
              lastMessage: z
                .object({
                  _id: z.string().exactOptional(),
                  t: z.string().exactOptional(),
                  msg: z.string().exactOptional(),
                  groupable: z.boolean().exactOptional(),
                  blocks: z
                    .array(
                      z.object({
                        type: z.string().exactOptional(),
                        blockId: z.string().exactOptional(),
                        callId: z.string().exactOptional(),
                        appId: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  ts: z.string().exactOptional(),
                  u: z
                    .object({
                      _id: z.string().exactOptional(),
                      username: z.string().exactOptional(),
                      name: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  rid: z.string().exactOptional(),
                  _updatedAt: z.string().exactOptional(),
                  urls: z.array(z.object({})).exactOptional(),
                  mentions: z.array(z.object({})).exactOptional(),
                  channels: z.array(z.object({})).exactOptional(),
                })
                .exactOptional(),
              teamId: z.string().exactOptional(),
              teamDefault: z.boolean().exactOptional(),
              isLastOwner: z.boolean().exactOptional(),
            }),
          )
          .exactOptional(),
        total: z.int().exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1TeamsListChildren: oc
    .route({
      method: 'GET',
      path: '/api/v1/teams.listChildren',
      tags: ['Teams'],
      summary: 'List Rooms and Discussions of a Team',
      description:
        "Lists a particular team's public rooms, discussions, and the rooms (public/private) a user is part of from the team's main room.\nCurrently, this endpoint returns the discussions from the parent team rooms only; discussions from sub-channels are not returned.",
    })
    .input(
      z.object({
        teamName: z.string().exactOptional(),
        teamId: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        filter: z.string().exactOptional(),
        type: z.string().exactOptional(),
        roomId: z
          .string()
          .meta({ examples: ['66c82d78237405fc05fc1eef'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        total: z.int().exactOptional(),
        data: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              fname: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              topic: z.string().exactOptional(),
              broadcast: z.boolean().exactOptional(),
              encrypted: z.boolean().exactOptional(),
              name: z.string().exactOptional(),
              t: z.string().exactOptional(),
              msgs: z.int().exactOptional(),
              usersCount: z.int().exactOptional(),
              u: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
              ts: z.string().exactOptional(),
              ro: z.boolean().exactOptional(),
              default: z.boolean().exactOptional(),
              sysMes: z.boolean().exactOptional(),
              teamId: z.string().exactOptional(),
              teamMain: z.boolean().exactOptional(),
              lastMessage: z
                .object({
                  _id: z.string().exactOptional(),
                  rid: z.string().exactOptional(),
                  msg: z.string().exactOptional(),
                  ts: z.string().exactOptional(),
                  u: z
                    .object({
                      _id: z.string().exactOptional(),
                      username: z.string().exactOptional(),
                      name: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  _updatedAt: z.string().exactOptional(),
                  urls: z.array(z.object({})).exactOptional(),
                  mentions: z.array(z.object({})).exactOptional(),
                  channels: z.array(z.object({})).exactOptional(),
                  md: z
                    .array(
                      z.object({
                        type: z.string().exactOptional(),
                        value: z
                          .array(
                            z.object({
                              type: z.string().exactOptional(),
                              value: z.string().exactOptional(),
                            }),
                          )
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                })
                .exactOptional(),
              lm: z.string().exactOptional(),
              customFields: z.object({}).exactOptional(),
            }),
          )
          .exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1GroupsOnline: oc
    .route({
      method: 'GET',
      path: '/api/v1/groups.online',
      tags: ['Groups'],
      summary: 'Get Group Online Users',
      description:
        'Lists all online users of a particular group (private channel). You will not be able to view the users if you are not a member of this private channel, unless you have admin permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Made the `_id` parameter required. Returns `403` with `errorType: error-forbidden` instead of `400` when refused.       |\n| 0.52.0  | Added       |\n|7.0.0   | Replaced `query` parameter with `_id` parameter       |        ',
    })
    .input(z.object({ _id: z.string().meta({ examples: ['5HmCfpoB7jp2uibTC'] }) }))
    .output(
      z.object({
        online: z
          .array(
            z.object({ _id: z.string().exactOptional(), username: z.string().exactOptional() }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1GroupsGetIntegrations: oc
    .route({
      method: 'GET',
      path: '/api/v1/groups.getIntegrations',
      tags: ['Groups'],
      summary: 'Get Group Integrations',
      description:
        "Retrieves the integrations that the group/channel has. At least one of the following integration permissions is required:\n* `manage-incoming-integrations`\n* `manage-own-incoming-integrations`\n* `manage-outgoing-integrations`\n* `manage-own-outgoing-integrations`\n\nIt will return the integrations based on the user's permission. \n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Removed the `fields` and `query` parameters. Returns `403` with `errorType: error-forbidden` instead of `400` when refused.       |\n| 1.1.0  | Separate permissions in incoming and outgoing. |\n| 0.49.0 | Added                                          |",
    })
    .input(
      z.object({
        roomId: z.string().meta({ examples: ['6731de043b74d3c57d334d0c'] }),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        integrations: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              enabled: z.boolean().exactOptional(),
              username: z.string().exactOptional(),
              alias: z.string().exactOptional(),
              avatar: z.string().exactOptional(),
              name: z.string().exactOptional(),
              triggerWords: z.array(z.string()).exactOptional(),
              urls: z.array(z.string()).exactOptional(),
              token: z.string().exactOptional(),
              script: z.string().exactOptional(),
              scriptEnabled: z.boolean().exactOptional(),
              impersonateUser: z.boolean().exactOptional(),
              scriptCompiled: z.string().exactOptional(),
              scriptError: z.string().exactOptional(),
              type: z.string().exactOptional(),
              userId: z.string().exactOptional(),
              channel: z.array(z.string()).exactOptional(),
              _createdAt: z.string().exactOptional(),
              _createdBy: z
                .object({ username: z.string().exactOptional(), _id: z.string().exactOptional() })
                .exactOptional(),
              _updatedAt: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1GroupsAddAll: oc
    .route({
      method: 'POST',
      path: '/api/v1/groups.addAll',
      tags: ['Groups'],
      summary: 'Add All Users to Group',
      description:
        'Add all workspace users to the private channel. You can do this if you are a member of the private channel or have admin permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.55.0  | Added       |',
    })
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "Enter the group ID. Alternatively, you can enter the name using the `roomName` query parameter. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          }),
        activeUsersOnly: z
          .boolean()
          .meta({ description: 'Add only active users to the room.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        channel: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            usernames: z.array(z.string()).exactOptional(),
            msgs: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1GroupsAddLeader: oc
    .route({
      method: 'POST',
      path: '/api/v1/groups.addLeader',
      tags: ['Groups'],
      summary: 'Add Group Leader',
      description:
        "Assign the `leader` role to a user in a private channel. Learn more about roles from the <a href='https://docs.rocket.chat/docs/roles-in-rocketchat' target='_blank'>Roles in Rocket.Chat</a> document.\n\nPermission required:  `set-leader` \n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.58.0  | Added.      |",
    })
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description: "The groups's (private channel) ID.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        userId: z.string().meta({ description: "The user's ID.", examples: ['oCHkav5Zf6vmpu2W2'] }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1GroupsAddModerator: oc
    .route({
      method: 'POST',
      path: '/api/v1/groups.addModerator',
      tags: ['Groups'],
      summary: 'Add Group Moderator',
      description:
        "Assign the `moderator` role to a user in a private channel. Learn more about roles from the <a href='https://docs.rocket.chat/docs/roles-in-rocketchat' target='_blank'>Roles in Rocket.Chat</a> document.\n\nPermission required: `set-moderator`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.49.4  | Added.      |",
    })
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description: "The groups's (private channel) ID.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        userId: z.string().meta({ description: "The user's ID.", examples: ['nSYqWzZ4GsKTX4dyK'] }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1GroupsAddOwner: oc
    .route({
      method: 'POST',
      path: '/api/v1/groups.addOwner',
      tags: ['Groups'],
      summary: 'Add Group Owner',
      description:
        "Assign `owner` role for a user in the current private channel. Learn more about roles from the <a href='https://docs.rocket.chat/docs/roles-in-rocketchat' target='_blank'>Roles in Rocket.Chat</a> document.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.49.4  | Added.      |",
    })
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description: "Enter the group's (private channel) ID.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        userId: z
          .string()
          .meta({ description: "Enter the user's ID.", examples: ['nSYqWzZ4GsKTX4dyK'] }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1GroupsArchive: oc
    .route({
      method: 'POST',
      path: '/api/v1/groups.archive',
      tags: ['Groups'],
      summary: 'Archive a Group',
      description:
        'Archive a private channel. You need the `archive-room` permission.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n| 0.48.0  | Added       |',
    })
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The group ID that you want to archive. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1GroupsClose: oc
    .route({
      method: 'POST',
      path: '/api/v1/groups.close',
      tags: ['Groups'],
      summary: 'Close Group',
      description:
        "Hides the private channel from the list of channels in the workspace sidebar, only if you're part of the group. It will reappear when someone sends a new message. You can search for hidden channels using the workspace **Directory**.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.48.0  | Added       |",
    })
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The group ID that you want to close. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1GroupsCounters: oc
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
      z.object({
        roomId: z.string().exactOptional(),
        roomName: z.string().exactOptional(),
        userId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        joined: z.boolean().exactOptional(),
        members: z.int().exactOptional(),
        unreads: z.int().exactOptional(),
        unreadsFrom: z.string().exactOptional(),
        msgs: z.int().exactOptional(),
        latest: z.string().exactOptional(),
        userMentions: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1GroupsCreate: oc
    .route({
      method: 'POST',
      path: '/api/v1/groups.create',
      tags: ['Groups'],
      summary: 'Create Group',
      description:
        "Create a new private channel, optionally including specified users. Refer to the <a href='https://docs.rocket.chat/docs/channels' target='_blank'>Channels</a> documents for information on the available room options.\n\nThe following permissions are required:\n* `create-p`: This permission is required to create a private channel.\n* `create-team-group`: This permission is required if you want to create a private channel from an existing team.\n* `create-abac-managed-room`: This permission is required if you send `abacAttributes`.\n\nWhile **Enforce ABAC across all workspace rooms** is on, new private channels must be ABAC-managed and carry every attribute listed in **Attributes required in all ABAC rooms**.\n\n### Changelog\n| Version | Description                                                                                 |\n| ------- | ------------------------------------------------------------------------------------------- |\n| 9.0.0   | Added the `extraData.xmppFederated` parameter.                                              |\n| 9.0.0   | Added the `abacAttributes` parameter and the `skippedMembers` response field.               |\n| 8.8.0   | Added support for enforcing end-to-end encryption when creating private rooms.             |\n| 6.4.1   | Added `excludeSelf` param                                                                   |\n| 0.35.0  | Added                                                                                       |",
    })
    .input(
      z.object({
        name: z
          .string()
          .meta({ description: 'The name of the new private group.', examples: ['groupname'] }),
        readOnly: z
          .boolean()
          .meta({
            description:
              'Set if the private channel is read-only or not. The default value is false.',
            examples: [false],
          })
          .exactOptional(),
        members: z
          .array(z.string().meta({ examples: ['rocket.cat'] }))
          .meta({ description: 'The users to add to the private channel when it is created.' })
          .exactOptional(),
        excludeSelf: z
          .boolean()
          .meta({
            description:
              'If set to true, the user calling the endpoint is not added as a member of the private channel. The default value is false.',
            examples: [false],
          })
          .exactOptional(),
        customFields: z
          .object({})
          .meta({
            description:
              'You add custom fields for private rooms using this parameter. Enter the key and value that you want to associate with this room. For example, `{ "company": "sell-and-more" }`. The custom fields are not displayed in the workspace UI.',
          })
          .exactOptional(),
        abacAttributes: z
          .record(z.string(), z.array(z.string()))
          .meta({
            description:
              'Optional. Creates the private channel as an ABAC-managed room with these attributes. Map of attribute keys to the values to assign, for example `{ "clearance": ["secret"] }`. Keys and values can contain letters, digits, `_` and `-`. Use 1 to 10 keys, each with 1 to 10 unique values.\nRequires ABAC to be enabled and the `create-abac-managed-room` permission. You can only assign values returned by `GET /api/v1/abac/attributes.listAssignable`. You must meet the attributes yourself; otherwise the request fails with `error-abac-creator-not-admitted` and no room is created. A value outside the values you are offered returns `error-abac-invalid-attributes`. Members who do not meet the attributes are not added and are listed in `skippedMembers`.',
            examples: [{ clearance: ['secret'] }],
          })
          .exactOptional(),
        extraData: z
          .object({
            broadcast: z
              .boolean()
              .meta({
                description: 'Whether the group should be a broadcast group. False by default.',
              })
              .exactOptional(),
            encrypted: z
              .boolean()
              .meta({
                description:
                  'Whether the private room should use end-to-end encryption. When **Force end-to-end encryption on private rooms** is enabled, omit this field or set it to `true`. Setting it to `false` returns the `error-encrypted-private-rooms-enforced` error. Federated private rooms are exempt from this policy.',
              })
              .exactOptional(),
            teamId: z
              .string()
              .meta({
                description:
                  'Enter the team ID for which you want to create a group. You will get an error if the team does not exist.',
              })
              .exactOptional(),
            xmppFederated: z
              .boolean()
              .meta({
                description:
                  "Set to `true` to create the private channel as an XMPP federated room that users on remote XMPP servers can join. Its XMPP address is built from the private channel name, the MUC subdomain, and the domain set for the native XMPP server.\nThe native XMPP server must be enabled with a valid domain. Otherwise, the request fails with `error-xmpp-federation-disabled`. You can't combine it with `federated`, `encrypted`, `broadcast`, or `readOnly`; the request fails with `error-xmpp-room-options-not-allowed`. With `abacAttributes`, the request fails with `error-abac-federated-room-attributes`.\nThe created private channel is returned with an `xmppFederation` object that holds its XMPP address in `muc`.",
                examples: [true],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Enter the following details for the object:\n\nNote: For more information, see <a href="https://docs.rocket.chat/docs/channels" target="_blank">Channels</a>.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        group: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            usersCount: z.int().exactOptional(),
            abacAttributes: z
              .array(
                z.object({
                  key: z.string().exactOptional(),
                  values: z.array(z.string()).exactOptional(),
                }),
              )
              .meta({
                description:
                  "The room's ABAC attributes. Returned when the private channel was created with `abacAttributes`.",
              })
              .exactOptional(),
            xmppFederation: XmppFederationSchema.exactOptional(),
          })
          .exactOptional(),
        skippedMembers: z
          .array(z.string())
          .meta({
            description:
              "Usernames of the requested members who were not added because they do not meet the room's ABAC attributes. Returned only when `abacAttributes` was sent and at least one member was skipped.",
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1GroupsDelete: oc
    .route({
      method: 'POST',
      path: '/api/v1/groups.delete',
      tags: ['Groups'],
      summary: 'Delete Group',
      description:
        'Delete a private room.\n\nThe following permissions are required: \n* `delete-p`: To delete a private channel.\n* `delete-team-group`: To delete a private channel that is part of a team.\n\n### Changelog\n| Version | Description              |\n| ------- | ------------------------ |\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n| 0.71.0  | Removed `group` property |\n| 0.49.0  | Added                    |',
    })
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "Enter the room ID. This parameter is required if no `roomName` is provided. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          })
          .exactOptional(),
        roomName: z
          .string()
          .meta({
            description:
              'Enter the room name. This parameter is required if no `roomId` is provided.',
            examples: ['private-abc'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1GroupsHistory: oc
    .route({
      method: 'GET',
      path: '/api/v1/groups.history',
      tags: ['Groups'],
      summary: 'Get Group History',
      description:
        'Retrieves the messages from a private channel you belong to.\n\n### Changelog\n| Version | Description             |\n| ------- | ----------------------- |\n| 0.75.0  | Added `offset` property |\n| 0.48.0  | Added                   |',
    })
    .input(
      z.object({
        roomId: z.string(),
        latest: z.string().exactOptional(),
        oldest: z.string().exactOptional(),
        inclusive: z.stringbool().exactOptional(),
        unreads: z.stringbool().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        messages: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              msg: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              u: z
                .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
                .exactOptional(),
              _updatedAt: z.string().exactOptional(),
              t: z.string().exactOptional(),
              groupable: z.boolean().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1GroupsInfo: oc
    .route({
      method: 'GET',
      path: '/api/v1/groups.info',
      tags: ['Groups'],
      summary: 'Get Group Information',
      description:
        'Retrieves the information about a private channel you belong to.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.48.0  | Added       |',
    })
    .input(z.object({ roomId: z.string().exactOptional(), roomName: z.string().exactOptional() }))
    .output(
      z.object({
        group: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            fname: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            usersCount: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            customFields: z.object({}).exactOptional(),
            broadcast: z.boolean().exactOptional(),
            encrypted: z.boolean().exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            default: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1GroupsInvite: oc
    .route({
      method: 'POST',
      path: '/api/v1/groups.invite',
      tags: ['Groups'],
      summary: 'Invite Users to Group',
      description:
        'Invite one user or bulk users to a private channel. Any of the following permissions are required:\n* `add-user-to-joined-room`: This permission is required if you want to add users to the channel that you have joined.\n* `add-user-to-any-p-room`: This permission is required to add users to any private channel.\n\nYou can identify the group by `roomId` or `roomName`, and the user(s) by `userId`, `username`, `userIds`, or `usernames`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n| 0.48.0  | Added       |',
    })
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The group ID. This parameter is required if no `roomName` is provided. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          })
          .exactOptional(),
        roomName: z
          .string()
          .meta({
            description: 'The group name. This parameter is required if no `roomId` is provided.',
            examples: ['private-abc'],
          })
          .exactOptional(),
        userId: z
          .string()
          .meta({
            description:
              'The ID of the user to be invited. This parameter is required if no `username`, `userIds`, or `usernames` is provided.',
            examples: ['nSYqWzZ4GsKTX4dyK'],
          })
          .exactOptional(),
        username: z
          .string()
          .meta({
            description:
              'The username of the user to be invited. This parameter is required if no `userId`, `userIds`, or `usernames` is provided.',
            examples: ['john.doe'],
          })
          .exactOptional(),
        userIds: z
          .array(z.string())
          .meta({
            description:
              'An array of user IDs to invite. This parameter is required if no `userId`, `username`, or `usernames` is provided.',
            examples: [['nSYqWzZ4GsKTX4dyK', 'SYqWzZ4Gsasdfgh']],
          })
          .exactOptional(),
        usernames: z
          .array(z.string())
          .meta({
            description:
              'An array of usernames to invite. This parameter is required if no `userId`, `username`, or `userIds` is provided.',
            examples: [['john.doe', 'jane.doe']],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        group: z
          .object({
            _id: z.string().exactOptional(),
            ts: z.string().exactOptional(),
            t: z.string().exactOptional(),
            name: z.string().exactOptional(),
            usernames: z.array(z.string()).exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            msgs: z.int().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            lm: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1GroupsKick: oc
    .route({
      method: 'POST',
      path: '/api/v1/groups.kick',
      tags: ['Groups'],
      summary: 'Remove User from Group',
      description:
        'Remove a user from the private group/channel. Permission required: `kick-user-from-any-p-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n| 0.48.0  | Added       |',
    })
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description: 'Enter the private room ID from which you want to remove the user.',
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        userId: z
          .string()
          .meta({
            description: 'Enter the user ID that you want to remove.',
            examples: ['nSYqWzZ4GsKTX4dyK'],
          }),
      }),
    )
    .output(
      z.object({
        group: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            usernames: z.array(z.string()).exactOptional(),
            msgs: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1GroupsLeave: oc
    .route({
      method: 'POST',
      path: '/api/v1/groups.leave',
      tags: ['Groups'],
      summary: 'Leave Group',
      description:
        'Leave a private channel. Leave a private channel. If a group owner is leaving, they must set another owner before leaving the group. Permission required: `leave-p`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.48.0  | Added       |',
    })
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description: 'The group ID that you want to leave.',
            examples: ['ByehQjC44FwMeiLbX'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        group: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            usernames: z.array(z.string()).exactOptional(),
            msgs: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1GroupsListAll: oc
    .route({
      method: 'GET',
      path: '/api/v1/groups.listAll',
      tags: ['Groups'],
      summary: 'Get List of User Groups',
      description:
        "Lists all the private groups/channels of the workspace.\n\nPermission required: `view-room-administration`\n\n### Changelog\n| Version | Description                    |\n| ------- | ------------------------------ |\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 0.62.0  | Add 'query' parameter support. |\n| 0.59.0  | Added                          |",
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        groups: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              fname: z.string().exactOptional(),
              t: z.string().exactOptional(),
              msgs: z.int().exactOptional(),
              u: z
                .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
                .exactOptional(),
              customFields: z.object({ companyId: z.string().exactOptional() }).exactOptional(),
              ts: z.string().exactOptional(),
              ro: z.boolean().exactOptional(),
              sysMes: z.boolean().exactOptional(),
              _updatedAt: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1GroupsList: oc
    .route({
      method: 'GET',
      path: '/api/v1/groups.list',
      tags: ['Groups'],
      summary: 'Get Groups',
      description:
        'Lists all the private channels you are a member of.\n\n### Changelog\n| Version | Description                                  |\n| ------- | -------------------------------------------- |\n| 0.67.0  | Removed `query` parameter support.           |\n| 0.62.0  | Add `query` parameter support.               |\n| 0.49.0  | Count and offset query parameters supported. |\n| 0.33.0  | Added                                        |',
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        groups: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              t: z.string().exactOptional(),
              msgs: z.int().exactOptional(),
              u: z
                .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
                .exactOptional(),
              ts: z.string().exactOptional(),
              ro: z.boolean().exactOptional(),
              sysMes: z.boolean().exactOptional(),
              _updatedAt: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1GroupsMembers: oc
    .route({
      method: 'GET',
      path: '/api/v1/groups.members',
      tags: ['Groups'],
      summary: 'List Group Members',
      description:
        'Lists the members of a private group. \n\nPermission required if the room is broadcast.: `view-broadcast-member-list`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.59.0  | Added       |',
    })
    .input(
      z.object({
        roomId: z.string().exactOptional(),
        roomName: z.string().exactOptional(),
        sort: z.any().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        members: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              status: z.string().exactOptional(),
              name: z.string().exactOptional(),
              utcOffset: z.int().exactOptional(),
              username: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1GroupsMessages: oc
    .route({
      method: 'GET',
      path: '/api/v1/groups.messages',
      tags: ['Groups'],
      summary: 'Get Group Messages',
      description:
        'Lists all the messages in a private channel. \n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Removed the `query` parameter.       |\n| 7.0.0  | Added `mentionIds`, `starredIds`, `pinned` query parameters.|\n| 0.59.0  | Added       |',
    })
    .input(
      z.object({
        roomId: z.string().exactOptional(),
        roomName: z.string().exactOptional(),
        sort: z.any().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        mentionIds: z.string().exactOptional(),
        starredIds: z.string().exactOptional(),
        pinned: z.stringbool().exactOptional(),
      }),
    )
    .output(
      z.object({
        messages: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              msg: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              u: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
              _updatedAt: z.string().exactOptional(),
              reactions: z
                .object({
                  ':frowning2:': z
                    .object({ usernames: z.array(z.string()).exactOptional() })
                    .exactOptional(),
                })
                .exactOptional(),
              mentions: z.array(z.object({})).exactOptional(),
              channels: z.array(z.object({})).exactOptional(),
              starred: z.object({ _id: z.string().exactOptional() }).exactOptional(),
              t: z.string().exactOptional(),
              groupable: z.boolean().exactOptional(),
              attachments: z.array(AttachmentSchema).exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1GroupsModerators: oc
    .route({
      method: 'GET',
      path: '/api/v1/groups.moderators',
      tags: ['Groups'],
      summary: 'Get Group Moderators',
      description:
        'Lists the moderators of a private channel.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.70.0  | Added       |',
    })
    .input(z.object({ roomId: z.string().exactOptional(), roomName: z.string().exactOptional() }))
    .output(
      z.object({
        moderators: z.array(z.object({})).exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1GroupsOpen: oc
    .route({
      method: 'POST',
      path: '/api/v1/groups.open',
      tags: ['Groups'],
      summary: 'Add Group to List',
      description:
        "Use this endpoint to add the private group/channel back to the list of rooms in the workspace sidebar, if you have used the <a href='https://developer.rocket.chat/apidocs/close-group' target='_blank'>groups.close</a> endpoint to remove the channel from the sidebar.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.48.0  | Added       |",
    })
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              'The room ID that you want to add to the sidebar. Alternatively, you can use the `roomName` parameter and enter the room name, instead of the ID.',
            examples: ['ByehQjC44FwMeiLbX'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1GroupsRemoveLeader: oc
    .route({
      method: 'POST',
      path: '/api/v1/groups.removeLeader',
      tags: ['Groups'],
      summary: 'Remove Group Leader',
      description:
        'Remove the `leader` role from a user in a private channel. \n\nPermission required: `set-leader`\n\n\n### Changelog\n\n| Version | Description |\n| ------- | ----------- |\n| 0.58.0  | Added       |',
    })
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        userId: z.string().meta({ description: 'The user ID.', examples: ['oCHkav5Zf6vmpu2W2'] }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1GroupsRemoveModerator: oc
    .route({
      method: 'POST',
      path: '/api/v1/groups.removeModerator',
      tags: ['Groups'],
      summary: 'Remove Group Moderator',
      description:
        'Remove the `moderator` role from a user in a private channel. \n\nPermission required: `set-moderator`\n\n### Changelog\n\n| Version | Description |\n| ------- | ----------- |\n| 0.49.4  | Added       |',
    })
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        userId: z
          .string()
          .meta({
            description:
              'The ID of the user to be removed from moderator role. Alternatively, you can use the `userName` parameter and enter the username, instead of the ID.',
            examples: ['oCHkav5Zf6vmpu2W2'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1GroupsRemoveOwner: oc
    .route({
      method: 'POST',
      path: '/api/v1/groups.removeOwner',
      tags: ['Groups'],
      summary: 'Remove Group Owner',
      description:
        'Remove the `owner` role from a user in a private channel. \n\nPermission required: `set-owner` \n\n### Changelog\n\n| Version | Description |\n| ------- | ----------- |\n| 0.49.4  | Added       |\n',
    })
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        userId: z
          .string()
          .meta({
            description: 'The ID of the user to be removed as owner ',
            examples: ['oCHkav5Zf6vmpu2W2'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1GroupsRename: oc
    .route({
      method: 'POST',
      path: '/api/v1/groups.rename',
      tags: ['Groups'],
      summary: 'Rename Group',
      description:
        'Rename a private channel. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.48.0  | Added       |',
    })
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The private group's ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        name: z
          .string()
          .meta({
            description:
              'The new name of the private group. It can not be the same as another or the existing name.',
            examples: ['newname'],
          }),
      }),
    )
    .output(
      z.object({
        group: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            usernames: z.array(z.string()).exactOptional(),
            msgs: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1GroupsSetAnnouncement: oc
    .route({
      method: 'POST',
      path: '/api/v1/groups.setAnnouncement',
      tags: ['Groups'],
      summary: 'Set Group Announcement',
      description:
        'Set the private channel announcement. Announcements are displayed at the top of the rooms, under the header.\nPermission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.70.0  | Added       |',
    })
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        announcement: z
          .string()
          .meta({
            description: 'The announcement to set for the private group.',
            examples: ['Test announcement'],
          }),
      }),
    )
    .output(
      z.object({ announcement: z.string().exactOptional(), success: z.boolean().exactOptional() }),
    ),
  postApiV1GroupsSetCustomFields: oc
    .route({
      method: 'POST',
      path: '/api/v1/groups.setCustomFields',
      tags: ['Groups'],
      summary: 'Set Group Custom Fields',
      description:
        'Set custom fields for the private channel. These custom fields are not displayed on the workspace UI.\nPermission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.62.0  | Added       |',
    })
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The private group's ID. Alternatively, use the `roomName` parameter and provide the room's name as the value. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['euzoT67Gx6nXcn66M'],
          }),
        customFields: z
          .object({})
          .meta({ description: 'The custom fields to set for the private group.' }),
      }),
    )
    .output(
      z.object({
        group: z
          .object({
            _id: z.string().exactOptional(),
            fname: z.string().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            usersCount: z.int().exactOptional(),
            u: z
              .object({
                _id: z.string().exactOptional(),
                username: z.string().exactOptional(),
                name: z.string().exactOptional(),
              })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            sidepanel: z.object({ items: z.array(z.string()).exactOptional() }).exactOptional(),
            teamId: z.string().exactOptional(),
            teamMain: z.boolean().exactOptional(),
            rolePrioritiesCreated: z.int().exactOptional(),
            lastMessage: z
              .object({
                _id: z.string().exactOptional(),
                rid: z.string().exactOptional(),
                msg: z.string().exactOptional(),
                ts: z.string().exactOptional(),
                u: z
                  .object({
                    _id: z.string().exactOptional(),
                    username: z.string().exactOptional(),
                    name: z.string().exactOptional(),
                  })
                  .exactOptional(),
                _updatedAt: z.string().exactOptional(),
                urls: z.array(z.object({})).exactOptional(),
                mentions: z.array(z.object({})).exactOptional(),
                channels: z.array(z.object({})).exactOptional(),
                md: z
                  .array(
                    z.object({
                      type: z.string().exactOptional(),
                      value: z
                        .array(
                          z.object({
                            type: z.string().exactOptional(),
                            value: z.string().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            lm: z.string().exactOptional(),
            encrypted: z.boolean().exactOptional(),
            e2eKeyId: z.string().exactOptional(),
            retention: z
              .object({
                enabled: z.boolean().exactOptional(),
                overrideGlobal: z.boolean().exactOptional(),
              })
              .exactOptional(),
            announcement: z.string().exactOptional(),
            announcementDetails: z.string().exactOptional(),
            customFields: z.object({ company: z.string().exactOptional() }).exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1GroupsSetDescription: oc
    .route({
      method: 'POST',
      path: '/api/v1/groups.setDescription',
      tags: ['Groups'],
      summary: 'Set Group Description',
      description:
        'Set the description for the private channel. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.48.0  | Added       |',
    })
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        description: z
          .string()
          .meta({
            description: 'Enter a description for the private channel.',
            examples: ['Test description'],
          }),
      }),
    )
    .output(
      z.object({ description: z.string().exactOptional(), success: z.boolean().exactOptional() }),
    ),
  postApiV1GroupsSetPurpose: oc
    .route({
      method: 'POST',
      path: '/api/v1/groups.setPurpose',
      tags: ['Groups'],
      summary: 'Set Group Purpose',
      description:
        '(Obsolete) Sets the description for the group/channel (the same as `groups.setDescription`).\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.48.0  | Added       |',
    })
    .input(
      z.object({
        roomId: z.string().meta({ description: 'The private group ID.' }),
        purpose: z.string().meta({ description: 'The group purpose' }),
      }),
    )
    .output(
      z.object({ purpose: z.string().exactOptional(), success: z.boolean().exactOptional() }),
    ),
  postApiV1GroupsSetReadOnly: oc
    .route({
      method: 'POST',
      path: '/api/v1/groups.setReadOnly',
      tags: ['Groups'],
      summary: 'Set Group as Read Only',
      description:
        "Set or unset a private channel as <a href='https://docs.rocket.chat/docs/channels#readonly-channels' target='_blank'>read-only</a>. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.49.0  | Added       |",
    })
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMei5LbX'],
          }),
        readOnly: z
          .boolean()
          .meta({
            description: 'Boolean to represent the group read-only status',
            examples: [true],
          }),
      }),
    )
    .output(
      z.object({
        group: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            usernames: z.array(z.string()).exactOptional(),
            joinCodeRequired: z.boolean().exactOptional(),
            muted: z.array(z.object({})).exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1GroupsSetTopic: oc
    .route({
      method: 'POST',
      path: '/api/v1/groups.setTopic',
      tags: ['Groups'],
      summary: 'Set Group Topic',
      description:
        'Sets the topic for the private channel. The topic is displayed next to the room name in the header. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.48.0  | Added       |',
    })
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        topic: z
          .string()
          .meta({ description: "Enter the group's topic.", examples: ['QA discussions'] }),
      }),
    )
    .output(z.object({ topic: z.string().exactOptional(), success: z.boolean().exactOptional() })),
  postApiV1GroupsSetType: oc
    .route({
      method: 'POST',
      path: '/api/v1/groups.setType',
      tags: ['Groups'],
      summary: 'Set Group Type',
      description:
        "Set the room type. The group type can be either `c` (public) or `p` (private). Any of the following permissions are required:\n* `create-c`: This permission is required if you are changing a private channel to a public channel.\n* `create-p`: This permission is required if you are changing a public channel to a private room.\n* `create-team-channel`: This permission is required if you are changing a team's private channel to a public channel.\n* `create-team-group`: This permission is required if you are changing a team's public channel to a private room.\n\nFor ABAC-managed private rooms, changing the type from `p` to `c` is rejected with `error-action-not-allowed`.\nWhen the type changes to `c` (public) and the group has ABAC attributes, all ABAC attributes on the group are cleared as part of the conversion.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.5.0   | Added ABAC behavior for `p` -> `c`: ABAC-managed private rooms are rejected, and successful conversions to public clear group ABAC attributes. |\n| 0.49.0  | Added       |",
    })
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          }),
        type: z.string().meta({ description: 'Enter the group type.' }),
      }),
    )
    .output(
      z.object({
        group: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            sysMes: z.boolean().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            usernames: z.array(z.string()).exactOptional(),
            joinCodeRequired: z.boolean().exactOptional(),
            muted: z.array(z.object({})).exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1GroupsUnarchive: oc
    .route({
      method: 'POST',
      path: '/api/v1/groups.unarchive',
      tags: ['Groups'],
      summary: 'Unarchive Group',
      description:
        'Unarchive a private channel. Permission required: `unarchive-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.48.0  | Added       |',
    })
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description: 'The room ID that you want to unarchive.',
            examples: ['ByehQjC44FwMeiLbX'],
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1GroupsFiles: oc
    .route({
      method: 'GET',
      path: '/api/v1/groups.files',
      tags: ['Groups'],
      summary: 'Get Group Files',
      description:
        'Get all media files shared in a private channel.  \n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 0.64.0  | Change userId to user object in response       |\n| 0.59.0  | Added                                          |',
    })
    .input(
      z.object({
        roomName: z.string().exactOptional(),
        roomId: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        typeGroup: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        files: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              size: z.int().exactOptional(),
              type: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              description: z.string().exactOptional(),
              store: z.string().exactOptional(),
              complete: z.boolean().exactOptional(),
              uploading: z.boolean().exactOptional(),
              extension: z.string().exactOptional(),
              progress: z.int().exactOptional(),
              user: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
              _updatedAt: z.string().exactOptional(),
              instanceId: z.string().exactOptional(),
              etag: z.string().exactOptional(),
              path: z.string().exactOptional(),
              token: z.string().exactOptional(),
              uploadedAt: z.string().exactOptional(),
              url: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1GroupsSetEncrypted: oc
    .route({
      method: 'POST',
      path: '/api/v1/groups.setEncrypted',
      tags: ['Groups'],
      summary: 'Set Group as Encrypted',
      description:
        "Set a private channel as encrypted. Learn about <a href='https://docs.rocket.chat/v1/docs/end-to-end-encryption-user-guide' target='_blank'>end-to-end encryption here</a>. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 3.13.0  | Added       |",
    })
    .input(
      z.object({
        encrypted: z.boolean().meta({ description: 'Whether or not to encrypt the room.' }),
        roomId: z
          .string()
          .meta({
            description:
              'The group ID. Alternatively, use the `roomName` parameter and enter the group name.',
          }),
      }),
    )
    .output(
      z.object({
        group: z
          .object({
            _id: z.string().exactOptional(),
            fname: z.string().exactOptional(),
            description: z.string().exactOptional(),
            broadcast: z.boolean().exactOptional(),
            encrypted: z.boolean().exactOptional(),
            teamMain: z.boolean().exactOptional(),
            name: z.string().exactOptional(),
            t: z.string().exactOptional(),
            msgs: z.int().exactOptional(),
            usersCount: z.int().exactOptional(),
            u: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            ts: z.string().exactOptional(),
            ro: z.boolean().exactOptional(),
            teamId: z.string().exactOptional(),
            _updatedAt: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1GroupsConvertToTeam: oc
    .route({
      method: 'POST',
      path: '/api/v1/groups.convertToTeam',
      tags: ['Groups'],
      summary: 'Convert a Group to Team',
      description:
        'Convert a private channel to a team. Permissions required: `create-team`, `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 3.13.0  | Added       |',
    })
    .input(
      z.object({
        roomId: z
          .string()
          .meta({
            description: 'Enter the private channel that you want to convert to a private team.',
            examples: ['JZ8Y2dLfYhsg323Rf'],
          }),
      }),
    )
    .output(
      z.object({
        team: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            type: z.int().exactOptional(),
            createdAt: z.string().exactOptional(),
            createdBy: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
            _updatedAt: z.string().exactOptional(),
            roomId: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1GroupsRoles: oc
    .route({
      method: 'GET',
      path: '/api/v1/groups.roles',
      tags: ['Groups'],
      summary: 'List Group Roles',
      description:
        'List all the roles of users in the private channel.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.65.0  | Added       |',
    })
    .input(z.object({ roomId: z.string().meta({ examples: ['67ade8ef57422a89b02e2ce3'] }) }))
    .output(
      z.object({
        roles: z
          .array(
            z.object({
              rid: z.string().exactOptional(),
              u: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
              roles: z.array(z.string()).exactOptional(),
              _id: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1Directory: oc
    .route({
      method: 'GET',
      path: '/api/v1/directory',
      tags: ['Directory'],
      summary: 'Directory',
      description:
        'Search workspace directory for users, channels and teams. \n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Removed the `query` parameter.       |\n| 8.9.0   | Changed the rate limit to 100 requests every 100 seconds per client IP addres. |\n| 7.0.0   | Added `type`, `workspace` and `text` query parameters |\n| 1.0.0   | Added workspace query param |\n| 0.65.0  | Added Pagination fields: count, total, offset |\n| 0.64.0  | Added |',
    })
    .input(
      z.object({
        text: z.string().exactOptional(),
        type: z.string().exactOptional(),
        workspace: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              createdAt: z.string().exactOptional(),
              emails: z
                .array(
                  z.object({
                    address: z.string().exactOptional(),
                    verified: z.boolean().exactOptional(),
                  }),
                )
                .exactOptional(),
              name: z.string().exactOptional(),
              username: z.string().exactOptional(),
              avatarETag: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1RoomsOpen: oc
    .route({
      method: 'POST',
      path: '/api/v1/rooms.open',
      tags: ['Rooms'],
      summary: 'Open a Room',
      description:
        'Marks a room as "open" for the user, i.e. removes it from the\nuser\'s list of hidden rooms and puts it back in the sidebar.',
    })
    .input(z.object({ roomId: z.string().meta({ description: 'The ID of the room to open.' }) }))
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1RoomsHide: oc
    .route({
      method: 'POST',
      path: '/api/v1/rooms.hide',
      tags: ['Rooms'],
      summary: 'Hide Room',
      description:
        'Hide rooms without restrictions based on type. You can only hide a room if you have access to it.\n\n### Changelog\n\n| Version | Description                          |\n| ------- | ------------------------------------ |\n|9.0.0   | Returns `403` instead of `401` when the caller is not authorized.       |\n| 7.4.0   | Added                                |\n',
    })
    .input(z.object({ roomId: z.string().exactOptional() }))
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1FindOrCreateInvite: oc
    .route({
      method: 'POST',
      path: '/api/v1/findOrCreateInvite',
      tags: ['Room Invites'],
      summary: 'Find or Create Invite',
      description:
        'Creates or return an existing invite with the specified parameters. \n\n<a href="https://docs.rocket.chat/docs/permissions" target="_blank">Permission</a> required: `create-invite-links`',
    })
    .input(
      z.object({
        rid: z.string().meta({ description: 'The room ID that the invite is being created for.' }),
        days: z
          .int()
          .meta({
            description:
              'The number of days that the invite will be valid for. Send `0` for unlimited.',
          }),
        maxUses: z
          .int()
          .meta({
            description: 'The number of times that the invite can be used. Send `0` for unlimited.',
          }),
      }),
    )
    .output(
      z.array(
        z.object({
          _id: z.string().exactOptional(),
          days: z.int().exactOptional(),
          maxUses: z.int().exactOptional(),
          rid: z.string().exactOptional(),
          userId: z.string().exactOptional(),
          createdAt: z.string().exactOptional(),
          expires: z.string().nullable().exactOptional(),
          uses: z.int().exactOptional(),
          _updatedAt: z.string().exactOptional(),
        }),
      ),
    ),
  getApiV1RoomsRoles: oc
    .route({
      method: 'GET',
      path: '/api/v1/rooms.roles',
      tags: ['Rooms'],
      summary: 'Get Room Roles',
      description:
        "Get the list of roles in a specific room. This endpoint returns users with the `Owner`, `Leader`, and `Moderator` room roles. You can refer to the <a href='https://docs.rocket.chat/docs/roles-in-rocketchat' target='_blank'>Roles user guide</a> for more details on roles in Rocket.Chat.\n\n### Changelog\n| Version | Description                          |\n| ------- | ------------------------------------ |\n| 7.10.0   | Added                               |",
    })
    .input(z.object({ rid: z.string().meta({ examples: ['658282732dd9f928ad989e98'] }) }))
    .output(
      z.object({
        roles: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              u: z
                .object({
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                })
                .exactOptional(),
              roles: z.array(z.string()).exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1RoomsIsMember: oc
    .route({
      method: 'GET',
      path: '/api/v1/rooms.isMember',
      tags: ['Rooms'],
      summary: 'Check Room Member',
      description:
        'Use this endpoint to check whether or not a user is a member of a specific room. If the user is not a member of the room, an error response (`error-user-not-found`) is returned. You can only get the results for the rooms that you are a member of. Otherwise, you get a forbidden error response.',
    })
    .input(z.object({ roomId: z.string(), userId: z.string() }))
    .output(
      z.object({ isMember: z.boolean().exactOptional(), success: z.boolean().exactOptional() }),
    ),
  getApiV1RoomsAutocompleteChannelAndPrivateWithPagination: oc
    .route({
      method: 'GET',
      path: '/api/v1/rooms.autocomplete.channelAndPrivate.withPagination',
      tags: ['Rooms'],
      summary: 'Autocomplete Room Name With Pagination',
      description:
        'List the public and private rooms whose names match a given string, excluding discussions, DMs, and omnichannel rooms. The endpoint is valuable when performing search operations. It returns only rooms that the user belongs to. This endpoint includes pagination query parameters.',
    })
    .input(
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        selector: z.string().meta({ examples: ['{"name":"api"}'] }),
      }),
    )
    .output(
      z.object({
        items: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              fname: z.string().exactOptional(),
              name: z.string().exactOptional(),
              t: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1RoomsMediaRid: oc
    .route({
      method: 'POST',
      path: '/api/v1/rooms.media/{rid}',
      tags: ['Rooms'],
      summary: 'Upload Media Files to a Room',
      description:
        "Only users who have access to send messages in a room can upload files there. \n\nYou can't upload any file that exceeds the configured [Maximum File Upload Size](https://docs.rocket.chat/docs/file-upload#general-file-upload-settings1).\n\nTo upload media files to a room, follow these steps:\n 1. Call this endpoint first. This endpoint uploads the file to the database and returns a file object with the file ID and URL data. Save the file ID, you will need this to send the file in the next step.\n 2. To send the file to a room, use the <a href='https://developer.rocket.chat/apidocs/check-uploaded-file' target='_blank'>Send Uploaded File to a Room</a> endpoint.\n\n The upload is temporary and expires 24 hours after this call. If you don't confirm it within that window, it is discarded and never appears in the room. ",
    })
    .input(z.object({ rid: z.string().meta({ examples: ['674eca3e43725ce31dd9a2e8'] }) }))
    .output(
      z.object({
        file: z
          .object({ _id: z.string().exactOptional(), url: z.string().exactOptional() })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1RoomsMediaConfirmRidFileId: oc
    .route({
      method: 'POST',
      path: '/api/v1/rooms.mediaConfirm/{rid}/{fileId}',
      tags: ['Rooms'],
      summary: 'Send Uploaded File to a Room',
      description:
        "Use this endpoint to send an uploaded file to a room. You can use this endpoint only after calling the <a href='https://developer.rocket.chat/apidocs/upload-media-files-to-a-room' target='_blank'>Upload Media Files to a Room</a> endpoint and getting the file ID.\n\nCall it within 24 hours of the upload, using the same user account and room that uploaded the file. Otherwise, the request fails with `invalid-file`.",
    })
    .input(
      z.object({
        rid: z.string().meta({ examples: ['66cd971f6fcbb8e8b3cf8e69'] }),
        fileId: z.string().meta({ examples: ['69424442ddfe6ceaf280f93f'] }),
        description: z
          .string()
          .meta({ description: 'Enter a file description.', examples: ['file description'] })
          .exactOptional(),
        fileName: z
          .string()
          .meta({
            description: 'Overrides the file name stored during upload.',
            examples: ['renamed-file.jpg'],
          })
          .exactOptional(),
        fileContent: z
          .object({})
          .meta({ description: 'Overrides the file content stored during upload.' })
          .exactOptional(),
        emoji: z
          .string()
          .meta({
            description:
              'The emoji you enter will be displayed as the avatar when the message is sent.',
            examples: [':one:'],
          })
          .exactOptional(),
        groupable: z
          .boolean()
          .meta({ description: 'Whether or not multiple messages can be grouped.' })
          .exactOptional(),
        msg: z
          .string()
          .meta({
            description: 'Enter a message to be sent with the file.',
            examples: ['hello world'],
          })
          .exactOptional(),
        tmid: z
          .string()
          .meta({
            description: 'If you want to send the file to a thread, enter the thread ID here.',
            examples: ['ZSnsznbWKqppnRny5'],
          })
          .exactOptional(),
        avatar: z
          .string()
          .meta({
            description:
              'Enter the avatar that will be displayed when the message is sent. You need the `message-impersonate` permission.',
            examples: ['https://picsum.photos/200'],
          })
          .exactOptional(),
        alias: z
          .string()
          .meta({
            description:
              'Enter the alias that will be used instead of your username when sending the message. You need the `message-impersonate` permission.',
            examples: ['test user'],
          })
          .exactOptional(),
        customFields: z
          .string()
          .meta({
            description:
              "Enter custom fields if you have defined them in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
            examples: ['{\\"priority\\": \\"low\\"}'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        message: z
          .object({
            _id: z.string().exactOptional(),
            rid: z.string().exactOptional(),
            ts: z.string().exactOptional(),
            msg: z.string().exactOptional(),
            file: z
              .object({
                _id: z.string().exactOptional(),
                name: z.string().exactOptional(),
                type: z.string().exactOptional(),
                size: z.int().exactOptional(),
                format: z.string().exactOptional(),
              })
              .exactOptional(),
            files: z
              .array(
                z.object({
                  _id: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                  type: z.string().exactOptional(),
                  size: z.int().exactOptional(),
                  format: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            attachments: z
              .array(
                z.object({
                  title: z.string().exactOptional(),
                  title_link: z.string().exactOptional(),
                  title_link_download: z.boolean().exactOptional(),
                  image_dimensions: z
                    .object({ width: z.int().exactOptional(), height: z.int().exactOptional() })
                    .exactOptional(),
                  image_preview: z.string().exactOptional(),
                  image_url: z.string().exactOptional(),
                  image_type: z.string().exactOptional(),
                  image_size: z.int().exactOptional(),
                  type: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            u: z
              .object({
                _id: z.string().exactOptional(),
                username: z.string().exactOptional(),
                name: z.string().exactOptional(),
              })
              .exactOptional(),
            _updatedAt: z.string().exactOptional(),
            urls: z.array(z.object({})).exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1UploadsDelete: oc
    .route({
      method: 'POST',
      path: '/api/v1/uploads.delete',
      tags: ['Rooms'],
      summary: 'Delete Uploaded File',
      description:
        "Delete a specific file uploaded to a room. The response includes the list of files that were successfully removed. It may include additional files such as image thumbnails. \n\nUsers can delete messages only in the following cases:\n * The **Allow Message Deleting** setting is enabled in the workspace's **<a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a>** settings.\n * If the `Block Message Deleting After (n) Minutes` message setting has a non-zero value, the `bypass-time-limit-edit-and-delete` permission is required to delete messages after the defined time limit.\n * In read-only rooms, the `post-readonly` permission is required to delete messages.\n * The `delete-own-message` permission is required to delete users' own messages.\n * The `delete-message` permission is required for users to delete messages from other users.\n \n ### Changelog\n | Version | Description |\n | ------- | ----------- |\n | 8.2.0   | Added       |",
    })
    .input(
      z.object({
        fileId: z
          .string()
          .meta({
            description:
              "Enter the file ID of the file that you want to delete. You can get this value from the <a href='https://developer.rocket.chat/apidocs/get-room-images' target='_blank'>Get Room Images</a> endpoint.",
            examples: ['699e6b8a8eddae7c5eaed9c3'],
          }),
      }),
    )
    .output(
      z.object({
        deletedFiles: z.array(z.string()).exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1ListInvites: oc
    .route({
      method: 'GET',
      path: '/api/v1/listInvites',
      tags: ['Room Invites'],
      summary: 'List Invites',
      description:
        'Lists all of the invites on the workspace. \n\n<a href="https://docs.rocket.chat/docs/permissions" target="_blank">Permission</a> required: `create-invite-links`',
    })
    .output(
      z.array(
        z.object({
          _id: z.string().exactOptional(),
          days: z.int().exactOptional(),
          maxUses: z.int().exactOptional(),
          rid: z.string().exactOptional(),
          userId: z.string().exactOptional(),
          createdAt: z.string().exactOptional(),
          expires: z.string().nullable().exactOptional(),
          uses: z.int().exactOptional(),
          _updatedAt: z.string().exactOptional(),
        }),
      ),
    ),
  deleteApiV1RemoveInviteId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/removeInvite/{_id}',
      tags: ['Room Invites'],
      summary: 'Delete Invite by ID',
      description:
        "Deletes an invite from the workspace.\r\n\r\n<a href='https://docs.rocket.chat/docs/permissions' target='_blank'>Permission</a> required: `create-invite-links`",
    })
    .input(z.object({ _id: z.string() }))
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1UseInviteToken: oc
    .route({
      method: 'POST',
      path: '/api/v1/useInviteToken',
      tags: ['Room Invites'],
      summary: 'Use Invite Token',
      description:
        'Uses an invite token to join a channel or room.\n\nThis endpoint also checks whether the user is banned from the target room before\nallowing them to use the invite link. A banned user must be unbanned first\nbefore they can join via an invite token.\n\n### Changelog\n| Version | Description |\n|---------|--------|\n| 8.4.0   | Added ban check — banned users can no longer join via invite token |',
    })
    .input(z.object({ token: z.string().meta({ description: 'The invite token to use.' }) }))
    .output(
      z.object({
        room: z
          .object({
            _id: z.string().exactOptional(),
            name: z.string().exactOptional(),
            topic: z.string().exactOptional(),
          })
          .meta({ description: 'The room information.' })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1AbacRoomsRidAttributes: oc
    .route({
      method: 'POST',
      path: '/api/v1/abac/rooms/:rid/attributes',
      tags: ['ABAC'],
      summary: 'Replace room ABAC attributes',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Replaces the full ABAC attribute set for a room.\n- Sets the complete set of ABAC attributes on the specified room by providing an attributes object that maps attribute keys to arrays of allowed values; any previously assigned attributes not included in the request are removed. Send an empty `attributes` object to remove every attribute from the room.\n- Requires the ABAC license and the global setting `ABAC_Enabled` to be turned on.\n- Permissions required: `abac-management` and `manage-abac-admin-rooms`, or `edit-room-abac-attributes` in the room. Administrators and room owners have `edit-room-abac-attributes` by default.\n- Users who edit through `edit-room-abac-attributes` have extra limits. With the local Policy Decision Point and **Restrict room creators and editors to attributes they hold** on (the default), they can only add values they hold. While **Enforce ABAC across all workspace rooms** is on and attributes are required, they cannot remove a required attribute or every attribute. These errors use the ABAC error contract: the key is in both `error` and `errorType`, and `details` lists the refused values or keys. ABAC administrators are not subject to these limits.\n- With **Restrict room creators and editors to attributes they hold** off, a room owner can add a value they do not hold. The owner then loses access to the room along with every other member who does not hold it.\n- Room members without `edit-room-abac-attributes` and users who are not room members receive a `403` error.\n- The change applies as soon as the request succeeds. Members who do not hold every value listed for each key are removed from the room, including the caller. To see who would lose access before saving, call `POST /api/v1/abac/rooms.evaluateMembership` with the room ID and the proposed attributes.\n- Errors outside the ABAC error contract, such as `error-abac-not-enabled`, `error-invalid-attribute-values` and `error-attribute-definition-not-found`, return only `error`, without `errorType`.\n- Adding attributes to a federated room or a discussion is refused for every user.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Added the `edit-room-abac-attributes` room permission as an alternative to the ABAC administration permissions. An empty `attributes` object now clears the room. Federated rooms and discussions are refused. |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-rooms` granular permission requirement. |',
    })
    .input(
      z.object({
        attributes: z
          .record(z.string(), z.array(z.string()))
          .meta({
            description:
              'Map of attribute keys to the values the room requires, for example `{ "department": ["navControl"] }`. Replaces every attribute the room has. A member must hold every value listed for a key to keep access. Send an empty object to remove all attributes.',
            examples: [{ department: ['navControl'] }],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  deleteApiV1AbacRoomsRidAttributes: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/abac/rooms/:rid/attributes',
      tags: ['ABAC'],
      summary: 'Delete all ABAC attributes',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Clears all ABAC attributes from a room.\n- Removes every ABAC attribute key and value currently assigned to the specified room, leaving it with no ABAC attributes configured.\n- Requires the `abac-management` and `manage-abac-admin-rooms` permissions. This call does not require the global setting `ABAC_Enabled` to be on, so attributes can be cleared after disabling ABAC.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-rooms` granular permission requirement. |',
    })
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1AbacRoomsRidAttributesKey: oc
    .route({
      method: 'POST',
      path: '/api/v1/abac/rooms/:rid/attributes/:key',
      tags: ['ABAC'],
      summary: 'Add ABAC attribute key to room',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Adds a single ABAC attribute key to a room.\n- Creates a new ABAC attribute on the specified room for the given key, assigning it the provided values array; fails if the room already has this key or if the key/values are not allowed by the global attribute definition.\n- Members who do not hold the attribute are removed from the room as soon as the attribute is added, including the room owner and the administrator who made the call.\n- Default rooms and team default rooms can carry attributes. New users and team members are only added automatically to the attributed rooms they qualify for.\n- Requires the ABAC license, the `abac-management` and `manage-abac-admin-rooms` permissions, and the global setting `ABAC_Enabled` to be turned on.\n- The `edit-room-abac-attributes` room permission does not grant access to this endpoint. Room owners who hold only that permission receive a `403` error. They can change a room\'s attributes with `POST /api/v1/abac/rooms/:rid/attributes`.\n- Errors such as `error-duplicate-attribute-key`, `error-room-not-found` and `error-invalid-attribute-values` return only `error`, without `errorType` or `details`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Federated rooms and discussions are refused with `error-abac-federated-room-attributes` and `error-abac-discussion-room-attributes`. |\n| 9.0.0   | Default rooms can carry ABAC attributes. Removed the `error-cannot-convert-default-room-to-abac` error. |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-rooms` granular permission requirement. |',
    })
    .input(z.object({ values: z.array(z.string()).exactOptional() }))
    .output(z.object({ success: z.boolean().exactOptional() })),
  putApiV1AbacRoomsRidAttributesKey: oc
    .route({
      method: 'PUT',
      path: '/api/v1/abac/rooms/:rid/attributes/:key',
      tags: ['ABAC'],
      summary: 'Set room ABAC attribute values',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Sets the values of a single ABAC attribute on a room.\n- Replaces the existing values for the given attribute key on the specified room with the provided values array (or creates the attribute if it does not yet exist), enforcing the global attribute definition and ABAC validation rules. Other keys on the room are not changed.\n- Members who do not hold every value of the key are removed from the room as soon as the values are saved.\n- Requires the ABAC license, the `abac-management` and `manage-abac-admin-rooms` permissions, and the global setting `ABAC_Enabled` to be turned on.\n- The `edit-room-abac-attributes` room permission does not grant access to this endpoint. Room owners who hold only that permission receive a `403` error. They can change a room\'s attributes with `POST /api/v1/abac/rooms/:rid/attributes`.\n- Errors such as `error-room-not-found` and `error-invalid-attribute-values` return only `error`, without `errorType` or `details`. An empty `values` array returns `error-invalid-params`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Federated rooms and discussions are refused with `error-abac-federated-room-attributes` and `error-abac-discussion-room-attributes`. |\n| 9.0.0   | Default rooms can carry ABAC attributes. Removed the `error-cannot-convert-default-room-to-abac` error. |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-rooms` granular permission requirement. |',
    })
    .input(z.object({ values: z.array(z.string()).exactOptional() }))
    .output(z.object({ success: z.boolean().exactOptional() })),
  deleteApiV1AbacRoomsRidAttributesKey: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/abac/rooms/:rid/attributes/:key',
      tags: ['ABAC'],
      summary: 'Delete room ABAC attribute key',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Removes a single ABAC attribute key from a room.\n- Deletes the specified attribute key and all its values from the room\'s ABAC configuration, leaving other attributes unchanged.\n- Requires the `abac-management` and `manage-abac-admin-rooms` permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-rooms` granular permission requirement. |',
    })
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1AbacAttributes: oc
    .route({
      method: 'GET',
      path: '/api/v1/abac/attributes',
      tags: ['ABAC'],
      summary: 'List ABAC attribute definitions',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Lists all ABAC attribute definitions.\n- Returns a paginated list of attribute definitions (key and allowed values).\n- Supports optional filtering by attribute key or value, and pagination via offset and count query parameters.\n- Requires the `abac-management` and `manage-abac-admin-room-attributes` permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-room-attributes` granular permission requirement. |',
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        key: z.string().exactOptional(),
        values: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        success: z.boolean().exactOptional(),
        attributes: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              key: z.string().exactOptional(),
              values: z.array(z.string()).exactOptional(),
            }),
          )
          .exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        total: z.int().exactOptional(),
      }),
    ),
  postApiV1AbacAttributes: oc
    .route({
      method: 'POST',
      path: '/api/v1/abac/attributes',
      tags: ['ABAC'],
      summary: 'Create ABAC attribute definition',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Creates a new ABAC attribute definition.\n- Registers a global ABAC attribute by specifying its key and the list of allowed values, making it available for use on rooms and users.\n- Requires the ABAC license, the `abac-management` and `manage-abac-admin-room-attributes` permissions, and the global setting `ABAC_Enabled` to be turned on.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-room-attributes` granular permission requirement. |',
    })
    .input(
      z.object({ key: z.string().exactOptional(), values: z.array(z.string()).exactOptional() }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1AbacUsersSync: oc
    .route({
      method: 'POST',
      path: '/api/v1/abac/users/sync',
      tags: ['ABAC'],
      summary: 'Sync users ABAC attributes from LDAP',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Syncs ABAC attributes for specified users from LDAP.\n- Refreshes user ABAC attributes by reading current data from LDAP and applying the configured LDAP → ABAC attribute mapping.\n- Users can be identified by usernames, ids, emails, or ldapIds.\n- Requires the LDAP Enterprise and ABAC licenses, the `abac-management` and `manage-abac-admin-room-attributes` permissions, and the global setting `ABAC_Enabled` to be turned on.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-room-attributes` granular permission requirement. |',
    })
    .input(
      z.object({
        usernames: z.array(z.string()).exactOptional(),
        ids: z.array(z.string()).exactOptional(),
        emails: z.array(z.string()).exactOptional(),
        ldapIds: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1AbacAttributesId: oc
    .route({
      method: 'GET',
      path: '/api/v1/abac/attributes/:_id',
      tags: ['ABAC'],
      summary: 'Get ABAC attribute definition by ID',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Retrieves a single ABAC attribute definition by ID.\n- Returns the attribute key and its allowed values for the definition identified by `_id`.\n- Requires the `abac-management` and `manage-abac-admin-room-attributes` permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-room-attributes` granular permission requirement. |',
    })
    .output(
      z.object({
        success: z.boolean().exactOptional(),
        key: z.string().exactOptional(),
        values: z.array(z.string()).exactOptional(),
      }),
    ),
  putApiV1AbacAttributesId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/abac/attributes/:_id',
      tags: ['ABAC'],
      summary: 'Update ABAC attribute definition',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Updates an existing ABAC attribute definition.\n- Modifies the attribute identified by `_id`, allowing you to rename its key, change its list of allowed values, or both, subject to in-use and validation checks.\n- Requires the ABAC license, the `abac-management` and `manage-abac-admin-room-attributes` permissions, and the global setting `ABAC_Enabled` to be turned on.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-room-attributes` granular permission requirement. |',
    })
    .input(
      z.object({
        key: z.string().meta({ examples: ['my_department'] }),
        values: z.array(z.string()).meta({ examples: [['eng', 'sales']] }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  deleteApiV1AbacAttributesId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/abac/attributes/:_id',
      tags: ['ABAC'],
      summary: 'Delete ABAC attribute definition by ID',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Deletes an ABAC attribute definition by ID.\n- Removes the attribute definition identified by `_id`. The delete fails if the attribute is currently in use, for example assigned to any room.\n- Requires the `abac-management` and `manage-abac-admin-room-attributes` permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-room-attributes` granular permission requirement. |',
    })
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1AbacAttributesKeyIsInUse: oc
    .route({
      method: 'GET',
      path: '/api/v1/abac/attributes/:key/is-in-use',
      tags: ['ABAC'],
      summary: 'Check if ABAC attribute is in use',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Checks whether an ABAC attribute definition is currently used by any room.\n- Requires the `abac-management` and `manage-abac-admin-room-attributes` permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-room-attributes` granular permission requirement. |',
    })
    .output(z.object({ success: z.boolean().exactOptional(), inUse: z.boolean().exactOptional() })),
  getApiV1AbacAttributesListKeys: oc
    .route({
      method: 'GET',
      path: '/api/v1/abac/attributes.listKeys',
      tags: ['ABAC'],
      summary: 'List ABAC Attribute Keys',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\nLists the attribute keys in the active attribute store, sorted alphabetically. Use the returned keys as the values of the **Attributes required in all ABAC rooms** setting (`ABAC_Required_Attributes`), which applies while **Enforce ABAC across all workspace rooms** is on.\n\nEach item has a `key` and a `label`. Both hold the attribute key.\n\nPermission required: `manage-abac-admin-settings`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Added |',
    })
    .output(
      z.object({
        data: z
          .array(z.object({ key: z.string().exactOptional(), label: z.string().exactOptional() }))
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1AbacAttributesListAssignable: oc
    .route({
      method: 'GET',
      path: '/api/v1/abac/attributes.listAssignable',
      tags: ['ABAC'],
      summary: 'List Assignable ABAC Attributes',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\nLists the ABAC attributes and values the caller can assign, sorted by key. ABAC must be enabled.\n\n* Without `rid`, the list covers a new ABAC-managed private room or team. Permission required: `create-abac-managed-room`.\n* With `rid`, the list covers the attributes of that existing room. Permissions required: `abac-management` and `manage-abac-admin-rooms`, or `edit-room-abac-attributes` in that room.\n\nWith the local attribute store, the list contains every attribute definition. When **Restrict room creators and editors to attributes they hold** is on, it is limited to the values the caller holds plus, with `rid`, the values the room already has. ABAC administrators editing an existing room and users with `bypass-abac-store-validation` are not limited. With an external attribute store such as Virtru, the list contains the caller\'s entitlements.\n\n`requiredKeys` lists the attribute keys every ABAC room must carry while **Enforce ABAC across all workspace rooms** is on. It is empty otherwise.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Added |',
    })
    .input(z.object({ rid: z.string().exactOptional() }))
    .output(
      z.object({
        attributes: z
          .array(
            z.object({
              key: z.string().exactOptional(),
              values: z.array(z.string()).exactOptional(),
            }),
          )
          .exactOptional(),
        requiredKeys: z.array(z.string()).exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1AbacRooms: oc
    .route({
      method: 'GET',
      path: '/api/v1/abac/rooms',
      tags: ['ABAC'],
      summary: 'List rooms with ABAC attributes',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Lists rooms with ABAC attributes.\n- Returns a paginated list of rooms that have ABAC attributes configured, with optional filtering by room name, attribute key, or attribute value using the `filter` and `filterType` query parameters.\n- Requires the `abac-management` and `manage-abac-admin-rooms` permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-rooms` granular permission requirement. |',
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
        filterType: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        success: z.boolean().exactOptional(),
        rooms: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              t: z.string().exactOptional(),
              abacAttributes: z
                .array(
                  z.object({
                    key: z.string().exactOptional(),
                    values: z.array(z.string()).exactOptional(),
                  }),
                )
                .exactOptional(),
            }),
          )
          .exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        total: z.int().exactOptional(),
      }),
    ),
  postApiV1AbacRoomsEvaluateMembership: oc
    .route({
      method: 'POST',
      path: '/api/v1/abac/rooms.evaluateMembership',
      tags: ['ABAC'],
      summary: 'Evaluate ABAC Room Membership',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\nPreviews which users would be admitted to a private room with the given ABAC attributes, without saving anything. ABAC must be enabled. The request body takes one of two forms:\n\n* **New room**: send `members` and `attributes` (and optionally `excludeSelf`) to preview who would be added when creating an ABAC-managed private room or team. The response sorts the named users into `compliant`, `nonCompliant` and `inconclusive`, and returns the caller\'s own verdict in `creator`. If the caller does not meet the attributes and `excludeSelf` is not `true`, the request fails with `error-abac-creator-not-admitted`. Permission required: `create-abac-managed-room`. The named users, plus the caller unless `excludeSelf` is `true`, cannot exceed the **API_User_Limit** setting.\n* **Existing room**: send `rid` and the proposed `attributes` to preview which current members keep or lose access if the room\'s attributes change. Results are paginated with the `after` cursor and can be narrowed with `filter` and `group`. Each member has a `verdict`. On the first page, `editor` holds the caller\'s own verdict when the caller is a member. Permissions required: `abac-management` and `manage-abac-admin-rooms`, or `edit-room-abac-attributes` in that room. Room members without that permission and users who are not room members receive a `403` error.\n\nA member is `compliant` only if they hold every value listed for each key. The existing room form does not accept `count` or `offset` in the body (`error-invalid-params`), and ignores them as query parameters.\n\nSuccessful new room previews are recorded in the ABAC audit log as an `abac.membership.evaluated` event. Existing room previews and failed requests are not recorded. The endpoint is rate limited to 20 requests every 10 seconds, except for users with the `abac-management` and `manage-abac-admin-rooms` permissions.\n\nABAC errors such as `error-abac-not-enabled` use the ABAC error contract: the key is returned in both `error` and `errorType`, and `details` names the attribute or cause at fault when there is one. `error-room-not-found` and `error-invalid-attribute-values` return only `error`, without `errorType`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Added |',
    })
    .input(
      z.object({
        members: z
          .array(z.string())
          .meta({
            description:
              'New room form only (required). Usernames of the users to evaluate. Values must be unique.',
            examples: [['jane.doe', 'john.roe']],
          })
          .exactOptional(),
        excludeSelf: z
          .boolean()
          .default(false)
          .meta({
            description:
              'New room form only. If `true`, the caller is not evaluated as a member. Defaults to `false`.',
            examples: [false],
          })
          .exactOptional(),
        rid: z
          .string()
          .meta({
            description:
              'Existing room form only (required). The ID of the private room whose members you want to evaluate.',
            examples: ['64f0a1c2b3d4e5f6a7b8c9d0'],
          })
          .exactOptional(),
        attributes: z
          .record(z.string(), z.array(z.string()))
          .meta({
            description:
              'Required. Map of attribute keys to the values to evaluate. Keys and values can contain letters, digits, `_` and `-`. Each key takes 1 to 10 unique values, and up to 10 keys are allowed.\nIn the new room form, at least one key is required. In the existing room form, an empty object previews clearing all attributes.',
            examples: [{ clearance: ['secret'] }],
          }),
        filter: z
          .string()
          .meta({
            description:
              'Existing room form only. Text to search members by. Matches the username or the name.',
            examples: ['jane'],
          })
          .exactOptional(),
        group: z
          .enum(['loses', 'retains'])
          .meta({
            description:
              'Existing room form only. Return only the members who would lose access (`loses`) or keep it (`retains`).',
            examples: ['loses'],
          })
          .exactOptional(),
        after: z
          .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
          .meta({
            description:
              'Existing room form only. The `next` cursor from the previous response, used to fetch the next page.',
            examples: [{ _id: 'aB3dE5fG7hJ9kL1mN', username: 'jane.doe' }],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        compliant: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .meta({ description: 'New room form. Users who would be added.' })
          .exactOptional(),
        nonCompliant: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .meta({ description: 'New room form. Users who would be skipped.' })
          .exactOptional(),
        inconclusive: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .meta({ description: 'New room form. Users whose access could not be decided.' })
          .exactOptional(),
        creator: z
          .enum(['compliant', 'nonCompliant', 'inconclusive'])
          .meta({ description: "New room form. The caller's verdict." })
          .exactOptional(),
        members: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              name: z.string().exactOptional(),
              verdict: z.enum(['compliant', 'nonCompliant', 'inconclusive']).exactOptional(),
              roles: z
                .array(z.string())
                .meta({
                  description:
                    "The member's room roles, for example `owner`. Omitted for members without a room role.",
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Existing room form. The evaluated members on this page.' })
          .exactOptional(),
        count: z
          .int()
          .meta({ description: 'Existing room form. Number of members returned on this page.' })
          .exactOptional(),
        checked: z
          .int()
          .meta({
            description: 'Existing room form. Number of members checked to build this page.',
          })
          .exactOptional(),
        total: z
          .int()
          .meta({ description: 'Existing room form. Total number of room members, when known.' })
          .exactOptional(),
        next: z
          .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
          .meta({
            description:
              'Existing room form. Cursor to pass as `after` for the next page. Absent on the last page.',
          })
          .exactOptional(),
        editor: z
          .enum(['compliant', 'nonCompliant', 'inconclusive'])
          .meta({
            description:
              "Existing room form, first page only. The caller's verdict when the caller is a room member.",
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1AbacAudit: oc
    .route({
      method: 'GET',
      path: '/api/v1/abac/audit',
      tags: ['ABAC'],
      summary: 'List ABAC audit events',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Lists ABAC audit events.\n- Returns a paginated audit log of ABAC-related actions (attribute changes, room attribute changes/removals, ABAC actions, and membership previews), filterable by time range (`start`, `end`) and optional `actor`, with optional sorting.\n- Membership previews are recorded only for successful new room previews from `POST /api/v1/abac/rooms.evaluateMembership`. Existing room previews and failed requests are not recorded.\n- Requires the ABAC and Auditing licenses, the `abac-management` and `view-abac-admin-audit` permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Added the `abac.membership.evaluated` event, recorded by `POST /api/v1/abac/rooms.evaluateMembership`. |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `view-abac-admin-audit` granular permission requirement. |',
    })
    .input(
      z.object({
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
        actor: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        success: z.boolean().exactOptional(),
        events: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              t: z
                .string()
                .meta({
                  description:
                    'The event type, for example `abac.membership.evaluated`, `abac.attribute.changed`, `abac.object.attribute.changed` or `abac.action.performed`.',
                })
                .exactOptional(),
              actor: z
                .object({
                  type: z.string().exactOptional(),
                  _id: z.string().exactOptional(),
                  username: z.string().exactOptional(),
                  ip: z.string().exactOptional(),
                  useragent: z.string().exactOptional(),
                })
                .exactOptional(),
              data: z
                .array(
                  z.object({ key: z.string().exactOptional(), value: z.any().exactOptional() }),
                )
                .meta({
                  description:
                    'Event details as a list of key and value pairs. The keys depend on the event type.',
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        total: z.int().exactOptional(),
      }),
    ),
  getApiV1AbacPdpHealth: oc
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
      z.object({
        available: z
          .literal(true)
          .meta({ description: 'Indicates whether the PDP is available.' })
          .exactOptional(),
        message: z.string().meta({ description: 'Health check message.' }).exactOptional(),
        success: z
          .boolean()
          .meta({ description: 'Indicates if the request was successful.' })
          .exactOptional(),
      }),
    ),
  getApiV1SubscriptionsGet: oc
    .route({
      method: 'GET',
      path: '/api/v1/subscriptions.get',
      tags: ['Subscriptions'],
      summary: 'Get All Subscriptions',
      description:
        "Get the room notification subscription details and the latest updates. Note that the unread counter value depends on your settings in the **Manage** > **Workspace** > <a href='https://docs.rocket.chat/docs/general' target='_blank'>**General**</a> section.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|8.8.0             | Added the `threadDrafts` field |\n|0.60.0            | Added       |",
    })
    .input(
      z.object({
        updatedSince: z
          .string()
          .meta({ examples: ['2017-11-25T15:08:17.248Z'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        update: z.array(SubscriptionSchema).exactOptional(),
        remove: z.array(z.object({})).exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1SubscriptionsGetOne: oc
    .route({
      method: 'GET',
      path: '/api/v1/subscriptions.getOne',
      tags: ['Subscriptions'],
      summary: 'Get Subscription Room',
      description:
        "Get the notification subscription details for a specific room. Note that the unread counter value depends on your settings at the **Manage** > **Workspace** > <a href='https://docs.rocket.chat/docs/general' target='_blank'>**General**</a> section.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|8.8.0             | Added the `threadDrafts` field |\n|0.63.0            | Added       |",
    })
    .input(z.object({ roomId: z.string().meta({ examples: ['ByehQjC44FwMeiLbX'] }) }))
    .output(
      z.object({
        subscription: SubscriptionSchema.exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1SubscriptionsRead: oc
    .route({
      method: 'POST',
      path: '/api/v1/subscriptions.read',
      tags: ['Subscriptions'],
      summary: 'Mark Channel as Read',
      description:
        '### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.11.0            | `roomId` can be used as argument instead of `rid`.       |\n|0.61.0            | Added       |',
    })
    .input(
      z.union([
        z.object({
          roomId: z
            .string()
            .meta({
              description: 'The room ID.',
              examples: ['L6su9mxwdDkvdSaT9hvzu8z6mHFigiXy6Y'],
            }),
          readThreads: z.boolean().exactOptional(),
        }),
        z.object({
          rid: z
            .string()
            .meta({
              description: 'The room ID.',
              examples: ['L6su9mxwdDkvdSaT9hvzu8z6mHFigiXy6Y'],
            }),
          readThreads: z.boolean().exactOptional(),
        }),
      ]),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1SubscriptionsUnread: oc
    .route({
      method: 'POST',
      path: '/api/v1/subscriptions.unread',
      tags: ['Subscriptions'],
      summary: 'Mark Channel as Unread',
      description:
        'Mark messages as unread by room ID or from a message. \n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.65.0            | Added       |',
    })
    .input(
      z.union([
        z.object({ roomId: z.string().meta({ description: 'The room ID.' }) }),
        z.object({
          firstUnreadMessage: z
            .looseObject({
              _id: z.string().meta({ description: 'The message ID.' }).exactOptional(),
            })
            .refine((val) => [' _id'].every((key) => key in val)),
        }),
      ]),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
}
