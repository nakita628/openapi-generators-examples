import { oc } from '@orpc/contract'
import * as v from 'valibot'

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
      v.pipe(
        v.partial(
          v.object({
            roomId: v.pipe(
              v.string(),
              v.description('The room ID. Required when deleting by `msgId`.'),
            ),
            msgId: v.pipe(
              v.string(),
              v.description('The ID of the message to delete. Required together with `roomId`.'),
            ),
            fileId: v.pipe(
              v.string(),
              v.description(
                'The ID of the uploaded file whose message you want to delete. Use this instead of `roomId` and `msgId` to delete the message that contains the file.',
              ),
            ),
            asUser: v.pipe(
              v.boolean(),
              v.description(
                'Should the message be deleted as the user who sent it? It is `false` by default.',
              ),
            ),
          }),
        ),
        v.description('Provide either `roomId` and `msgId` together, or `fileId` on its own.'),
      ),
    )
    .output(
      v.partial(
        v.object({
          _id: v.string(),
          ts: v.string(),
          message: v.partial(
            v.object({
              _id: v.string(),
              rid: v.string(),
              u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
            }),
          ),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        messageId: v.pipe(v.string(), v.description('The message ID to react to.')),
        emoji: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The emoji to react with. It's required if you aren't using the `reaction` parameter.",
            ),
          ),
        ),
        reaction: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The reaction to use. It's required if you aren't using the `emoji` parameter.",
            ),
          ),
        ),
        shouldReact: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Boolean to specify if the reaction should be added or removed.'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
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
      v.object({
        roomId: v.pipe(v.string(), v.description('The room ID where the message is.')),
        msgId: v.pipe(v.string(), v.description('The message ID to update.')),
        text: v.pipe(v.string(), v.description('Updated text for the message.')),
        previewUrls: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array to define which URL previews should be retrieved from each message.',
            ),
          ),
        ),
        customFields: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              "You can add custom fields for messages. For example, set priorities for messages.\n\nYou must enable this option and define the validation in the workspace settings. See the <a href='https://docs.rocket.chat/use-rocket.chat/workspace-administration/settings/message' target='_blank'>Message</a> settings for further information.",
            ),
            v.metadata({ examples: [{ priority: 'high' }] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          message: v.partial(
            v.object({
              _id: v.string(),
              rid: v.string(),
              msg: v.string(),
              ts: v.string(),
              u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
              _updatedAt: v.string(),
              urls: v.array(
                v.partial(
                  v.object({ url: v.string(), meta: v.object({}), ignoreParse: v.boolean() }),
                ),
              ),
              mentions: v.array(v.object({})),
              channels: v.array(v.object({})),
              md: v.array(
                v.partial(
                  v.object({
                    type: v.string(),
                    value: v.array(v.partial(v.object({ type: v.string(), value: v.string() }))),
                  }),
                ),
              ),
              editedAt: v.string(),
              editedBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
            }),
          ),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        messageId: v.pipe(v.string(), v.description('The message ID to report.')),
        description: v.pipe(v.string(), v.description('The description of report.')),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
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
      v.object({ mid: v.pipe(v.string(), v.description('The `id` of the message to follow.')) }),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
  postApiV1ChatUnfollowMessage: oc
    .route({
      method: 'POST',
      path: '/api/v1/chat.unfollowMessage',
      tags: ['Chat'],
      summary: 'Unfollow Message',
      description:
        'Unfollow a message.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n| 8.9.0            | Changed the rate limit to 5 requests every 5 seconds per client IP address. |\n| 1.0.0            | Added       |',
    })
    .input(v.object({ mid: v.pipe(v.string(), v.description('The message ID to unfollow.')) }))
    .output(v.partial(v.object({ success: v.boolean() }))),
  getApiV1ChatGetMessage: oc
    .route({
      method: 'GET',
      path: '/api/v1/chat.getMessage',
      tags: ['Chat'],
      summary: 'Get Message',
      description:
        'Get a single chat message. You must have permission to access the room where the message resides.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n| 0.47.0       | Added       |',
    })
    .input(v.object({ msgId: v.string() }))
    .output(
      v.partial(
        v.object({
          message: v.partial(
            v.object({
              _id: v.string(),
              rid: v.string(),
              msg: v.string(),
              alias: v.string(),
              ts: v.string(),
              u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
              _updatedAt: v.string(),
              reactions: v.partial(
                v.object({
                  ':frowning2:': v.partial(v.object({ usernames: v.array(v.string()) })),
                }),
              ),
              mentions: v.array(v.object({})),
              channels: v.array(v.object({})),
              starred: v.partial(v.object({ _id: v.string() })),
              t: v.string(),
              groupable: v.boolean(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.any()),
        rid: v.string(),
        type: v.optional(v.string()),
        text: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          threads: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                rid: v.string(),
                msg: v.string(),
                ts: v.string(),
                u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
                _updatedAt: v.string(),
                urls: v.array(v.object({})),
                mentions: v.array(v.object({})),
                channels: v.array(v.object({})),
                md: v.array(
                  v.partial(
                    v.object({
                      type: v.string(),
                      value: v.array(v.partial(v.object({ type: v.string(), value: v.string() }))),
                    }),
                  ),
                ),
                reactions: v.partial(
                  v.object({ ':smile:': v.partial(v.object({ usernames: v.array(v.string()) })) }),
                ),
                starred: v.array(v.object({})),
                pinned: v.boolean(),
                pinnedAt: v.string(),
                pinnedBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
                replies: v.array(v.string()),
                tcount: v.pipe(v.number(), v.integer()),
                tlm: v.string(),
              }),
            ),
          ),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.any()),
        since: v.string(),
        roomId: v.string(),
      }),
    )
    .output(
      v.partial(
        v.object({
          messages: v.array(v.partial(v.object({ _id: v.string() }))),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        roomId: v.string(),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.any()),
        text: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          messages: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                t: v.string(),
                rid: v.string(),
                ts: v.string(),
                msg: v.string(),
                u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
                groupable: v.boolean(),
                drid: v.string(),
                _updatedAt: v.string(),
                dcount: v.pipe(v.number(), v.integer()),
                dlm: v.string(),
              }),
            ),
          ),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        roomId: v.string(),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.any()),
      }),
    )
    .output(
      v.partial(
        v.object({
          messages: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                rid: v.string(),
                msg: v.string(),
                ts: v.string(),
                u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
                _updatedAt: v.string(),
                urls: v.array(v.object({})),
                mentions: v.array(
                  v.partial(
                    v.object({
                      _id: v.string(),
                      username: v.string(),
                      name: v.string(),
                      type: v.string(),
                    }),
                  ),
                ),
                channels: v.array(v.object({})),
                md: v.array(
                  v.partial(
                    v.object({
                      type: v.string(),
                      value: v.array(v.partial(v.object({ type: v.string(), value: v.string() }))),
                    }),
                  ),
                ),
              }),
            ),
          ),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        messageId: v.string(),
      }),
    )
    .output(
      v.partial(
        v.object({
          receipts: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                roomId: v.string(),
                userId: v.string(),
                messageId: v.string(),
                ts: v.string(),
                user: v.partial(
                  v.object({ username: v.string(), name: v.string(), _id: v.string() }),
                ),
              }),
            ),
          ),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        roomId: v.string(),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.any()),
      }),
    )
    .output(
      v.partial(
        v.object({
          messages: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                rid: v.string(),
                msg: v.string(),
                ts: v.string(),
                u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
                _updatedAt: v.string(),
                urls: v.array(v.object({})),
                mentions: v.array(v.object({})),
                channels: v.array(v.object({})),
                md: v.array(
                  v.partial(
                    v.object({
                      type: v.string(),
                      value: v.array(v.partial(v.object({ type: v.string(), value: v.string() }))),
                    }),
                  ),
                ),
                pinned: v.boolean(),
                pinnedAt: v.string(),
                pinnedBy: v.partial(v.object({ _id: v.string(), username: v.string() })),
                reactions: v.partial(
                  v.object({ ':smile:': v.partial(v.object({ usernames: v.array(v.string()) })) }),
                ),
                starred: v.array(v.object({})),
                replies: v.array(v.string()),
                tcount: v.pipe(v.number(), v.integer()),
                tlm: v.string(),
              }),
            ),
          ),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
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
      v.strictObject({
        messageIds: v.pipe(
          v.pipe(v.array(v.pipe(v.string(), v.minCodePoints(1))), v.minLength(1), v.maxLength(100)),
          v.description('The IDs of the messages to fetch.'),
          v.metadata({ examples: [['Xq8sLpW3nZr2TmKeA', 'Bv5nTq7RkWz3YpLcD']] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          messages: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                rid: v.string(),
                msg: v.string(),
                ts: v.string(),
                u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
                _updatedAt: v.string(),
                mentions: v.array(v.object({})),
                channels: v.array(v.object({})),
              }),
            ),
          ),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        roomId: v.string(),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.any()),
      }),
    )
    .output(
      v.partial(
        v.object({
          messages: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                t: v.string(),
                rid: v.string(),
                ts: v.string(),
                msg: v.string(),
                u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
                groupable: v.boolean(),
                drid: v.string(),
                _updatedAt: v.string(),
                dcount: v.pipe(v.number(), v.integer()),
                dlm: v.string(),
                starred: v.array(v.partial(v.object({ _id: v.string() }))),
              }),
            ),
          ),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.any()),
        tmid: v.string(),
        aroundId: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          messages: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                rid: v.string(),
                msg: v.string(),
                ts: v.string(),
                u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
                _updatedAt: v.string(),
                mentions: v.array(v.object({})),
                channels: v.array(v.object({})),
                replies: v.array(v.string()),
                tcount: v.pipe(v.number(), v.integer()),
                tlm: v.string(),
                tmid: v.string(),
              }),
            ),
          ),
          count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of visible replies returned in this response.'),
          ),
          offset: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The starting offset of the returned page. When you provide `aroundId`, this is the offset calculated by the server.',
            ),
          ),
          total: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The total number of visible replies in the thread. Hidden message-history records are excluded.',
            ),
          ),
          success: v.boolean(),
        }),
      ),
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
      v.strictObject({
        tmid: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description("The ID of the thread's main message."),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
  getApiV1ChatIgnoreUser: oc
    .route({
      method: 'GET',
      path: '/api/v1/chat.ignoreUser',
      tags: ['Chat'],
      summary: 'Ignore User',
      description:
        'Ignore or unignore a user in chat.\n\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n| 0.64.0       | Added       |',
    })
    .input(
      v.object({
        rid: v.string(),
        userId: v.string(),
        ignore: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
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
      v.object({
        messageId: v.pipe(v.string(), v.description('The message ID that you want to pin.')),
      }),
    )
    .output(
      v.partial(
        v.object({
          message: v.partial(
            v.object({
              _id: v.string(),
              t: v.string(),
              rid: v.string(),
              ts: v.string(),
              msg: v.string(),
              u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
              groupable: v.boolean(),
              attachments: v.array(
                v.partial(
                  v.object({
                    text: v.string(),
                    author_name: v.string(),
                    author_icon: v.string(),
                    ts: v.string(),
                    attachments: v.array(v.object({})),
                  }),
                ),
              ),
              _updatedAt: v.string(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        messageId: v.pipe(v.string(), v.description('The message ID you want to to unpin.')),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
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
      v.union([
        v.object({
          alias: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The name to display on the message instead of your name. Your username is still displayed.',
              ),
            ),
          ),
          avatar: v.optional(
            v.pipe(
              v.string(),
              v.description('The URL of an image to display as the message avatar.'),
            ),
          ),
          emoji: v.optional(
            v.pipe(
              v.string(),
              v.description('An emoji to display as the message avatar.'),
              v.metadata({ examples: [':smile:'] }),
            ),
          ),
          roomId: v.pipe(
            v.union([v.string(), v.array(v.string())]),
            v.description(
              'The room ID or an array of room IDs where the message is to be sent. You can also use a room name, with or without the `#` prefix, or a username with the `@` prefix. Cannot be combined with `channel`. With an array, the message is posted to each room, and the response describes only the first one.',
            ),
            v.metadata({ examples: ['#general'] }),
          ),
          text: v.optional(v.pipe(v.string(), v.description('The message text to send.'))),
          parseUrls: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Set to `false` to stop the server from extracting URLs from `text`. The message is saved with no `urls` and no link preview. When the message has `attachments`, the default is `false`, and no link preview is generated even with `true`.',
              ),
            ),
          ),
          attachments: v.optional(
            v.array(
              v.partial(
                v.object({
                  audio_url: v.pipe(
                    v.string(),
                    v.description(
                      "Audio file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio'>HTML audio element</a> for information.",
                    ),
                  ),
                  author_icon: v.pipe(
                    v.string(),
                    v.description("Displays a tiny icon to the left of the author's name."),
                  ),
                  author_link: v.pipe(
                    v.string(),
                    v.description(
                      "Providing this makes the author's name clickable and points to the provided link.",
                    ),
                  ),
                  author_name: v.pipe(v.string(), v.description('Name of the author.')),
                  collapsed: v.pipe(
                    v.boolean(),
                    v.description(
                      'Causes the image, audio, and video sections to be displayed as collapsed when set to true.',
                    ),
                  ),
                  color: v.pipe(
                    v.string(),
                    v.description(
                      "See <a href='https://developer.mozilla.org/en-US/docs/Web/CSS/background-color'>background-css</a> for the supported colors.",
                    ),
                  ),
                  fields: v.array(
                    v.object({
                      short: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description('Whether this field should be a short field.'),
                        ),
                      ),
                      title: v.pipe(v.string(), v.description('The title of this field.')),
                      value: v.pipe(
                        v.string(),
                        v.description(
                          'The value of this field, displayed underneath the title value.',
                        ),
                      ),
                    }),
                  ),
                  image_url: v.pipe(
                    v.string(),
                    v.description('The URL of the image to display in the attachment.'),
                  ),
                  message_link: v.pipe(
                    v.string(),
                    v.description(
                      'Only applicable if the `ts` field is provided, as it makes the time clickable to this link.',
                    ),
                  ),
                  text: v.pipe(v.string(), v.description('The text to display in the attachment.')),
                  thumb_url: v.pipe(
                    v.string(),
                    v.description(
                      'The URL of a thumbnail image to display to the left of the attachment text.',
                    ),
                  ),
                  title: v.pipe(
                    v.string(),
                    v.description(
                      'Title to display for this attachment, displays under the author.',
                    ),
                  ),
                  title_link: v.pipe(
                    v.string(),
                    v.description(
                      'Providing this makes the title clickable, pointing to this link.',
                    ),
                  ),
                  title_link_download: v.pipe(
                    v.boolean(),
                    v.description(
                      'When this is true, a download icon appears and clicking this saves the link to file.',
                    ),
                  ),
                  ts: v.pipe(
                    v.string(),
                    v.description('Displays the time next to the text portion.'),
                  ),
                  video_url: v.pipe(
                    v.string(),
                    v.description(
                      "Video file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video'>HTML video element</a> for information.",
                    ),
                  ),
                }),
              ),
            ),
          ),
          tmid: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The message ID of the original message to reply to or to create a thread on. Only available with `roomId`.',
              ),
            ),
          ),
          customFields: v.optional(
            v.pipe(
              v.object({}),
              v.description(
                "Custom fields for the message, such as a priority. Custom fields must be enabled, and the value must match the validation defined in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
              ),
              v.metadata({ examples: [{ priority: 'high' }] }),
            ),
          ),
        }),
        v.object({
          alias: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The name to display on the message instead of your name. Your username is still displayed.',
              ),
            ),
          ),
          avatar: v.optional(
            v.pipe(
              v.string(),
              v.description('The URL of an image to display as the message avatar.'),
            ),
          ),
          channel: v.pipe(
            v.union([v.string(), v.array(v.string())]),
            v.description(
              'The room ID or an array of room IDs where the message is to be sent. You can also use a room name, with or without the `#` prefix, or a username with the `@` prefix. Cannot be combined with `roomId`. With an array, the message is posted to each room, and the response describes only the first one.',
            ),
            v.metadata({ examples: ['#test-room'] }),
          ),
          emoji: v.optional(
            v.pipe(
              v.string(),
              v.description('An emoji to display as the message avatar.'),
              v.metadata({ examples: [':smile:'] }),
            ),
          ),
          text: v.optional(v.pipe(v.string(), v.description('The message text to send.'))),
          parseUrls: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Set to `false` to stop the server from extracting URLs from `text`. The message is saved with no `urls` and no link preview. When the message has `attachments`, the default is `false`, and no link preview is generated even with `true`.',
              ),
            ),
          ),
          attachments: v.optional(
            v.array(
              v.partial(
                v.object({
                  audio_url: v.pipe(
                    v.string(),
                    v.description(
                      "Audio file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio'>HTML audio element</a> for information.",
                    ),
                  ),
                  author_icon: v.pipe(
                    v.string(),
                    v.description("Displays a tiny icon to the left of the author's name."),
                  ),
                  author_link: v.pipe(
                    v.string(),
                    v.description(
                      "Providing this makes the author's name clickable and points to the provided link.",
                    ),
                  ),
                  author_name: v.pipe(v.string(), v.description('Name of the author.')),
                  collapsed: v.pipe(
                    v.boolean(),
                    v.description(
                      'Causes the image, audio, and video sections to be displayed as collapsed when set to true.',
                    ),
                  ),
                  color: v.pipe(
                    v.string(),
                    v.description(
                      "See <a href='https://developer.mozilla.org/en-US/docs/Web/CSS/background-color'>background-css</a> for the supported colors.",
                    ),
                  ),
                  fields: v.array(
                    v.object({
                      short: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description('Whether this field should be a short field.'),
                        ),
                      ),
                      title: v.pipe(v.string(), v.description('The title of this field.')),
                      value: v.pipe(
                        v.string(),
                        v.description(
                          'The value of this field, displayed underneath the title value.',
                        ),
                      ),
                    }),
                  ),
                  image_url: v.pipe(
                    v.string(),
                    v.description('The URL of the image to display in the attachment.'),
                  ),
                  message_link: v.pipe(
                    v.string(),
                    v.description(
                      'Only applicable if the `ts` field is provided, as it makes the time clickable to this link.',
                    ),
                  ),
                  text: v.pipe(v.string(), v.description('The text to display in the attachment.')),
                  thumb_url: v.pipe(
                    v.string(),
                    v.description(
                      'The URL of a thumbnail image to display to the left of the attachment text.',
                    ),
                  ),
                  title: v.pipe(
                    v.string(),
                    v.description(
                      'Title to display for this attachment, displays under the author.',
                    ),
                  ),
                  title_link: v.pipe(
                    v.string(),
                    v.description(
                      'Providing this makes the title clickable, pointing to this link.',
                    ),
                  ),
                  title_link_download: v.pipe(
                    v.boolean(),
                    v.description(
                      'When this is true, a download icon appears and clicking this saves the link to file.',
                    ),
                  ),
                  ts: v.pipe(
                    v.string(),
                    v.description('Displays the time next to the text portion.'),
                  ),
                  video_url: v.pipe(
                    v.string(),
                    v.description(
                      "Video file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video'>HTML video element</a> for information.",
                    ),
                  ),
                }),
              ),
            ),
          ),
          customFields: v.optional(
            v.pipe(
              v.object({}),
              v.description(
                "Custom fields for the message, such as a priority. Custom fields must be enabled, and the value must match the validation defined in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
              ),
              v.metadata({ examples: [{ priority: 'high' }] }),
            ),
          ),
        }),
      ]),
    )
    .output(
      v.partial(
        v.object({
          ts: v.pipe(v.number(), v.integer()),
          channel: v.string(),
          message: v.partial(
            v.object({
              alias: v.string(),
              msg: v.string(),
              attachments: v.array(v.object({})),
              parseUrls: v.boolean(),
              groupable: v.boolean(),
              emoji: v.string(),
              ts: v.string(),
              u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
              rid: v.string(),
              _id: v.string(),
              _updatedAt: v.string(),
              md: v.array(v.object({})),
              mentions: v.array(v.object({})),
              channels: v.array(v.object({})),
              urls: v.array(v.object({})),
            }),
          ),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        roomId: v.string(),
        searchText: v.string(),
      }),
    )
    .output(
      v.partial(
        v.object({
          messages: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                rid: v.string(),
                msg: v.string(),
                ts: v.string(),
                u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
                mentions: v.array(v.object({})),
                channels: v.array(v.object({})),
                _updatedAt: v.string(),
                score: v.number(),
              }),
            ),
          ),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        message: v.pipe(
          v.object({
            t: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The message type, for example `e2e`. A system message type, such as `uj`, fails.',
                ),
              ),
            ),
            rid: v.pipe(v.string(), v.description('The room ID where the message is to be sent.')),
            msg: v.optional(v.pipe(v.string(), v.description('The message text to send.'))),
            alias: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The name to display on the message instead of your name. Your username is still displayed. Requires the `message-impersonate` permission.',
                ),
              ),
            ),
            emoji: v.optional(
              v.pipe(v.string(), v.description('An emoji to display as the message avatar.')),
            ),
            avatar: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The URL of an image to display as the message avatar. Requires the `message-impersonate` permission.',
                ),
              ),
            ),
            attachments: v.optional(
              v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      audio_url: v.pipe(
                        v.string(),
                        v.description(
                          "Audio file to attach. See <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio' target='_blank'>HTML audio element</a> for information.",
                        ),
                      ),
                      author_icon: v.pipe(
                        v.string(),
                        v.description("Displays a tiny icon to the left of the author's name."),
                      ),
                      author_link: v.pipe(
                        v.string(),
                        v.description(
                          'Providing this makes the author name clickable and points to this link.',
                        ),
                      ),
                      author_name: v.pipe(v.string(), v.description('Name of the author.')),
                      collapsed: v.pipe(
                        v.boolean(),
                        v.description(
                          'Causes the image, audio, and video sections to be displayed as collapsed when set to true.',
                        ),
                      ),
                      color: v.pipe(
                        v.string(),
                        v.description(
                          "See <a href='https://developer.mozilla.org/en-US/docs/Web/CSS/background-color' target='_blank'>background-css</a> for the supported format.",
                        ),
                      ),
                      fields: v.array(
                        v.object({
                          short: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description('Whether this field should be a short field.'),
                            ),
                          ),
                          title: v.pipe(v.string(), v.description('The title of this field.')),
                          value: v.pipe(
                            v.string(),
                            v.description(
                              'The value of this field, displayed underneath the title value.',
                            ),
                          ),
                        }),
                      ),
                      image_url: v.pipe(
                        v.string(),
                        v.description('The URL of the image to display in the attachment.'),
                      ),
                      message_link: v.pipe(
                        v.string(),
                        v.description(
                          'Only applicable if the `ts` parameter is provided, as it makes the time clickable to this link.',
                        ),
                      ),
                      text: v.pipe(
                        v.string(),
                        v.description('The text to display in the attachment.'),
                      ),
                      thumb_url: v.pipe(
                        v.string(),
                        v.description(
                          'The URL of a thumbnail image to display to the left of the attachment text.',
                        ),
                      ),
                      title: v.pipe(
                        v.string(),
                        v.description(
                          'Title to display for this attachment, displays under the author.',
                        ),
                      ),
                      title_link: v.pipe(
                        v.string(),
                        v.description(
                          'Providing this makes the title clickable, pointing to this link.',
                        ),
                      ),
                      title_link_download: v.pipe(
                        v.boolean(),
                        v.description(
                          'When this is true, a download icon appears and clicking this saves the link to file.',
                        ),
                      ),
                      ts: v.pipe(
                        v.string(),
                        v.description('Displays the time next to the text portion.'),
                      ),
                      video_url: v.pipe(
                        v.string(),
                        v.description(
                          "Video file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video' target='_blank'>HTML video element</a> for information.",
                        ),
                      ),
                    }),
                  ),
                ),
                v.description('An array of attachment objects with the following properties.'),
              ),
            ),
            tmid: v.optional(
              v.pipe(v.string(), v.description('The ID of the message to reply to in a thread.')),
            ),
            tshow: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Set to `true` to also show the thread reply in the room. Requires `tmid`.',
                ),
              ),
            ),
            blocks: v.optional(
              v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      type: v.string(),
                      text: v.partial(v.object({ type: v.string(), text: v.string() })),
                      fields: v.array(v.partial(v.object({ type: v.string(), text: v.string() }))),
                    }),
                  ),
                ),
                v.description(
                  "An array of UI Kit blocks to display in the message. See the **Message with Blocks** example and the <a href='https://developer.rocket.chat/docs/blocks' target='_blank'>Apps-Engine UI Blocks documentation</a>.\n\nThe request fails if:\n* `blocks` is not an array of objects.\n* The `elements` of an `actions` or `context` block is missing or is not an array of objects.\n* The `fields` of a `section` block is not an array of objects.\n* An `input` block has no `element` object.\n* A `linear_scale` element has a non-numeric `minValue` or `maxValue`, or more than 100 points.\n* An `appId` contains characters other than letters, digits, `-`, and `_`.\n* A block is nested more than 10 levels deep.\n\nBlocks with an unknown `type` or an unexpected `text` shape are saved as sent.",
                ),
              ),
            ),
            customFields: v.optional(
              v.pipe(
                v.object({}),
                v.description(
                  "Custom fields for the message, such as a priority. Custom fields must be enabled, and the value must match the validation defined in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
                ),
                v.metadata({ examples: [{ priority: 'high' }] }),
              ),
            ),
            _id: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  "The ID to give the new message. It must not match the ID of an existing message. If you don't send it, the server generates one.",
                ),
                v.metadata({ examples: ['Kx7Pq2LmZr4TnB9vW'] }),
              ),
            ),
            location: v.optional(
              v.pipe(
                v.object({}),
                v.description(
                  "A GeoJSON geometry to attach to the message, such as a `Point` with `coordinates` as `[longitude, latitude]`. Invalid GeoJSON, or a longitude or latitude out of range, fails. The server doesn't check the coordinate order, so swapped coordinates that are still in range are saved without an error. The web client shows a `Point` as a **Shared location** link to a map.",
                ),
                v.metadata({ examples: [{ type: 'Point', coordinates: [-46.6333, -23.5505] }] }),
              ),
            ),
            groupable: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  "Set to `false` to show the message with its own header instead of grouping it with the sender's previous message.",
                ),
                v.metadata({ examples: [false] }),
              ),
            ),
            parseUrls: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Set to `false` to stop the server from extracting URLs from the message text. The message is saved with no `urls` entries and no link preview. Links in the message markdown (`md`) are still parsed.',
                ),
                v.metadata({ examples: [true] }),
              ),
            ),
            text: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'A separate text field that the server saves as sent. It is not an alias of `msg`: the server does not generate `md` from it, and the web client does not display it. Use `msg` for the message text.',
                ),
                v.metadata({ examples: ['Hello from the API'] }),
              ),
            ),
            e2e: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The encryption state of an end-to-end encrypted message: `pending` or `done`.',
                ),
                v.metadata({ examples: ['pending'] }),
              ),
            ),
            e2eMentions: v.optional(
              v.pipe(
                v.object({}),
                v.description(
                  'Mentions in an end-to-end encrypted message, as `e2eUserMentions` and `e2eChannelMentions` arrays.',
                ),
                v.metadata({
                  examples: [{ e2eUserMentions: ['@john.doe'], e2eChannelMentions: [] }],
                }),
              ),
            ),
            content: v.optional(
              v.pipe(
                v.object({}),
                v.description(
                  'The encrypted content of an end-to-end encrypted message. Set `algorithm` to `rc.v1.aes-sha2` or `rc.v2.aes-sha2`, and `ciphertext` to the encrypted text. With `rc.v2.aes-sha2`, also send `iv` and `kid`. The server saves the object as sent and does not validate its properties.',
                ),
                v.metadata({
                  examples: [
                    {
                      algorithm: 'rc.v2.aes-sha2',
                      ciphertext: 'kTnW8xZq0r2YbPpL3sVd',
                      iv: 'c2FtcGxlLWl2LXZhbHVl',
                      kid: 'a1b2c3d4-kid',
                    },
                  ],
                }),
              ),
            ),
          }),
          v.description(
            'Accepts only the properties listed here. Any other property, such as an unknown property or one that only the server sets (for example `u`, `ts`, `md`, `urls`, or `pinned`), fails.',
          ),
        ),
        previewUrls: v.optional(
          v.pipe(v.array(v.string()), v.description('The URLs in `msg` to preview.')),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          message: v.partial(
            v.object({
              rid: v.string(),
              msg: v.string(),
              ts: v.string(),
              u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
              md: v.array(v.object({})),
              mentions: v.array(v.object({})),
              channels: v.array(v.object({})),
              urls: v.array(v.object({})),
              _updatedAt: v.string(),
              _id: v.string(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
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
    .input(v.object({ messageId: v.pipe(v.string(), v.description('The message ID to star.')) }))
    .output(v.partial(v.object({ success: v.boolean() }))),
  postApiV1ChatUnStarMessage: oc
    .route({
      method: 'POST',
      path: '/api/v1/chat.unStarMessage',
      tags: ['Chat'],
      summary: 'Unstar Message',
      description:
        'Unstar a message.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n| 0.59.0           | Added       |',
    })
    .input(v.object({ messageId: v.pipe(v.string(), v.description('The message ID to unstar.')) }))
    .output(v.partial(v.object({ success: v.boolean() }))),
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
      v.object({
        sort: v.optional(v.any()),
        rid: v.pipe(v.string(), v.metadata({ examples: ['J8Sqi5zPw62WgE4Md'] })),
        updatedSince: v.pipe(v.string(), v.metadata({ examples: ['2026-01-01T00:00:00Z'] })),
      }),
    )
    .output(
      v.partial(
        v.object({
          threads: v.partial(
            v.object({
              update: v.array(
                v.partial(
                  v.object({
                    _id: v.string(),
                    rid: v.string(),
                    msg: v.string(),
                    ts: v.string(),
                    u: v.partial(
                      v.object({ _id: v.string(), username: v.string(), name: v.string() }),
                    ),
                    _updatedAt: v.string(),
                    mentions: v.array(v.object({})),
                    channels: v.array(v.object({})),
                    replies: v.array(v.string()),
                    tcount: v.pipe(v.number(), v.integer()),
                    tlm: v.string(),
                  }),
                ),
              ),
              remove: v.array(
                v.partial(
                  v.object({
                    _id: v.string(),
                    rid: v.string(),
                    msg: v.string(),
                    ts: v.string(),
                    u: v.partial(
                      v.object({ _id: v.string(), username: v.string(), name: v.string() }),
                    ),
                    _updatedAt: v.string(),
                    mentions: v.array(v.object({})),
                    channels: v.array(v.object({})),
                    replies: v.array(v.string()),
                    tcount: v.pipe(v.number(), v.integer()),
                    tlm: v.string(),
                    _deletedAt: v.string(),
                    __collection__: v.string(),
                  }),
                ),
              ),
            }),
          ),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.any()),
        updatedSince: v.string(),
        tmid: v.string(),
      }),
    )
    .output(
      v.partial(
        v.object({
          messages: v.partial(
            v.object({
              update: v.array(
                v.partial(
                  v.object({
                    _id: v.string(),
                    rid: v.string(),
                    tmid: v.string(),
                    msg: v.string(),
                    ts: v.string(),
                    u: v.partial(
                      v.object({ _id: v.string(), username: v.string(), name: v.string() }),
                    ),
                    _updatedAt: v.string(),
                    mentions: v.array(v.object({})),
                    channels: v.array(v.object({})),
                  }),
                ),
              ),
              remove: v.array(v.object({})),
            }),
          ),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        roomId: v.string(),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        lastUpdate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        fromTs: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        next: v.optional(v.string()),
        previous: v.optional(v.string()),
        type: v.optional(v.picklist(['UPDATED', 'DELETED'])),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(
            v.object({
              updated: v.array(
                v.partial(
                  v.object({
                    _id: v.string(),
                    rid: v.string(),
                    u: v.partial(
                      v.object({ _id: v.string(), username: v.string(), name: v.string() }),
                    ),
                    msg: v.string(),
                    ts: v.string(),
                    _updatedAt: v.string(),
                    alias: v.string(),
                    token: v.string(),
                    unread: v.boolean(),
                    urls: v.array(v.object({})),
                    mentions: v.array(v.object({})),
                    channels: v.array(v.object({})),
                    md: v.array(
                      v.partial(
                        v.object({
                          type: v.string(),
                          value: v.array(
                            v.partial(v.object({ type: v.string(), value: v.string() })),
                          ),
                        }),
                      ),
                    ),
                    t: v.string(),
                    groupable: v.boolean(),
                  }),
                ),
              ),
              deleted: v.array(
                v.object({
                  _id: v.string(),
                  _deletedAt: v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                }),
              ),
              cursor: v.partial(
                v.object({ next: v.nullable(v.string()), previous: v.nullable(v.string()) }),
              ),
            }),
          ),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        roomId: v.pipe(v.string(), v.metadata({ examples: ['Xnb2kLD2Pnhdwe3RH'] })),
        url: v.pipe(
          v.string(),
          v.metadata({ examples: ['http://www.w3schools.com/tags/movie.mp4'] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          urlPreview: v.partial(
            v.object({
              url: v.string(),
              meta: v.partial(v.object({})),
              headers: v.partial(v.object({ contentLength: v.string(), contentType: v.string() })),
              ignoreParse: v.boolean(),
            }),
          ),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        roomId: v.pipe(v.string(), v.description('The direct message room ID.')),
        block: v.pipe(
          v.boolean(),
          v.description('Set to `true` to block the other user, or `false` to unblock them.'),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
  postApiV1DmClose: oc
    .route({
      method: 'POST',
      path: '/api/v1/dm.close',
      tags: ['Direct Messages'],
      summary: 'Close DM',
      description:
        "Removes the direct message from the user's list of direct messages.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n| 0.48.0       | Added       |",
    })
    .input(v.object({ roomId: v.pipe(v.string(), v.description('The room ID.')) }))
    .output(v.partial(v.object({ success: v.boolean() }))),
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
    .input(v.object({ roomId: v.string(), userId: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          joined: v.boolean(),
          members: v.pipe(v.number(), v.integer()),
          unreads: v.pipe(v.number(), v.integer()),
          unreadsFrom: v.string(),
          msgs: v.pipe(v.number(), v.integer()),
          latest: v.string(),
          userMentions: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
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
      v.union([
        v.object({
          username: v.pipe(
            v.string(),
            v.description('The username of the user to open a direct message session.'),
            v.metadata({ examples: ['kim.dok'] }),
          ),
          excludeSelf: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Creates the direct message session excluding the current authenticated user. Requires the `create-d-other-users` permission. Without it, the request fails with `error-not-allowed`. With a single `username`, the request fails with `error-invalid-user`. Use `usernames` with at least two usernames instead.',
              ),
              v.metadata({ examples: [false] }),
            ),
          ),
        }),
        v.object({
          usernames: v.pipe(
            v.string(),
            v.description(
              'Comma-separated list of usernames to open a multiple direct message session.',
            ),
            v.metadata({ examples: ['kim.dok,g1'] }),
          ),
          excludeSelf: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Creates the direct message session excluding the current authenticated user. Requires the `create-d-other-users` permission. Without it, the request fails with `error-not-allowed`. Include at least two usernames. A single username, in `username` or `usernames`, fails with `error-invalid-user`. An empty `usernames` value fails with `invalid username`.',
              ),
              v.metadata({ examples: [true] }),
            ),
          ),
        }),
      ]),
    )
    .output(
      v.partial(
        v.object({
          room: v.partial(
            v.object({
              _id: v.string(),
              t: v.string(),
              rid: v.string(),
              usernames: v.array(v.string()),
            }),
          ),
          success: v.boolean(),
        }),
      ),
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
      v.union([
        v.object({
          roomId: v.pipe(
            v.string(),
            v.description(
              "The room ID of the DM. This parameter is required if you don't enter the `username` parameter.",
            ),
          ),
        }),
        v.object({
          username: v.pipe(v.string(), v.description('The username of the user in the DM.')),
        }),
      ]),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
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
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.any()),
        typeGroup: v.optional(v.string()),
        name: v.optional(v.string()),
        roomId: v.optional(v.string()),
        username: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          files: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                name: v.string(),
                size: v.pipe(v.number(), v.integer()),
                type: v.string(),
                rid: v.string(),
                userId: v.string(),
                store: v.string(),
                _updatedAt: v.string(),
                complete: v.boolean(),
                etag: v.string(),
                path: v.string(),
                progress: v.pipe(v.number(), v.integer()),
                token: v.string(),
                uploadedAt: v.string(),
                uploading: v.boolean(),
                url: v.string(),
                typeGroup: v.string(),
                user: v.partial(
                  v.object({ _id: v.string(), username: v.string(), name: v.string() }),
                ),
              }),
            ),
          ),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        roomId: v.string(),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.any()),
        latest: v.optional(v.string()),
        oldest: v.optional(v.string()),
        inclusive: v.optional(v.string()),
        showThreadMessages: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        unreads: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          messages: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                rid: v.string(),
                msg: v.string(),
                ts: v.string(),
                u: v.partial(v.object({ _id: v.string(), username: v.string() })),
                _updatedAt: v.string(),
                t: v.string(),
                groupable: v.boolean(),
              }),
            ),
          ),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.any()),
      }),
    )
    .output(
      v.partial(
        v.object({
          ims: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                t: v.string(),
                usernames: v.array(v.string()),
                usersCount: v.pipe(v.number(), v.integer()),
                msgs: v.pipe(v.number(), v.integer()),
                ts: v.string(),
                uids: v.array(v.string()),
                default: v.boolean(),
                ro: v.boolean(),
                sysMes: v.boolean(),
                _updatedAt: v.string(),
                _USERNAMES: v.array(v.string()),
                lastMessage: v.partial(
                  v.object({
                    rid: v.string(),
                    msg: v.string(),
                    ts: v.string(),
                    u: v.partial(
                      v.object({ _id: v.string(), username: v.string(), name: v.string() }),
                    ),
                    _id: v.string(),
                    _updatedAt: v.string(),
                    urls: v.array(v.partial(v.object({ url: v.string(), meta: v.object({}) }))),
                    mentions: v.array(v.object({})),
                    channels: v.array(v.object({})),
                    md: v.array(
                      v.partial(
                        v.object({
                          type: v.string(),
                          value: v.array(
                            v.partial(
                              v.object({
                                type: v.string(),
                                value: v.array(
                                  v.partial(
                                    v.object({
                                      type: v.string(),
                                      value: v.string(),
                                      src: v.partial(
                                        v.object({ type: v.string(), value: v.string() }),
                                      ),
                                      label: v.array(
                                        v.partial(
                                          v.object({ type: v.string(), value: v.string() }),
                                        ),
                                      ),
                                    }),
                                  ),
                                ),
                              }),
                            ),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
                lm: v.string(),
              }),
            ),
          ),
          offset: v.pipe(v.number(), v.integer()),
          count: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.any()),
      }),
    )
    .output(
      v.partial(
        v.object({
          ims: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                t: v.string(),
                usernames: v.array(v.string()),
                usersCount: v.pipe(v.number(), v.integer()),
                msgs: v.pipe(v.number(), v.integer()),
                ts: v.string(),
                uids: v.array(v.string()),
                encrypted: v.boolean(),
                default: v.boolean(),
                ro: v.boolean(),
                sysMes: v.boolean(),
                _updatedAt: v.string(),
                _USERNAMES: v.array(v.string()),
                e2eKeyId: v.string(),
                lastMessage: v.partial(
                  v.object({
                    _id: v.string(),
                    rid: v.string(),
                    msg: v.string(),
                    ts: v.string(),
                    u: v.partial(
                      v.object({ _id: v.string(), username: v.string(), name: v.string() }),
                    ),
                    _updatedAt: v.string(),
                    urls: v.array(v.object({})),
                    mentions: v.array(
                      v.partial(
                        v.object({
                          _id: v.string(),
                          username: v.string(),
                          name: v.string(),
                          type: v.string(),
                        }),
                      ),
                    ),
                    channels: v.array(v.object({})),
                    md: v.array(
                      v.partial(
                        v.object({
                          type: v.string(),
                          value: v.array(
                            v.partial(v.object({ type: v.string(), value: v.string() })),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
                lm: v.string(),
                topic: v.string(),
              }),
            ),
          ),
          offset: v.pipe(v.number(), v.integer()),
          count: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.any()),
        roomId: v.optional(v.string()),
        username: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          members: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                username: v.string(),
                status: v.string(),
                name: v.string(),
                utcOffset: v.pipe(v.number(), v.integer()),
                statusText: v.string(),
              }),
            ),
          ),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        roomId: v.optional(v.string()),
        username: v.optional(v.string()),
        mentionIds: v.optional(v.string()),
        starredIds: v.optional(v.string()),
        pinned: v.optional(v.string()),
        sort: v.optional(v.any()),
      }),
    )
    .output(
      v.partial(
        v.object({
          messages: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                rid: v.string(),
                msg: v.string(),
                ts: v.string(),
                u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
                _updatedAt: v.string(),
                urls: v.array(v.object({})),
                mentions: v.array(v.object({})),
                channels: v.array(v.object({})),
                md: v.array(
                  v.partial(
                    v.object({
                      type: v.string(),
                      value: v.array(v.partial(v.object({ type: v.string(), value: v.string() }))),
                    }),
                  ),
                ),
              }),
            ),
          ),
          count: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
          total: v.pipe(v.number(), v.integer()),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        roomId: v.string(),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.any()),
      }),
    )
    .output(
      v.partial(
        v.object({
          messages: v.array(
            v.partial(
              v.object({
                _id: v.string(),
                rid: v.string(),
                msg: v.string(),
                ts: v.string(),
                u: v.partial(v.object({ _id: v.string(), username: v.string() })),
                _updatedAt: v.string(),
                t: v.string(),
                groupable: v.boolean(),
              }),
            ),
          ),
          success: v.boolean(),
        }),
      ),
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
    .input(v.object({ roomId: v.pipe(v.string(), v.description('The room ID.')) }))
    .output(v.partial(v.object({ success: v.boolean() }))),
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
      v.object({
        roomId: v.pipe(v.string(), v.description('The room ID of the direct message.')),
        topic: v.pipe(v.string(), v.description('The topic of the DM.')),
      }),
    )
    .output(v.partial(v.object({ topic: v.string(), success: v.boolean() }))),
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
      v.partial(
        v.object({
          providers: v.pipe(
            v.record(
              v.string(),
              v.partial(
                v.object({
                  name: v.pipe(v.string(), v.description('The provider name.')),
                  displayName: v.pipe(
                    v.string(),
                    v.description('The provider name to display in the UI.'),
                  ),
                }),
              ),
            ),
            v.description('The registered providers, keyed by provider name.'),
          ),
          success: v.boolean(),
        }),
      ),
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
    .input(v.object({ targetLanguage: v.string() }))
    .output(
      v.partial(
        v.object({
          languages: v.array(
            v.partial(
              v.object({ name: v.string(), supports_formality: v.boolean(), language: v.string() }),
            ),
          ),
          success: v.boolean(),
        }),
      ),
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
      v.object({
        roomId: v.pipe(v.string(), v.description("The room's id to apply setting.")),
        field: v.pipe(v.string(), v.description("The setting to apply to user's subscription.")),
        value: v.pipe(
          v.boolean(),
          v.description(
            'Boolean if the setting is autoTranslate and a string (the language) if the setting is autoTranslateLanguage.',
          ),
        ),
        defaultLanguage: v.optional(v.pipe(v.string(), v.description('The default language.'))),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean() }))),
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
      v.object({
        messageId: v.pipe(v.string(), v.description("The message's id to be translated.")),
        targetLanguage: v.optional(
          v.pipe(
            v.string(),
            v.description('The target language that the message will be translated.'),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          message: v.partial(
            v.object({
              _id: v.string(),
              rid: v.string(),
              msg: v.string(),
              ts: v.string(),
              u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
              _updatedAt: v.string(),
              mentions: v.array(v.object({})),
              channels: v.array(v.object({})),
              translations: v.partial(v.object({ en: v.string() })),
            }),
          ),
          success: v.boolean(),
        }),
      ),
    ),
}
