import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  postApiV1ChatDelete: oc
    .route({
      method: 'POST',
      path: '/api/v1/chat.delete',
      tags: ['Chat'],
      summary: 'Delete Chat Message',
      description:
        "Delete a chat message. Users can delete messages only in the following cases:\n  * The **Allow Message Deleting** setting is enabled in the workspace's **Message** settings.\n  * If the **Block Message Deleting After (n) Minutes** message setting has a non-zero value, the `bypass-time-limit-edit-and-delete` permission is required to delete messages after the defined time limit.\n  * In read-only rooms, the `post-readonly` permission is required to delete messages, or the user must be unmuted.\n  * The `delete-own-message` permission is required to delete users' own messages.\n  * The `delete-message` permission is required for users to delete messages from other users.\n\nYou can delete a message by its `roomId` and `msgId`, or delete a message by its `fileId` to remove the message that holds an uploaded file.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n| 8.6.0            | Added `fileId` to delete a message by the file it contains. |\n| 0.48.0           | Added       |\n",
    })
    .input(
      z
        .object({
          roomId: z
            .string()
            .meta({ description: 'The room ID. Required when deleting by `msgId`.' })
            .exactOptional(),
          msgId: z
            .string()
            .meta({
              description: 'The ID of the message to delete. Required together with `roomId`.',
            })
            .exactOptional(),
          fileId: z
            .string()
            .meta({
              description:
                'The ID of the uploaded file whose message you want to delete. Use this instead of `roomId` and `msgId` to delete the message that contains the file.',
            })
            .exactOptional(),
          asUser: z
            .boolean()
            .meta({
              description:
                'Should the message be deleted as the user who sent it? It is `false` by default.',
            })
            .exactOptional(),
        })
        .meta({
          description: 'Provide either `roomId` and `msgId` together, or `fileId` on its own.',
        }),
    )
    .output(
      z.object({
        _id: z.string().exactOptional(),
        ts: z.string().exactOptional(),
        message: z
          .object({
            _id: z.string().exactOptional(),
            rid: z.string().exactOptional(),
            u: z
              .object({
                _id: z.string().exactOptional(),
                username: z.string().exactOptional(),
                name: z.string().exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1ChatReact: oc
    .route({
      method: 'POST',
      path: '/api/v1/chat.react',
      tags: ['Chat'],
      summary: 'React to Message',
      description:
        'React or unreact to a chat message.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|0.64.0            | Added parameter "shouldReact" to make endpoint work like a setter|\n|0.63.0            | Emoji has to exist                                               |\n|0.62.2            |Added                                                             |',
    })
    .input(
      z.object({
        messageId: z.string().meta({ description: 'The message ID to react to.' }),
        emoji: z
          .string()
          .meta({
            description:
              "The emoji to react with. It's required if you aren't using the `reaction` parameter.",
          })
          .exactOptional(),
        reaction: z
          .string()
          .meta({
            description:
              "The reaction to use. It's required if you aren't using the `emoji` parameter.",
          })
          .exactOptional(),
        shouldReact: z
          .boolean()
          .meta({ description: 'Boolean to specify if the reaction should be added or removed.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1ChatUpdate: oc
    .route({
      method: 'POST',
      path: '/api/v1/chat.update',
      tags: ['Chat'],
      summary: 'Update Message',
      description:
        'Update a specific message.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n| 6.12.0           | Fixed `customFields` not updating if `text` was unchanged |\n| 6.4.0            | Add previewUrls param       |        \n| 0.49.0           | Added       |',
    })
    .input(
      z.object({
        roomId: z.string().meta({ description: 'The room ID where the message is.' }),
        msgId: z.string().meta({ description: 'The message ID to update.' }),
        text: z.string().meta({ description: 'Updated text for the message.' }),
        previewUrls: z
          .array(z.string())
          .meta({
            description:
              'An array to define which URL previews should be retrieved from each message.',
          })
          .exactOptional(),
        customFields: z
          .object({})
          .meta({
            description:
              "You can add custom fields for messages. For example, set priorities for messages.\n\nYou must enable this option and define the validation in the workspace settings. See the <a href='https://docs.rocket.chat/use-rocket.chat/workspace-administration/settings/message' target='_blank'>Message</a> settings for further information.",
            examples: [{ priority: 'high' }],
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
            urls: z
              .array(
                z.object({
                  url: z.string().exactOptional(),
                  meta: z.object({}).exactOptional(),
                  ignoreParse: z.boolean().exactOptional(),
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
            editedAt: z.string().exactOptional(),
            editedBy: z
              .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
              .exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1ChatReportMessage: oc
    .route({
      method: 'POST',
      path: '/api/v1/chat.reportMessage',
      tags: ['Chat'],
      summary: 'Report Message',
      description:
        "<a href='https://docs.rocket.chat/docs/message-actions#report-a-message-or-user' target='_blank'>Report</a> a specific message.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n| 0.64.0           | Added       |",
    })
    .input(
      z.object({
        messageId: z.string().meta({ description: 'The message ID to report.' }),
        description: z.string().meta({ description: 'The description of report.' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1ChatFollowMessage: oc
    .route({
      method: 'POST',
      path: '/api/v1/chat.followMessage',
      tags: ['Chat'],
      summary: 'Follow Message',
      description:
        'Follow a message to receive notifications.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n| 8.9.0            | Changed the rate limit to 5 requests every 5 seconds per client IP address. |\n| 1.0.0            | Added       |',
    })
    .input(
      z.object({ mid: z.string().meta({ description: 'The `id` of the message to follow.' }) }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1ChatUnfollowMessage: oc
    .route({
      method: 'POST',
      path: '/api/v1/chat.unfollowMessage',
      tags: ['Chat'],
      summary: 'Unfollow Message',
      description:
        'Unfollow a message.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n| 8.9.0            | Changed the rate limit to 5 requests every 5 seconds per client IP address. |\n| 1.0.0            | Added       |',
    })
    .input(z.object({ mid: z.string().meta({ description: 'The message ID to unfollow.' }) }))
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1ChatGetMessage: oc
    .route({
      method: 'GET',
      path: '/api/v1/chat.getMessage',
      tags: ['Chat'],
      summary: 'Get Message',
      description:
        'Get a single chat message. You must have permission to access the room where the message resides.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n| 0.47.0       | Added       |',
    })
    .input(z.object({ msgId: z.string() }))
    .output(
      z.object({
        message: z
          .object({
            _id: z.string().exactOptional(),
            rid: z.string().exactOptional(),
            msg: z.string().exactOptional(),
            alias: z.string().exactOptional(),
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
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1ChatGetThreadsList: oc
    .route({
      method: 'GET',
      path: '/api/v1/chat.getThreadsList',
      tags: ['Chat'],
      summary: 'List Threads',
      description:
        "Get a list of the <a href='https://docs.rocket.chat/docs/threads' target='_blank'>thread</a> conversations in a room.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n|1.0.0             | Added       |",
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
        rid: z.string(),
        type: z.string().exactOptional(),
        text: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        threads: z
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
              reactions: z
                .object({
                  ':smile:': z
                    .object({ usernames: z.array(z.string()).exactOptional() })
                    .exactOptional(),
                })
                .exactOptional(),
              starred: z.array(z.object({})).exactOptional(),
              pinned: z.boolean().exactOptional(),
              pinnedAt: z.string().exactOptional(),
              pinnedBy: z
                .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
                .exactOptional(),
              replies: z.array(z.string()).exactOptional(),
              tcount: z.int().exactOptional(),
              tlm: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1ChatGetDeletedMessages: oc
    .route({
      method: 'GET',
      path: '/api/v1/chat.getDeletedMessages',
      tags: ['Chat'],
      summary: 'Get Deleted Messages',
      description:
        'Get deleted messages from a specific date.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n| 0.73.0           | Added       |',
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
        since: z.string(),
        roomId: z.string(),
      }),
    )
    .output(
      z.object({
        messages: z.array(z.object({ _id: z.string().exactOptional() })).exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1ChatGetDiscussions: oc
    .route({
      method: 'GET',
      path: '/api/v1/chat.getDiscussions',
      tags: ['Chat'],
      summary: 'Get Discussions of A Room',
      description:
        "Gets the <a href='https://docs.rocket.chat/docs/discussions' target='_blank'>discussions</a> in a room. \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n| 2.4.0            | Added       |",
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
        text: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        messages: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              t: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              msg: z.string().exactOptional(),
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
              dcount: z.int().exactOptional(),
              dlm: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1ChatGetMentionedMessages: oc
    .route({
      method: 'GET',
      path: '/api/v1/chat.getMentionedMessages',
      tags: ['Chat'],
      summary: 'Get Mentioned Messages',
      description:
        'Get the messages in which you are mentioned (users are mentioned with the `@` symbol). Visit the [Messages](https://docs.rocket.chat/docs/messages#mention-users) user guide to learn more.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n| 2.2.0        | Added       |',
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
                          value: z.string().exactOptional(),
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
  getApiV1ChatGetMessageReadReceipts: oc
    .route({
      method: 'GET',
      path: '/api/v1/chat.getMessageReadReceipts',
      tags: ['Chat'],
      summary: 'Get Message Read Receipts',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nGet the <a href=\'https://docs.rocket.chat/docs/message-actions#read-receipts\' target=\'_blank\'>read receipts</a> of messages.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n| 0.63.0          | Added       |',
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
        messageId: z.string(),
      }),
    )
    .output(
      z.object({
        receipts: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              roomId: z.string().exactOptional(),
              userId: z.string().exactOptional(),
              messageId: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              user: z
                .object({
                  username: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                  _id: z.string().exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1ChatGetPinnedMessages: oc
    .route({
      method: 'GET',
      path: '/api/v1/chat.getPinnedMessages',
      tags: ['Chat'],
      summary: 'Get Pinned Messages',
      description:
        "Get the <a href='https://docs.rocket.chat/docs/message-actions#pin-messages' target='_blank'>pinned messages</a> of a room. \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n| 2.0.0           | Added       |",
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
              pinned: z.boolean().exactOptional(),
              pinnedAt: z.string().exactOptional(),
              pinnedBy: z
                .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
                .exactOptional(),
              reactions: z
                .object({
                  ':smile:': z
                    .object({ usernames: z.array(z.string()).exactOptional() })
                    .exactOptional(),
                })
                .exactOptional(),
              starred: z.array(z.object({})).exactOptional(),
              replies: z.array(z.string()).exactOptional(),
              tcount: z.int().exactOptional(),
              tlm: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1ChatGetMessages: oc
    .route({
      method: 'POST',
      path: '/api/v1/chat.getMessages',
      tags: ['Chat'],
      summary: 'Get Multiple Messages From Different Rooms',
      description:
        'Fetches up to 100 messages by ID in a single request. The messages can belong to different rooms. IDs that do not match a visible message are skipped. You must have access to every room containing the requested messages.\n\nThis endpoint replaces the `getMessages` Realtime API method, which was removed in 9.0.0.\n\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |',
    })
    .input(
      z.strictObject({
        messageIds: z
          .array(z.string().min(1))
          .min(1)
          .max(100)
          .meta({
            description: 'The IDs of the messages to fetch.',
            examples: [['Xq8sLpW3nZr2TmKeA', 'Bv5nTq7RkWz3YpLcD']],
          }),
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
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1ChatGetStarredMessages: oc
    .route({
      method: 'GET',
      path: '/api/v1/chat.getStarredMessages',
      tags: ['Chat'],
      summary: 'Get Starred Messages',
      description:
        "Get the <a href='https://docs.rocket.chat/docs/message-actions#star-messages' target='_blank'>starred messages</a> of the authenticated user in a room. \n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n| 2.2.0        | Added       |",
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
        messages: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              t: z.string().exactOptional(),
              rid: z.string().exactOptional(),
              ts: z.string().exactOptional(),
              msg: z.string().exactOptional(),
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
              dcount: z.int().exactOptional(),
              dlm: z.string().exactOptional(),
              starred: z.array(z.object({ _id: z.string().exactOptional() })).exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1ChatGetThreadMessages: oc
    .route({
      method: 'GET',
      path: '/api/v1/chat.getThreadMessages',
      tags: ['Chat'],
      summary: 'Get Thread Messages',
      description:
        "Get <a href='https://docs.rocket.chat/docs/threads' target='_blank'>thread</a> messages.\n\nUse `aroundId` to load the replies surrounding a specific message. When you provide `aroundId`, the server calculates the page offset around that message instead of using the requested `offset`, and returns the calculated value in the response. Hidden message-history records are excluded from the returned messages and pagination totals.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 8.8.0        | Added the `aroundId` parameter and excluded hidden message-history records from results and pagination totals |\n| 1.2.0        | Remove `tlm` field which is not supported |\n| 1.1.0        | Update example results - original message in thread is not returned |\n| 1.0.0        | Added       |",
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
        tmid: z.string(),
        aroundId: z.string().exactOptional(),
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
              replies: z.array(z.string()).exactOptional(),
              tcount: z.int().exactOptional(),
              tlm: z.string().exactOptional(),
              tmid: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z
          .int()
          .meta({ description: 'The number of visible replies returned in this response.' })
          .exactOptional(),
        offset: z
          .int()
          .meta({
            description:
              'The starting offset of the returned page. When you provide `aroundId`, this is the offset calculated by the server.',
          })
          .exactOptional(),
        total: z
          .int()
          .meta({
            description:
              'The total number of visible replies in the thread. Hidden message-history records are excluded.',
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1ChatReadThread: oc
    .route({
      method: 'POST',
      path: '/api/v1/chat.readThread',
      tags: ['Chat'],
      summary: 'Mark Thread as Read',
      description:
        "Marks a single thread as read for the authenticated user and removes it from the unread thread list in the user's subscription.\n\nUse this endpoint when you need to mark one thread as read. The `subscriptions.read` endpoint operates on an entire room and cannot identify a single thread.\n\nThis endpoint replaces the `readThreads` realtime method, which was removed in 9.0.0.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n|8.8.0            | Added       |",
    })
    .input(
      z.strictObject({
        tmid: z.string().min(1).meta({ description: "The ID of the thread's main message." }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1ChatIgnoreUser: oc
    .route({
      method: 'GET',
      path: '/api/v1/chat.ignoreUser',
      tags: ['Chat'],
      summary: 'Ignore User',
      description:
        'Ignore or unignore a user in chat.\n\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n| 0.64.0       | Added       |',
    })
    .input(z.object({ rid: z.string(), userId: z.string(), ignore: z.stringbool() }))
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1ChatPinMessage: oc
    .route({
      method: 'POST',
      path: '/api/v1/chat.pinMessage',
      tags: ['Chat'],
      summary: 'Pin Message',
      description:
        "<a href='https://docs.rocket.chat/docs/message-actions#pin-messages' target='_blank'>Pin</a> a chat message to the channel.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n| 0.59.0       | Added       |",
    })
    .input(
      z.object({
        messageId: z.string().meta({ description: 'The message ID that you want to pin.' }),
      }),
    )
    .output(
      z.object({
        message: z
          .object({
            _id: z.string().exactOptional(),
            t: z.string().exactOptional(),
            rid: z.string().exactOptional(),
            ts: z.string().exactOptional(),
            msg: z.string().exactOptional(),
            u: z
              .object({
                _id: z.string().exactOptional(),
                username: z.string().exactOptional(),
                name: z.string().exactOptional(),
              })
              .exactOptional(),
            groupable: z.boolean().exactOptional(),
            attachments: z
              .array(
                z.object({
                  text: z.string().exactOptional(),
                  author_name: z.string().exactOptional(),
                  author_icon: z.string().exactOptional(),
                  ts: z.string().exactOptional(),
                  attachments: z.array(z.object({})).exactOptional(),
                }),
              )
              .exactOptional(),
            _updatedAt: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1ChatUnPinMessage: oc
    .route({
      method: 'POST',
      path: '/api/v1/chat.unPinMessage',
      tags: ['Chat'],
      summary: 'Unpin a message',
      description:
        'Remove a pinned message from the channel.\n\n### Changelog\n| Version      | Description | \n| -------------| ------------|\n| 0.59.0       | Added       |',
    })
    .input(
      z.object({
        messageId: z.string().meta({ description: 'The message ID you want to to unpin.' }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1ChatPostMessage: oc
    .route({
      method: 'POST',
      path: '/api/v1/chat.postMessage',
      tags: ['Chat'],
      summary: 'Post Message',
      description:
        "Send messages to channels or users on your workspace.\n\n**Note**: You can only send the `alias` and `avatar` properties if your user has the `message-impersonate` (**Impersonate other users**) permission. By default, only the `bot` and `app` roles have this permission.\n\nThe server removes markdown trees (`md` and `descriptionMd`) from `attachments` before it saves the message. It does not generate a new `md` for the attachment.\n\nThe request body accepts only the top-level properties listed here. Any other property, such as `blocks` or a message field that only the server sets (for example `pinned`, `u`, or `ts`), fails. To send blocks, use `chat.sendMessage`.\n\n### Change Log\n| Version | Description |\n| ------- |---------------------------------------------------------------------------- |\n| 9.0.0   | Stripped `md` and `descriptionMd` from `attachments` before saving the message. |\n| 6.8.0   | Added custom fields to messages.                                             |\n| 6.2.0   | Rejected request body properties that are not listed.                        |\n| 2.4.0   | Added validation on user's identity                                          |\n| 0.49.0  | The `channel` can now be a room's id.                                        |\n| 0.48.0  | Information about the sent message is now returned.                          |\n| 0.17.0  | Messages aren't always processed as from BOT and urls are parsed by default. |\n| 0.14.0  | Internally using `processWebhookMessage` which enabled more features.        |\n| 0.13.0  | Added                                                                        |",
    })
    .input(
      z.xor([
        z.object({
          alias: z
            .string()
            .meta({
              description:
                'The name to display on the message instead of your name. Your username is still displayed.',
            })
            .exactOptional(),
          avatar: z
            .string()
            .meta({ description: 'The URL of an image to display as the message avatar.' })
            .exactOptional(),
          emoji: z
            .string()
            .meta({
              description: 'An emoji to display as the message avatar.',
              examples: [':smile:'],
            })
            .exactOptional(),
          roomId: z
            .xor([z.string(), z.array(z.string())])
            .meta({
              description:
                'The room ID or an array of room IDs where the message is to be sent. You can also use a room name, with or without the `#` prefix, or a username with the `@` prefix. Cannot be combined with `channel`. With an array, the message is posted to each room, and the response describes only the first one.',
              examples: ['#general'],
            }),
          text: z.string().meta({ description: 'The message text to send.' }).exactOptional(),
          parseUrls: z
            .boolean()
            .meta({
              description:
                'Set to `false` to stop the server from extracting URLs from `text`. The message is saved with no `urls` and no link preview. When the message has `attachments`, the default is `false`, and no link preview is generated even with `true`.',
            })
            .exactOptional(),
          attachments: z
            .array(
              z.object({
                audio_url: z
                  .string()
                  .meta({
                    description:
                      "Audio file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio'>HTML audio element</a> for information.",
                  })
                  .exactOptional(),
                author_icon: z
                  .string()
                  .meta({ description: "Displays a tiny icon to the left of the author's name." })
                  .exactOptional(),
                author_link: z
                  .string()
                  .meta({
                    description:
                      "Providing this makes the author's name clickable and points to the provided link.",
                  })
                  .exactOptional(),
                author_name: z
                  .string()
                  .meta({ description: 'Name of the author.' })
                  .exactOptional(),
                collapsed: z
                  .boolean()
                  .meta({
                    description:
                      'Causes the image, audio, and video sections to be displayed as collapsed when set to true.',
                  })
                  .exactOptional(),
                color: z
                  .string()
                  .meta({
                    description:
                      "See <a href='https://developer.mozilla.org/en-US/docs/Web/CSS/background-color'>background-css</a> for the supported colors.",
                  })
                  .exactOptional(),
                fields: z
                  .array(
                    z.object({
                      short: z
                        .boolean()
                        .meta({ description: 'Whether this field should be a short field.' })
                        .exactOptional(),
                      title: z.string().meta({ description: 'The title of this field.' }),
                      value: z
                        .string()
                        .meta({
                          description:
                            'The value of this field, displayed underneath the title value.',
                        }),
                    }),
                  )
                  .exactOptional(),
                image_url: z
                  .string()
                  .meta({ description: 'The URL of the image to display in the attachment.' })
                  .exactOptional(),
                message_link: z
                  .string()
                  .meta({
                    description:
                      'Only applicable if the `ts` field is provided, as it makes the time clickable to this link.',
                  })
                  .exactOptional(),
                text: z
                  .string()
                  .meta({ description: 'The text to display in the attachment.' })
                  .exactOptional(),
                thumb_url: z
                  .string()
                  .meta({
                    description:
                      'The URL of a thumbnail image to display to the left of the attachment text.',
                  })
                  .exactOptional(),
                title: z
                  .string()
                  .meta({
                    description: 'Title to display for this attachment, displays under the author.',
                  })
                  .exactOptional(),
                title_link: z
                  .string()
                  .meta({
                    description: 'Providing this makes the title clickable, pointing to this link.',
                  })
                  .exactOptional(),
                title_link_download: z
                  .boolean()
                  .meta({
                    description:
                      'When this is true, a download icon appears and clicking this saves the link to file.',
                  })
                  .exactOptional(),
                ts: z
                  .string()
                  .meta({ description: 'Displays the time next to the text portion.' })
                  .exactOptional(),
                video_url: z
                  .string()
                  .meta({
                    description:
                      "Video file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video'>HTML video element</a> for information.",
                  })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          tmid: z
            .string()
            .meta({
              description:
                'The message ID of the original message to reply to or to create a thread on. Only available with `roomId`.',
            })
            .exactOptional(),
          customFields: z
            .object({})
            .meta({
              description:
                "Custom fields for the message, such as a priority. Custom fields must be enabled, and the value must match the validation defined in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
              examples: [{ priority: 'high' }],
            })
            .exactOptional(),
        }),
        z.object({
          alias: z
            .string()
            .meta({
              description:
                'The name to display on the message instead of your name. Your username is still displayed.',
            })
            .exactOptional(),
          avatar: z
            .string()
            .meta({ description: 'The URL of an image to display as the message avatar.' })
            .exactOptional(),
          channel: z
            .xor([z.string(), z.array(z.string())])
            .meta({
              description:
                'The room ID or an array of room IDs where the message is to be sent. You can also use a room name, with or without the `#` prefix, or a username with the `@` prefix. Cannot be combined with `roomId`. With an array, the message is posted to each room, and the response describes only the first one.',
              examples: ['#test-room'],
            }),
          emoji: z
            .string()
            .meta({
              description: 'An emoji to display as the message avatar.',
              examples: [':smile:'],
            })
            .exactOptional(),
          text: z.string().meta({ description: 'The message text to send.' }).exactOptional(),
          parseUrls: z
            .boolean()
            .meta({
              description:
                'Set to `false` to stop the server from extracting URLs from `text`. The message is saved with no `urls` and no link preview. When the message has `attachments`, the default is `false`, and no link preview is generated even with `true`.',
            })
            .exactOptional(),
          attachments: z
            .array(
              z.object({
                audio_url: z
                  .string()
                  .meta({
                    description:
                      "Audio file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio'>HTML audio element</a> for information.",
                  })
                  .exactOptional(),
                author_icon: z
                  .string()
                  .meta({ description: "Displays a tiny icon to the left of the author's name." })
                  .exactOptional(),
                author_link: z
                  .string()
                  .meta({
                    description:
                      "Providing this makes the author's name clickable and points to the provided link.",
                  })
                  .exactOptional(),
                author_name: z
                  .string()
                  .meta({ description: 'Name of the author.' })
                  .exactOptional(),
                collapsed: z
                  .boolean()
                  .meta({
                    description:
                      'Causes the image, audio, and video sections to be displayed as collapsed when set to true.',
                  })
                  .exactOptional(),
                color: z
                  .string()
                  .meta({
                    description:
                      "See <a href='https://developer.mozilla.org/en-US/docs/Web/CSS/background-color'>background-css</a> for the supported colors.",
                  })
                  .exactOptional(),
                fields: z
                  .array(
                    z.object({
                      short: z
                        .boolean()
                        .meta({ description: 'Whether this field should be a short field.' })
                        .exactOptional(),
                      title: z.string().meta({ description: 'The title of this field.' }),
                      value: z
                        .string()
                        .meta({
                          description:
                            'The value of this field, displayed underneath the title value.',
                        }),
                    }),
                  )
                  .exactOptional(),
                image_url: z
                  .string()
                  .meta({ description: 'The URL of the image to display in the attachment.' })
                  .exactOptional(),
                message_link: z
                  .string()
                  .meta({
                    description:
                      'Only applicable if the `ts` field is provided, as it makes the time clickable to this link.',
                  })
                  .exactOptional(),
                text: z
                  .string()
                  .meta({ description: 'The text to display in the attachment.' })
                  .exactOptional(),
                thumb_url: z
                  .string()
                  .meta({
                    description:
                      'The URL of a thumbnail image to display to the left of the attachment text.',
                  })
                  .exactOptional(),
                title: z
                  .string()
                  .meta({
                    description: 'Title to display for this attachment, displays under the author.',
                  })
                  .exactOptional(),
                title_link: z
                  .string()
                  .meta({
                    description: 'Providing this makes the title clickable, pointing to this link.',
                  })
                  .exactOptional(),
                title_link_download: z
                  .boolean()
                  .meta({
                    description:
                      'When this is true, a download icon appears and clicking this saves the link to file.',
                  })
                  .exactOptional(),
                ts: z
                  .string()
                  .meta({ description: 'Displays the time next to the text portion.' })
                  .exactOptional(),
                video_url: z
                  .string()
                  .meta({
                    description:
                      "Video file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video'>HTML video element</a> for information.",
                  })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          customFields: z
            .object({})
            .meta({
              description:
                "Custom fields for the message, such as a priority. Custom fields must be enabled, and the value must match the validation defined in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
              examples: [{ priority: 'high' }],
            })
            .exactOptional(),
        }),
      ]),
    )
    .output(
      z.object({
        ts: z.int().exactOptional(),
        channel: z.string().exactOptional(),
        message: z
          .object({
            alias: z.string().exactOptional(),
            msg: z.string().exactOptional(),
            attachments: z.array(z.object({})).exactOptional(),
            parseUrls: z.boolean().exactOptional(),
            groupable: z.boolean().exactOptional(),
            emoji: z.string().exactOptional(),
            ts: z.string().exactOptional(),
            u: z
              .object({
                _id: z.string().exactOptional(),
                username: z.string().exactOptional(),
                name: z.string().exactOptional(),
              })
              .exactOptional(),
            rid: z.string().exactOptional(),
            _id: z.string().exactOptional(),
            _updatedAt: z.string().exactOptional(),
            md: z.array(z.object({})).exactOptional(),
            mentions: z.array(z.object({})).exactOptional(),
            channels: z.array(z.object({})).exactOptional(),
            urls: z.array(z.object({})).exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1ChatSearch: oc
    .route({
      method: 'GET',
      path: '/api/v1/chat.search',
      tags: ['Chat'],
      summary: 'Search Message',
      description:
        'Search for messages by room ID and text message. \n\n### Changelog\n| Version      | Description | \n| -------------| ------------|\n| 0.67.0       | Changed limit query parameter to count|\n| 0.60.0       | Added       |\n',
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
        roomId: z.string(),
        searchText: z.string(),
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
              mentions: z.array(z.object({})).exactOptional(),
              channels: z.array(z.object({})).exactOptional(),
              _updatedAt: z.string().exactOptional(),
              score: z.number().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1ChatSendMessage: oc
    .route({
      method: 'POST',
      path: '/api/v1/chat.sendMessage',
      tags: ['Chat'],
      summary: 'Send Message',
      description:
        "Send a message to one room. Unlike `chat.postMessage`, this endpoint accepts `_id`, `blocks`, and `tshow`, but it can't send to more than one room.\n\n**Note**: You can only send the `alias` and `avatar` properties if your user has the `message-impersonate` (**Impersonate other users**) permission. By default, only the `bot` and `app` roles have this permission.\n\nThe server removes markdown trees (`md` and `descriptionMd`) from `attachments` before it saves the message. It does not generate a new `md` for the attachment.\n\n### Change Log\n| Version | Description                         |\n| ------- | ----------------------------------- |\n| 9.0.0   | Rejected `message` fields that are not part of the request body, such as fields that only the server sets, and `blocks` with an invalid structure. Stripped `md` and `descriptionMd` from `attachments` before saving the message. |\n| 6.8.0   | Added custom fields to messages.    |\n| 6.4.0   | Added the `previewUrls` parameter.  |\n| 2.4.0   | Added validation on user's identity |\n| 0.60.0  | Added                               |",
    })
    .input(
      z.object({
        message: z
          .object({
            t: z
              .string()
              .meta({
                description:
                  'The message type, for example `e2e`. A system message type, such as `uj`, fails.',
              })
              .exactOptional(),
            rid: z.string().meta({ description: 'The room ID where the message is to be sent.' }),
            msg: z.string().meta({ description: 'The message text to send.' }).exactOptional(),
            alias: z
              .string()
              .meta({
                description:
                  'The name to display on the message instead of your name. Your username is still displayed. Requires the `message-impersonate` permission.',
              })
              .exactOptional(),
            emoji: z
              .string()
              .meta({ description: 'An emoji to display as the message avatar.' })
              .exactOptional(),
            avatar: z
              .string()
              .meta({
                description:
                  'The URL of an image to display as the message avatar. Requires the `message-impersonate` permission.',
              })
              .exactOptional(),
            attachments: z
              .array(
                z.object({
                  audio_url: z
                    .string()
                    .meta({
                      description:
                        "Audio file to attach. See <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio' target='_blank'>HTML audio element</a> for information.",
                    })
                    .exactOptional(),
                  author_icon: z
                    .string()
                    .meta({ description: "Displays a tiny icon to the left of the author's name." })
                    .exactOptional(),
                  author_link: z
                    .string()
                    .meta({
                      description:
                        'Providing this makes the author name clickable and points to this link.',
                    })
                    .exactOptional(),
                  author_name: z
                    .string()
                    .meta({ description: 'Name of the author.' })
                    .exactOptional(),
                  collapsed: z
                    .boolean()
                    .meta({
                      description:
                        'Causes the image, audio, and video sections to be displayed as collapsed when set to true.',
                    })
                    .exactOptional(),
                  color: z
                    .string()
                    .meta({
                      description:
                        "See <a href='https://developer.mozilla.org/en-US/docs/Web/CSS/background-color' target='_blank'>background-css</a> for the supported format.",
                    })
                    .exactOptional(),
                  fields: z
                    .array(
                      z.object({
                        short: z
                          .boolean()
                          .meta({ description: 'Whether this field should be a short field.' })
                          .exactOptional(),
                        title: z.string().meta({ description: 'The title of this field.' }),
                        value: z
                          .string()
                          .meta({
                            description:
                              'The value of this field, displayed underneath the title value.',
                          }),
                      }),
                    )
                    .exactOptional(),
                  image_url: z
                    .string()
                    .meta({ description: 'The URL of the image to display in the attachment.' })
                    .exactOptional(),
                  message_link: z
                    .string()
                    .meta({
                      description:
                        'Only applicable if the `ts` parameter is provided, as it makes the time clickable to this link.',
                    })
                    .exactOptional(),
                  text: z
                    .string()
                    .meta({ description: 'The text to display in the attachment.' })
                    .exactOptional(),
                  thumb_url: z
                    .string()
                    .meta({
                      description:
                        'The URL of a thumbnail image to display to the left of the attachment text.',
                    })
                    .exactOptional(),
                  title: z
                    .string()
                    .meta({
                      description:
                        'Title to display for this attachment, displays under the author.',
                    })
                    .exactOptional(),
                  title_link: z
                    .string()
                    .meta({
                      description:
                        'Providing this makes the title clickable, pointing to this link.',
                    })
                    .exactOptional(),
                  title_link_download: z
                    .boolean()
                    .meta({
                      description:
                        'When this is true, a download icon appears and clicking this saves the link to file.',
                    })
                    .exactOptional(),
                  ts: z
                    .string()
                    .meta({ description: 'Displays the time next to the text portion.' })
                    .exactOptional(),
                  video_url: z
                    .string()
                    .meta({
                      description:
                        "Video file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video' target='_blank'>HTML video element</a> for information.",
                    })
                    .exactOptional(),
                }),
              )
              .meta({
                description: 'An array of attachment objects with the following properties.',
              })
              .exactOptional(),
            tmid: z
              .string()
              .meta({ description: 'The ID of the message to reply to in a thread.' })
              .exactOptional(),
            tshow: z
              .boolean()
              .meta({
                description:
                  'Set to `true` to also show the thread reply in the room. Requires `tmid`.',
              })
              .exactOptional(),
            blocks: z
              .array(
                z.object({
                  type: z.string().exactOptional(),
                  text: z
                    .object({ type: z.string().exactOptional(), text: z.string().exactOptional() })
                    .exactOptional(),
                  fields: z
                    .array(
                      z.object({
                        type: z.string().exactOptional(),
                        text: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  "An array of UI Kit blocks to display in the message. See the **Message with Blocks** example and the <a href='https://developer.rocket.chat/docs/blocks' target='_blank'>Apps-Engine UI Blocks documentation</a>.\n\nThe request fails if:\n* `blocks` is not an array of objects.\n* The `elements` of an `actions` or `context` block is missing or is not an array of objects.\n* The `fields` of a `section` block is not an array of objects.\n* An `input` block has no `element` object.\n* A `linear_scale` element has a non-numeric `minValue` or `maxValue`, or more than 100 points.\n* An `appId` contains characters other than letters, digits, `-`, and `_`.\n* A block is nested more than 10 levels deep.\n\nBlocks with an unknown `type` or an unexpected `text` shape are saved as sent.",
              })
              .exactOptional(),
            customFields: z
              .object({})
              .meta({
                description:
                  "Custom fields for the message, such as a priority. Custom fields must be enabled, and the value must match the validation defined in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
                examples: [{ priority: 'high' }],
              })
              .exactOptional(),
            _id: z
              .string()
              .meta({
                description:
                  "The ID to give the new message. It must not match the ID of an existing message. If you don't send it, the server generates one.",
                examples: ['Kx7Pq2LmZr4TnB9vW'],
              })
              .exactOptional(),
            location: z
              .object({})
              .meta({
                description:
                  "A GeoJSON geometry to attach to the message, such as a `Point` with `coordinates` as `[longitude, latitude]`. Invalid GeoJSON, or a longitude or latitude out of range, fails. The server doesn't check the coordinate order, so swapped coordinates that are still in range are saved without an error. The web client shows a `Point` as a **Shared location** link to a map.",
                examples: [{ type: 'Point', coordinates: [-46.6333, -23.5505] }],
              })
              .exactOptional(),
            groupable: z
              .boolean()
              .meta({
                description:
                  "Set to `false` to show the message with its own header instead of grouping it with the sender's previous message.",
                examples: [false],
              })
              .exactOptional(),
            parseUrls: z
              .boolean()
              .meta({
                description:
                  'Set to `false` to stop the server from extracting URLs from the message text. The message is saved with no `urls` entries and no link preview. Links in the message markdown (`md`) are still parsed.',
                examples: [true],
              })
              .exactOptional(),
            text: z
              .string()
              .meta({
                description:
                  'A separate text field that the server saves as sent. It is not an alias of `msg`: the server does not generate `md` from it, and the web client does not display it. Use `msg` for the message text.',
                examples: ['Hello from the API'],
              })
              .exactOptional(),
            e2e: z
              .string()
              .meta({
                description:
                  'The encryption state of an end-to-end encrypted message: `pending` or `done`.',
                examples: ['pending'],
              })
              .exactOptional(),
            e2eMentions: z
              .object({})
              .meta({
                description:
                  'Mentions in an end-to-end encrypted message, as `e2eUserMentions` and `e2eChannelMentions` arrays.',
                examples: [{ e2eUserMentions: ['@john.doe'], e2eChannelMentions: [] }],
              })
              .exactOptional(),
            content: z
              .object({})
              .meta({
                description:
                  'The encrypted content of an end-to-end encrypted message. Set `algorithm` to `rc.v1.aes-sha2` or `rc.v2.aes-sha2`, and `ciphertext` to the encrypted text. With `rc.v2.aes-sha2`, also send `iv` and `kid`. The server saves the object as sent and does not validate its properties.',
                examples: [
                  {
                    algorithm: 'rc.v2.aes-sha2',
                    ciphertext: 'kTnW8xZq0r2YbPpL3sVd',
                    iv: 'c2FtcGxlLWl2LXZhbHVl',
                    kid: 'a1b2c3d4-kid',
                  },
                ],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Accepts only the properties listed here. Any other property, such as an unknown property or one that only the server sets (for example `u`, `ts`, `md`, `urls`, or `pinned`), fails.',
          }),
        previewUrls: z
          .array(z.string())
          .meta({ description: 'The URLs in `msg` to preview.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        message: z
          .object({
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
            md: z.array(z.object({})).exactOptional(),
            mentions: z.array(z.object({})).exactOptional(),
            channels: z.array(z.object({})).exactOptional(),
            urls: z.array(z.object({})).exactOptional(),
            _updatedAt: z.string().exactOptional(),
            _id: z.string().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1ChatStarMessage: oc
    .route({
      method: 'POST',
      path: '/api/v1/chat.starMessage',
      tags: ['Chat'],
      summary: 'Star Message',
      description:
        "<a href='https://docs.rocket.chat/docs/message-actions#star-messages' target='_blank'>Star</a> a message.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n| 0.59.0       | Added       |",
    })
    .input(z.object({ messageId: z.string().meta({ description: 'The message ID to star.' }) }))
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1ChatUnStarMessage: oc
    .route({
      method: 'POST',
      path: '/api/v1/chat.unStarMessage',
      tags: ['Chat'],
      summary: 'Unstar Message',
      description:
        'Unstar a message.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n| 0.59.0           | Added       |',
    })
    .input(z.object({ messageId: z.string().meta({ description: 'The message ID to unstar.' }) }))
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1ChatSyncThreadsList: oc
    .route({
      method: 'GET',
      path: '/api/v1/chat.syncThreadsList',
      tags: ['Chat'],
      summary: 'Sync Thread List',
      description:
        'List the threads of a room along with any data updates from a specified date.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 1.0.0        | Added       |',
    })
    .input(
      z.object({
        sort: z.any().exactOptional(),
        rid: z.string().meta({ examples: ['J8Sqi5zPw62WgE4Md'] }),
        updatedSince: z.string().meta({ examples: ['2026-01-01T00:00:00Z'] }),
      }),
    )
    .output(
      z.object({
        threads: z
          .object({
            update: z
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
                  replies: z.array(z.string()).exactOptional(),
                  tcount: z.int().exactOptional(),
                  tlm: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            remove: z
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
                  replies: z.array(z.string()).exactOptional(),
                  tcount: z.int().exactOptional(),
                  tlm: z.string().exactOptional(),
                  _deletedAt: z.string().exactOptional(),
                  __collection__: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1ChatSyncThreadMessages: oc
    .route({
      method: 'GET',
      path: '/api/v1/chat.syncThreadMessages',
      tags: ['Chat'],
      summary: 'Sync Thread Messages',
      description:
        'List the messages in a thread along with any data updates from a specified date.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 1.0.0        | Added       |',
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
        updatedSince: z.string(),
        tmid: z.string(),
      }),
    )
    .output(
      z.object({
        messages: z
          .object({
            update: z
              .array(
                z.object({
                  _id: z.string().exactOptional(),
                  rid: z.string().exactOptional(),
                  tmid: z.string().exactOptional(),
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
              .exactOptional(),
            remove: z.array(z.object({})).exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1ChatSyncMessages: oc
    .route({
      method: 'GET',
      path: '/api/v1/chat.syncMessages',
      tags: ['Chat'],
      summary: 'Sync Messages',
      description:
        'List updated and deleted messages in a room. Use `lastUpdate` to retrieve changes made after a specific date. To limit the results to messages originally sent at or after a specific date, use `fromTs` together with `lastUpdate`.\n\nYou can also paginate updated or deleted messages with the `next`, `previous`, and `type` parameters. This endpoint replaces the `loadMissedMessages` method, which was removed in 9.0.0.\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n| 8.8.0        | Added the `fromTs` parameter. |\n| 1.0.0        | Added       |',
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
        lastUpdate: z.iso.datetime({ offset: true }).exactOptional(),
        fromTs: z.iso.datetime({ offset: true }).exactOptional(),
        next: z.string().exactOptional(),
        previous: z.string().exactOptional(),
        type: z.enum(['UPDATED', 'DELETED']).exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z
          .object({
            updated: z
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
                  msg: z.string().exactOptional(),
                  ts: z.string().exactOptional(),
                  _updatedAt: z.string().exactOptional(),
                  alias: z.string().exactOptional(),
                  token: z.string().exactOptional(),
                  unread: z.boolean().exactOptional(),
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
                  t: z.string().exactOptional(),
                  groupable: z.boolean().exactOptional(),
                }),
              )
              .exactOptional(),
            deleted: z
              .array(z.object({ _id: z.string(), _deletedAt: z.iso.datetime({ offset: true }) }))
              .exactOptional(),
            cursor: z
              .object({
                next: z.string().nullable().exactOptional(),
                previous: z.string().nullable().exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1ChatGetURLPreview: oc
    .route({
      method: 'GET',
      path: '/api/v1/chat.getURLPreview',
      tags: ['Chat'],
      summary: 'Get URL Preview',
      description:
        'Use this endpoint to get a URL preview that can be used in the send and update message endpoints.',
    })
    .input(
      z.object({
        roomId: z.string().meta({ examples: ['Xnb2kLD2Pnhdwe3RH'] }),
        url: z.string().meta({ examples: ['http://www.w3schools.com/tags/movie.mp4'] }),
      }),
    )
    .output(
      z.object({
        urlPreview: z
          .object({
            url: z.string().exactOptional(),
            meta: z.object({}).exactOptional(),
            headers: z
              .object({
                contentLength: z.string().exactOptional(),
                contentType: z.string().exactOptional(),
              })
              .exactOptional(),
            ignoreParse: z.boolean().exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1ImBlockUser: oc
    .route({
      method: 'POST',
      path: '/api/v1/im.blockUser',
      tags: ['Direct Messages'],
      summary: 'Block User in DM',
      description:
        'Blocks or unblocks the other user in a direct message room. This endpoint replaces the `blockUser` and `unblockUser` DDP methods, which were removed in 9.0.0.\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n| 8.6.0        | Added       |',
    })
    .input(
      z.object({
        roomId: z.string().meta({ description: 'The direct message room ID.' }),
        block: z
          .boolean()
          .meta({
            description: 'Set to `true` to block the other user, or `false` to unblock them.',
          }),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1DmClose: oc
    .route({
      method: 'POST',
      path: '/api/v1/dm.close',
      tags: ['Direct Messages'],
      summary: 'Close DM',
      description:
        "Removes the direct message from the user's list of direct messages.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n| 0.48.0       | Added       |",
    })
    .input(z.object({ roomId: z.string().meta({ description: 'The room ID.' }) }))
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1DmCounters: oc
    .route({
      method: 'GET',
      path: '/api/v1/dm.counters',
      tags: ['Direct Messages'],
      summary: 'Get DM Counters',
      description:
        'Gets counters and information of direct messages. Permission required: `view-room-administration`.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n| 0.65.0           | Added       |',
      successDescription:
        'OK\n\n**Note**\n- `joined`: Boolean flag that shows that user has joined the room or not.\n- `members`: Count of current room members.\n- `unreads`: Count of unread messages for specified user (calling user or provided user ID).\n- `unreadsFrom`: Start date-time of unread interval for specified user.\n- `msgs`: Count of messages in the room.\n- `latest`: End date-time of unread interval for specified user (or date-time of last posted message).\n- `userMentions` - Count of user mentions in messages.',
    })
    .input(z.object({ roomId: z.string(), userId: z.string().exactOptional() }))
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
  postApiV1DmCreate: oc
    .route({
      method: 'POST',
      path: '/api/v1/dm.create',
      tags: ['Direct Messages'],
      summary: 'Create DM',
      description:
        'Create a direct message session with another user or more than one user.\n\nThe username must belong to a user in the workspace, unless it is a federated username and federation is enabled. \n\n### Changelog\n| Version | Description              |\n| ------- | ------------------------ |\n| 9.0.0   | Required the `create-d-other-users` permission instead of `view-room-administration` to use `excludeSelf`. Limited the response `room` object to `_id`, `rid`, `t`, and `usernames`. Rejected usernames that do not exist instead of creating the room without them. |\n| 3.18.0  | Added excludeSelf option |\n| 3.1.0   | Added usernames fields   |\n| 0.59.0  | Added                    |',
    })
    .input(
      z.xor([
        z.object({
          username: z
            .string()
            .meta({
              description: 'The username of the user to open a direct message session.',
              examples: ['kim.dok'],
            }),
          excludeSelf: z
            .boolean()
            .meta({
              description:
                'Creates the direct message session excluding the current authenticated user. Requires the `create-d-other-users` permission. Without it, the request fails with `error-not-allowed`. With a single `username`, the request fails with `error-invalid-user`. Use `usernames` with at least two usernames instead.',
              examples: [false],
            })
            .exactOptional(),
        }),
        z.object({
          usernames: z
            .string()
            .meta({
              description:
                'Comma-separated list of usernames to open a multiple direct message session.',
              examples: ['kim.dok,g1'],
            }),
          excludeSelf: z
            .boolean()
            .meta({
              description:
                'Creates the direct message session excluding the current authenticated user. Requires the `create-d-other-users` permission. Without it, the request fails with `error-not-allowed`. Include at least two usernames. A single username, in `username` or `usernames`, fails with `error-invalid-user`. An empty `usernames` value fails with `invalid username`.',
              examples: [true],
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
            t: z.string().exactOptional(),
            rid: z.string().exactOptional(),
            usernames: z.array(z.string()).exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1DmDelete: oc
    .route({
      method: 'POST',
      path: '/api/v1/dm.delete',
      tags: ['Direct Messages'],
      summary: 'Delete DM',
      description:
        'Delete a DM. Permission required: `view-room-administration`.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n|3.18.0        | Added       |',
    })
    .input(
      z.xor([
        z.object({
          roomId: z
            .string()
            .meta({
              description:
                "The room ID of the DM. This parameter is required if you don't enter the `username` parameter.",
            }),
        }),
        z.object({
          username: z.string().meta({ description: 'The username of the user in the DM.' }),
        }),
      ]),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  getApiV1DmFiles: oc
    .route({
      method: 'GET',
      path: '/api/v1/dm.files',
      tags: ['Direct Messages'],
      summary: 'Get DM Files',
      description:
        'Get all files in a DM. \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n|0.64.0            | Change `userId` to `user` object in response|\n|0.59.0            | Added       |',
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
        typeGroup: z.string().exactOptional(),
        name: z.string().exactOptional(),
        roomId: z.string().exactOptional(),
        username: z.string().exactOptional(),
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
  getApiV1DmHistory: oc
    .route({
      method: 'GET',
      path: '/api/v1/dm.history',
      tags: ['Direct Messages'],
      summary: 'DM History',
      description:
        'Retrieves the message history from a direct message.\n### Change Log\n| Version | Description             |\n| ------- | ----------------------- |\n| 0.75.0  | Added `offset` property |\n| 0.48.0  | Added                   |',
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
        latest: z.string().exactOptional(),
        oldest: z.string().exactOptional(),
        inclusive: z.string().exactOptional(),
        showThreadMessages: z.stringbool().exactOptional(),
        unreads: z.stringbool().exactOptional(),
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
  getApiV1DmListEveryone: oc
    .route({
      method: 'GET',
      path: '/api/v1/dm.list.everyone',
      tags: ['Direct Messages'],
      summary: 'List All DMs',
      description:
        'List all DMs in the workspace.  \n\nPermission required:`view-room-administration`.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n|0.49.0        | Added       |',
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
        ims: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              t: z.string().exactOptional(),
              usernames: z.array(z.string()).exactOptional(),
              usersCount: z.int().exactOptional(),
              msgs: z.int().exactOptional(),
              ts: z.string().exactOptional(),
              uids: z.array(z.string()).exactOptional(),
              default: z.boolean().exactOptional(),
              ro: z.boolean().exactOptional(),
              sysMes: z.boolean().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              _USERNAMES: z.array(z.string()).exactOptional(),
              lastMessage: z
                .object({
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
                  _id: z.string().exactOptional(),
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
                              value: z
                                .array(
                                  z.object({
                                    type: z.string().exactOptional(),
                                    value: z.string().exactOptional(),
                                    src: z
                                      .object({
                                        type: z.string().exactOptional(),
                                        value: z.string().exactOptional(),
                                      })
                                      .exactOptional(),
                                    label: z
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
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1DmList: oc
    .route({
      method: 'GET',
      path: '/api/v1/dm.list',
      tags: ['Direct Messages'],
      summary: 'List DMs',
      description:
        'List all the DMs of the authenticated user. \n\n### Change Log\n\n| Version | Description                                  |\n| ------- | -------------------------------------------- |\n|9.0.0   | Removed the `fields` parameter.       |\n| 0.67.0  | Remove `query` parameter support.            |\n| 0.62.0  | Add `query` parameter support.               |\n| 0.49.0  | Count and offset query parameters supported. |\n| 0.48.0  | Added                                        |',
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
        ims: z
          .array(
            z.object({
              _id: z.string().exactOptional(),
              t: z.string().exactOptional(),
              usernames: z.array(z.string()).exactOptional(),
              usersCount: z.int().exactOptional(),
              msgs: z.int().exactOptional(),
              ts: z.string().exactOptional(),
              uids: z.array(z.string()).exactOptional(),
              encrypted: z.boolean().exactOptional(),
              default: z.boolean().exactOptional(),
              ro: z.boolean().exactOptional(),
              sysMes: z.boolean().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              _USERNAMES: z.array(z.string()).exactOptional(),
              e2eKeyId: z.string().exactOptional(),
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
              topic: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        offset: z.int().exactOptional(),
        count: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1DmMembers: oc
    .route({
      method: 'GET',
      path: '/api/v1/dm.members',
      tags: ['Direct Messages'],
      summary: 'List DM Members',
      description:
        'List all the members of a DM. \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0   | Removed the `query` parameter.       |\n|0.59.0             | Added       |',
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
        roomId: z.string().exactOptional(),
        username: z.string().exactOptional(),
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
              name: z.string().exactOptional(),
              utcOffset: z.int().exactOptional(),
              statusText: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1DmMessages: oc
    .route({
      method: 'GET',
      path: '/api/v1/dm.messages',
      tags: ['Direct Messages'],
      summary: 'List DM Messages',
      description:
        'List all the messages in a DM. \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 7.0.0  | Added `mentionIds`, `starredIds`, `pinned` query parameters.|         \n|0.59.0            | Added       |',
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
        roomId: z.string().exactOptional(),
        username: z.string().exactOptional(),
        mentionIds: z.string().exactOptional(),
        starredIds: z.string().exactOptional(),
        pinned: z.string().exactOptional(),
        sort: z.any().exactOptional(),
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
            }),
          )
          .exactOptional(),
        count: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1DmMessagesOthers: oc
    .route({
      method: 'GET',
      path: '/api/v1/dm.messages.others',
      tags: ['Direct Messages'],
      summary: 'Message Others',
      description:
        'Retrieves the messages from any direct message in the server.  For this method to work, navigate to  **Manage > Workspace > Settings > General > REST API > Enable Direct Message History Endpoint** and enable it. \n\nPermission required: `view-room-administration`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n|0.50.0  | Added                   |',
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
  postApiV1DmOpen: oc
    .route({
      method: 'POST',
      path: '/api/v1/dm.open',
      tags: ['Direct Messages'],
      summary: 'Open DM',
      description:
        "Adds a DM back to the user's list of direct messages.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n| 0.48.0           | Added       |",
    })
    .input(z.object({ roomId: z.string().meta({ description: 'The room ID.' }) }))
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1DmSetTopic: oc
    .route({
      method: 'POST',
      path: '/api/v1/dm.setTopic',
      tags: ['Direct Messages'],
      summary: 'Set DM Topic',
      description:
        'Set the topic of a DM.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n| 0.48.0           | Added       |',
    })
    .input(
      z.object({
        roomId: z.string().meta({ description: 'The room ID of the direct message.' }),
        topic: z.string().meta({ description: 'The topic of the DM.' }),
      }),
    )
    .output(z.object({ topic: z.string().exactOptional(), success: z.boolean().exactOptional() })),
  getApiV1AutotranslateGetProviderUiMetadata: oc
    .route({
      method: 'GET',
      path: '/api/v1/autotranslate.getProviderUiMetadata',
      tags: ['Auto-Translate'],
      summary: 'Get Translation Providers',
      description:
        'Lists the auto-translate providers registered in the workspace.\n\nThis endpoint replaces the `autoTranslate.getProviderUiMetadata` Realtime API method, which was removed in 9.0.0.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |',
    })
    .output(
      z.object({
        providers: z
          .record(
            z.string(),
            z.object({
              name: z.string().meta({ description: 'The provider name.' }).exactOptional(),
              displayName: z
                .string()
                .meta({ description: 'The provider name to display in the UI.' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'The registered providers, keyed by provider name.' })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  getApiV1AutotranslateGetSupportedLanguages: oc
    .route({
      method: 'GET',
      path: '/api/v1/autotranslate.getSupportedLanguages',
      tags: ['Auto-Translate'],
      summary: 'Get Supported Languages',
      description:
        'Get the list of languages supported by the translation service provider.\nMake sure that the auto-translate feature is configured in your workspace. For details, see the <a href="https://docs.rocket.chat/v1/docs/auto-translate-messages" target="_blank">Auto-Translate</a> user guide.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|1.3.0          | Added       |',
    })
    .input(z.object({ targetLanguage: z.string() }))
    .output(
      z.object({
        languages: z
          .array(
            z.object({
              name: z.string().exactOptional(),
              supports_formality: z.boolean().exactOptional(),
              language: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
  postApiV1AutotranslateSaveSettings: oc
    .route({
      method: 'POST',
      path: '/api/v1/autotranslate.saveSettings',
      tags: ['Auto-Translate'],
      summary: 'Save Auto-Translate  Settings',
      description:
        'Saves autotranslate settings for a room.\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|1.3.0          | Added       |',
    })
    .input(
      z.object({
        roomId: z.string().meta({ description: "The room's id to apply setting." }),
        field: z.string().meta({ description: "The setting to apply to user's subscription." }),
        value: z
          .boolean()
          .meta({
            description:
              'Boolean if the setting is autoTranslate and a string (the language) if the setting is autoTranslateLanguage.',
          }),
        defaultLanguage: z.string().meta({ description: 'The default language.' }).exactOptional(),
      }),
    )
    .output(z.object({ success: z.boolean().exactOptional() })),
  postApiV1AutotranslateTranslateMessage: oc
    .route({
      method: 'POST',
      path: '/api/v1/autotranslate.translateMessage',
      tags: ['Auto-Translate'],
      summary: 'Translate Message',
      description:
        'Auto-translates the provided message.\n\nThe caller must have access to the room that contains the message.\nIf the caller is not a room member (or otherwise cannot access it), the endpoint returns `403 Forbidden` and no translation is performed.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|1.3.0          | Added       |\n|8.5.0          | Added room-access check. |',
    })
    .input(
      z.object({
        messageId: z.string().meta({ description: "The message's id to be translated." }),
        targetLanguage: z
          .string()
          .meta({ description: 'The target language that the message will be translated.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        message: z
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
            mentions: z.array(z.object({})).exactOptional(),
            channels: z.array(z.object({})).exactOptional(),
            translations: z.object({ en: z.string().exactOptional() }).exactOptional(),
          })
          .exactOptional(),
        success: z.boolean().exactOptional(),
      }),
    ),
}
