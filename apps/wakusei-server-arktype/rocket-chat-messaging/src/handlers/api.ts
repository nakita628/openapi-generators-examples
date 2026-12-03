import { os } from '@orpc/server'
import { type } from 'arktype'

export const postApiV1ChatDelete = os
  .route({
    method: 'POST',
    path: '/api/v1/chat.delete',
    tags: ['Chat'],
    summary: 'Delete Chat Message',
    description:
      "Delete a chat message. Users can delete messages only in the following cases:\n  * The **Allow Message Deleting** setting is enabled in the workspace's **Message** settings.\n  * If the **Block Message Deleting After (n) Minutes** message setting has a non-zero value, the `bypass-time-limit-edit-and-delete` permission is required to delete messages after the defined time limit.\n  * In read-only rooms, the `post-readonly` permission is required to delete messages, or the user must be unmuted.\n  * The `delete-own-message` permission is required to delete users' own messages.\n  * The `delete-message` permission is required for users to delete messages from other users.\n\nYou can delete a message by its `roomId` and `msgId`, or delete a message by its `fileId` to remove the message that holds an uploaded file.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n| 8.6.0            | Added `fileId` to delete a message by the file it contains. |\n| 0.48.0           | Added       |\n",
  })
  .input(
    type({
      'roomId?': type('string').describe('The room ID. Required when deleting by `msgId`.'),
      'msgId?': type('string').describe(
        'The ID of the message to delete. Required together with `roomId`.',
      ),
      'fileId?': type('string').describe(
        'The ID of the uploaded file whose message you want to delete. Use this instead of `roomId` and `msgId` to delete the message that contains the file.',
      ),
      'asUser?': type('boolean').describe(
        'Should the message be deleted as the user who sent it? It is `false` by default.',
      ),
    }).describe('Provide either `roomId` and `msgId` together, or `fileId` on its own.'),
  )
  .output(
    type({
      '_id?': 'string',
      'ts?': 'string',
      'message?': type({
        '_id?': 'string',
        'rid?': 'string',
        'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChatReact = os
  .route({
    method: 'POST',
    path: '/api/v1/chat.react',
    tags: ['Chat'],
    summary: 'React to Message',
    description:
      'React or unreact to a chat message.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|0.64.0            | Added parameter "shouldReact" to make endpoint work like a setter|\n|0.63.0            | Emoji has to exist                                               |\n|0.62.2            |Added                                                             |',
  })
  .input(
    type({
      messageId: type('string').describe('The message ID to react to.'),
      'emoji?': type('string').describe(
        "The emoji to react with. It's required if you aren't using the `reaction` parameter.",
      ),
      'reaction?': type('string').describe(
        "The reaction to use. It's required if you aren't using the `emoji` parameter.",
      ),
      'shouldReact?': type('boolean').describe(
        'Boolean to specify if the reaction should be added or removed.',
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChatUpdate = os
  .route({
    method: 'POST',
    path: '/api/v1/chat.update',
    tags: ['Chat'],
    summary: 'Update Message',
    description:
      'Update a specific message.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n| 6.12.0           | Fixed `customFields` not updating if `text` was unchanged |\n| 6.4.0            | Add previewUrls param       |        \n| 0.49.0           | Added       |',
  })
  .input(
    type({
      roomId: type('string').describe('The room ID where the message is.'),
      msgId: type('string').describe('The message ID to update.'),
      text: type('string').describe('Updated text for the message.'),
      'previewUrls?': type('string[]').describe(
        'An array to define which URL previews should be retrieved from each message.',
      ),
      'customFields?': type({}).describe(
        "You can add custom fields for messages. For example, set priorities for messages.\n\nYou must enable this option and define the validation in the workspace settings. See the <a href='https://docs.rocket.chat/use-rocket.chat/workspace-administration/settings/message' target='_blank'>Message</a> settings for further information.",
      ),
    }),
  )
  .output(
    type({
      'message?': type({
        '_id?': 'string',
        'rid?': 'string',
        'msg?': 'string',
        'ts?': 'string',
        'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
        '_updatedAt?': 'string',
        'urls?': type(
          type({ 'url?': 'string', 'meta?': type({}), 'ignoreParse?': 'boolean' }),
        ).array(),
        'mentions?': type(type({})).array(),
        'channels?': type(type({})).array(),
        'md?': type(
          type({
            'type?': 'string',
            'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
          }),
        ).array(),
        'editedAt?': 'string',
        'editedBy?': type({ '_id?': 'string', 'username?': 'string' }),
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChatReportMessage = os
  .route({
    method: 'POST',
    path: '/api/v1/chat.reportMessage',
    tags: ['Chat'],
    summary: 'Report Message',
    description:
      "<a href='https://docs.rocket.chat/docs/message-actions#report-a-message-or-user' target='_blank'>Report</a> a specific message.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n| 0.64.0           | Added       |",
  })
  .input(
    type({
      messageId: type('string').describe('The message ID to report.'),
      description: type('string').describe('The description of report.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChatFollowMessage = os
  .route({
    method: 'POST',
    path: '/api/v1/chat.followMessage',
    tags: ['Chat'],
    summary: 'Follow Message',
    description:
      'Follow a message to receive notifications.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n| 8.9.0            | Changed the rate limit to 5 requests every 5 seconds per client IP address. |\n| 1.0.0            | Added       |',
  })
  .input(type({ mid: type('string').describe('The `id` of the message to follow.') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChatUnfollowMessage = os
  .route({
    method: 'POST',
    path: '/api/v1/chat.unfollowMessage',
    tags: ['Chat'],
    summary: 'Unfollow Message',
    description:
      'Unfollow a message.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n| 8.9.0            | Changed the rate limit to 5 requests every 5 seconds per client IP address. |\n| 1.0.0            | Added       |',
  })
  .input(type({ mid: type('string').describe('The message ID to unfollow.') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChatGetMessage = os
  .route({
    method: 'GET',
    path: '/api/v1/chat.getMessage',
    tags: ['Chat'],
    summary: 'Get Message',
    description:
      'Get a single chat message. You must have permission to access the room where the message resides.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n| 0.47.0       | Added       |',
  })
  .input(type({ msgId: type('string') }))
  .output(
    type({
      'message?': type({
        '_id?': 'string',
        'rid?': 'string',
        'msg?': 'string',
        'alias?': 'string',
        'ts?': 'string',
        'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
        '_updatedAt?': 'string',
        'reactions?': type({ ':frowning2:?': type({ 'usernames?': 'string[]' }) }),
        'mentions?': type(type({})).array(),
        'channels?': type(type({})).array(),
        'starred?': type({ '_id?': 'string' }),
        't?': 'string',
        'groupable?': 'boolean',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChatGetThreadsList = os
  .route({
    method: 'GET',
    path: '/api/v1/chat.getThreadsList',
    tags: ['Chat'],
    summary: 'List Threads',
    description:
      "Get a list of the <a href='https://docs.rocket.chat/docs/threads' target='_blank'>thread</a> conversations in a room.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n|1.0.0             | Added       |",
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
      rid: type('string'),
      'type?': type('string'),
      'text?': type('string'),
    }),
  )
  .output(
    type({
      'threads?': type(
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
          'reactions?': type({ ':smile:?': type({ 'usernames?': 'string[]' }) }),
          'starred?': type(type({})).array(),
          'pinned?': 'boolean',
          'pinnedAt?': 'string',
          'pinnedBy?': type({ '_id?': 'string', 'username?': 'string' }),
          'replies?': 'string[]',
          'tcount?': 'number.integer',
          'tlm?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChatGetDeletedMessages = os
  .route({
    method: 'GET',
    path: '/api/v1/chat.getDeletedMessages',
    tags: ['Chat'],
    summary: 'Get Deleted Messages',
    description:
      'Get deleted messages from a specific date.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n| 0.73.0           | Added       |',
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
      since: type('string'),
      roomId: type('string'),
    }),
  )
  .output(
    type({
      'messages?': type(type({ '_id?': 'string' })).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChatGetDiscussions = os
  .route({
    method: 'GET',
    path: '/api/v1/chat.getDiscussions',
    tags: ['Chat'],
    summary: 'Get Discussions of A Room',
    description:
      "Gets the <a href='https://docs.rocket.chat/docs/discussions' target='_blank'>discussions</a> in a room. \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n| 2.4.0            | Added       |",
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
      'text?': type('string'),
    }),
  )
  .output(
    type({
      'messages?': type(
        type({
          '_id?': 'string',
          't?': 'string',
          'rid?': 'string',
          'ts?': 'string',
          'msg?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          'groupable?': 'boolean',
          'drid?': 'string',
          '_updatedAt?': 'string',
          'dcount?': 'number.integer',
          'dlm?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChatGetMentionedMessages = os
  .route({
    method: 'GET',
    path: '/api/v1/chat.getMentionedMessages',
    tags: ['Chat'],
    summary: 'Get Mentioned Messages',
    description:
      'Get the messages in which you are mentioned (users are mentioned with the `@` symbol). Visit the [Messages](https://docs.rocket.chat/docs/messages#mention-users) user guide to learn more.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n| 2.2.0        | Added       |',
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
      'messages?': type(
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
              'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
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

export const getApiV1ChatGetMessageReadReceipts = os
  .route({
    method: 'GET',
    path: '/api/v1/chat.getMessageReadReceipts',
    tags: ['Chat'],
    summary: 'Get Message Read Receipts',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nGet the <a href=\'https://docs.rocket.chat/docs/message-actions#read-receipts\' target=\'_blank\'>read receipts</a> of messages.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n| 0.63.0          | Added       |',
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
      messageId: type('string'),
    }),
  )
  .output(
    type({
      'receipts?': type(
        type({
          '_id?': 'string',
          'roomId?': 'string',
          'userId?': 'string',
          'messageId?': 'string',
          'ts?': 'string',
          'user?': type({ 'username?': 'string', 'name?': 'string', '_id?': 'string' }),
        }),
      ).array(),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChatGetPinnedMessages = os
  .route({
    method: 'GET',
    path: '/api/v1/chat.getPinnedMessages',
    tags: ['Chat'],
    summary: 'Get Pinned Messages',
    description:
      "Get the <a href='https://docs.rocket.chat/docs/message-actions#pin-messages' target='_blank'>pinned messages</a> of a room. \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n| 2.0.0           | Added       |",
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
          'pinned?': 'boolean',
          'pinnedAt?': 'string',
          'pinnedBy?': type({ '_id?': 'string', 'username?': 'string' }),
          'reactions?': type({ ':smile:?': type({ 'usernames?': 'string[]' }) }),
          'starred?': type(type({})).array(),
          'replies?': 'string[]',
          'tcount?': 'number.integer',
          'tlm?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChatGetMessages = os
  .route({
    method: 'POST',
    path: '/api/v1/chat.getMessages',
    tags: ['Chat'],
    summary: 'Get Multiple Messages From Different Rooms',
    description:
      'Fetches up to 100 messages by ID in a single request. The messages can belong to different rooms. IDs that do not match a visible message are skipped. You must have access to every room containing the requested messages.\n\nThis endpoint replaces the `getMessages` Realtime API method, which was removed in 9.0.0.\n\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |',
  })
  .input(
    type({
      messageIds: type(
        type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        ).array(),
      )
        .and(type('1 <= unknown[] <= 100'))
        .describe('The IDs of the messages to fetch.'),
      '+': 'reject',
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
      ).array(),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChatGetStarredMessages = os
  .route({
    method: 'GET',
    path: '/api/v1/chat.getStarredMessages',
    tags: ['Chat'],
    summary: 'Get Starred Messages',
    description:
      "Get the <a href='https://docs.rocket.chat/docs/message-actions#star-messages' target='_blank'>starred messages</a> of the authenticated user in a room. \n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n| 2.2.0        | Added       |",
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
      'messages?': type(
        type({
          '_id?': 'string',
          't?': 'string',
          'rid?': 'string',
          'ts?': 'string',
          'msg?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          'groupable?': 'boolean',
          'drid?': 'string',
          '_updatedAt?': 'string',
          'dcount?': 'number.integer',
          'dlm?': 'string',
          'starred?': type(type({ '_id?': 'string' })).array(),
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChatGetThreadMessages = os
  .route({
    method: 'GET',
    path: '/api/v1/chat.getThreadMessages',
    tags: ['Chat'],
    summary: 'Get Thread Messages',
    description:
      "Get <a href='https://docs.rocket.chat/docs/threads' target='_blank'>thread</a> messages.\n\nUse `aroundId` to load the replies surrounding a specific message. When you provide `aroundId`, the server calculates the page offset around that message instead of using the requested `offset`, and returns the calculated value in the response. Hidden message-history records are excluded from the returned messages and pagination totals.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 8.8.0        | Added the `aroundId` parameter and excluded hidden message-history records from results and pagination totals |\n| 1.2.0        | Remove `tlm` field which is not supported |\n| 1.1.0        | Update example results - original message in thread is not returned |\n| 1.0.0        | Added       |",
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
      tmid: type('string'),
      'aroundId?': type('string'),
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
          'replies?': 'string[]',
          'tcount?': 'number.integer',
          'tlm?': 'string',
          'tmid?': 'string',
        }),
      ).array(),
      'count?': type('number.integer').describe(
        'The number of visible replies returned in this response.',
      ),
      'offset?': type('number.integer').describe(
        'The starting offset of the returned page. When you provide `aroundId`, this is the offset calculated by the server.',
      ),
      'total?': type('number.integer').describe(
        'The total number of visible replies in the thread. Hidden message-history records are excluded.',
      ),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChatReadThread = os
  .route({
    method: 'POST',
    path: '/api/v1/chat.readThread',
    tags: ['Chat'],
    summary: 'Mark Thread as Read',
    description:
      "Marks a single thread as read for the authenticated user and removes it from the unread thread list in the user's subscription.\n\nUse this endpoint when you need to mark one thread as read. The `subscriptions.read` endpoint operates on an entire room and cannot identify a single thread.\n\nThis endpoint replaces the `readThreads` realtime method, which was removed in 9.0.0.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n|8.8.0            | Added       |",
  })
  .input(
    type({
      tmid: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe("The ID of the thread's main message."),
      '+': 'reject',
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChatIgnoreUser = os
  .route({
    method: 'GET',
    path: '/api/v1/chat.ignoreUser',
    tags: ['Chat'],
    summary: 'Ignore User',
    description:
      'Ignore or unignore a user in chat.\n\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n| 0.64.0       | Added       |',
  })
  .input(
    type({
      rid: type('string'),
      userId: type('string'),
      ignore: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChatPinMessage = os
  .route({
    method: 'POST',
    path: '/api/v1/chat.pinMessage',
    tags: ['Chat'],
    summary: 'Pin Message',
    description:
      "<a href='https://docs.rocket.chat/docs/message-actions#pin-messages' target='_blank'>Pin</a> a chat message to the channel.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n| 0.59.0       | Added       |",
  })
  .input(type({ messageId: type('string').describe('The message ID that you want to pin.') }))
  .output(
    type({
      'message?': type({
        '_id?': 'string',
        't?': 'string',
        'rid?': 'string',
        'ts?': 'string',
        'msg?': 'string',
        'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
        'groupable?': 'boolean',
        'attachments?': type(
          type({
            'text?': 'string',
            'author_name?': 'string',
            'author_icon?': 'string',
            'ts?': 'string',
            'attachments?': type(type({})).array(),
          }),
        ).array(),
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChatUnPinMessage = os
  .route({
    method: 'POST',
    path: '/api/v1/chat.unPinMessage',
    tags: ['Chat'],
    summary: 'Unpin a message',
    description:
      'Remove a pinned message from the channel.\n\n### Changelog\n| Version      | Description | \n| -------------| ------------|\n| 0.59.0       | Added       |',
  })
  .input(type({ messageId: type('string').describe('The message ID you want to to unpin.') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChatPostMessage = os
  .route({
    method: 'POST',
    path: '/api/v1/chat.postMessage',
    tags: ['Chat'],
    summary: 'Post Message',
    description:
      "Send messages to channels or users on your workspace.\n\n**Note**: You can only send the `alias` and `avatar` properties if your user has the `message-impersonate` (**Impersonate other users**) permission. By default, only the `bot` and `app` roles have this permission.\n\nThe server removes markdown trees (`md` and `descriptionMd`) from `attachments` before it saves the message. It does not generate a new `md` for the attachment.\n\nThe request body accepts only the top-level properties listed here. Any other property, such as `blocks` or a message field that only the server sets (for example `pinned`, `u`, or `ts`), fails. To send blocks, use `chat.sendMessage`.\n\n### Change Log\n| Version | Description |\n| ------- |---------------------------------------------------------------------------- |\n| 9.0.0   | Stripped `md` and `descriptionMd` from `attachments` before saving the message. |\n| 6.8.0   | Added custom fields to messages.                                             |\n| 6.2.0   | Rejected request body properties that are not listed.                        |\n| 2.4.0   | Added validation on user's identity                                          |\n| 0.49.0  | The `channel` can now be a room's id.                                        |\n| 0.48.0  | Information about the sent message is now returned.                          |\n| 0.17.0  | Messages aren't always processed as from BOT and urls are parsed by default. |\n| 0.14.0  | Internally using `processWebhookMessage` which enabled more features.        |\n| 0.13.0  | Added                                                                        |",
  })
  .input(
    type(
      type({
        'alias?': type('string').describe(
          'The name to display on the message instead of your name. Your username is still displayed.',
        ),
        'avatar?': type('string').describe('The URL of an image to display as the message avatar.'),
        'emoji?': type('string').describe('An emoji to display as the message avatar.'),
        roomId: type('string | string[]').describe(
          'The room ID or an array of room IDs where the message is to be sent. You can also use a room name, with or without the `#` prefix, or a username with the `@` prefix. Cannot be combined with `channel`. With an array, the message is posted to each room, and the response describes only the first one.',
        ),
        'text?': type('string').describe('The message text to send.'),
        'parseUrls?': type('boolean').describe(
          'Set to `false` to stop the server from extracting URLs from `text`. The message is saved with no `urls` and no link preview. When the message has `attachments`, the default is `false`, and no link preview is generated even with `true`.',
        ),
        'attachments?': type(
          type({
            'audio_url?': type('string').describe(
              "Audio file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio'>HTML audio element</a> for information.",
            ),
            'author_icon?': type('string').describe(
              "Displays a tiny icon to the left of the author's name.",
            ),
            'author_link?': type('string').describe(
              "Providing this makes the author's name clickable and points to the provided link.",
            ),
            'author_name?': type('string').describe('Name of the author.'),
            'collapsed?': type('boolean').describe(
              'Causes the image, audio, and video sections to be displayed as collapsed when set to true.',
            ),
            'color?': type('string').describe(
              "See <a href='https://developer.mozilla.org/en-US/docs/Web/CSS/background-color'>background-css</a> for the supported colors.",
            ),
            'fields?': type(
              type({
                'short?': type('boolean').describe('Whether this field should be a short field.'),
                title: type('string').describe('The title of this field.'),
                value: type('string').describe(
                  'The value of this field, displayed underneath the title value.',
                ),
              }),
            ).array(),
            'image_url?': type('string').describe(
              'The URL of the image to display in the attachment.',
            ),
            'message_link?': type('string').describe(
              'Only applicable if the `ts` field is provided, as it makes the time clickable to this link.',
            ),
            'text?': type('string').describe('The text to display in the attachment.'),
            'thumb_url?': type('string').describe(
              'The URL of a thumbnail image to display to the left of the attachment text.',
            ),
            'title?': type('string').describe(
              'Title to display for this attachment, displays under the author.',
            ),
            'title_link?': type('string').describe(
              'Providing this makes the title clickable, pointing to this link.',
            ),
            'title_link_download?': type('boolean').describe(
              'When this is true, a download icon appears and clicking this saves the link to file.',
            ),
            'ts?': type('string').describe('Displays the time next to the text portion.'),
            'video_url?': type('string').describe(
              "Video file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video'>HTML video element</a> for information.",
            ),
          }),
        ).array(),
        'tmid?': type('string').describe(
          'The message ID of the original message to reply to or to create a thread on. Only available with `roomId`.',
        ),
        'customFields?': type({}).describe(
          "Custom fields for the message, such as a priority. Custom fields must be enabled, and the value must match the validation defined in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
        ),
      }),
    ).or(
      type({
        'alias?': type('string').describe(
          'The name to display on the message instead of your name. Your username is still displayed.',
        ),
        'avatar?': type('string').describe('The URL of an image to display as the message avatar.'),
        channel: type('string | string[]').describe(
          'The room ID or an array of room IDs where the message is to be sent. You can also use a room name, with or without the `#` prefix, or a username with the `@` prefix. Cannot be combined with `roomId`. With an array, the message is posted to each room, and the response describes only the first one.',
        ),
        'emoji?': type('string').describe('An emoji to display as the message avatar.'),
        'text?': type('string').describe('The message text to send.'),
        'parseUrls?': type('boolean').describe(
          'Set to `false` to stop the server from extracting URLs from `text`. The message is saved with no `urls` and no link preview. When the message has `attachments`, the default is `false`, and no link preview is generated even with `true`.',
        ),
        'attachments?': type(
          type({
            'audio_url?': type('string').describe(
              "Audio file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio'>HTML audio element</a> for information.",
            ),
            'author_icon?': type('string').describe(
              "Displays a tiny icon to the left of the author's name.",
            ),
            'author_link?': type('string').describe(
              "Providing this makes the author's name clickable and points to the provided link.",
            ),
            'author_name?': type('string').describe('Name of the author.'),
            'collapsed?': type('boolean').describe(
              'Causes the image, audio, and video sections to be displayed as collapsed when set to true.',
            ),
            'color?': type('string').describe(
              "See <a href='https://developer.mozilla.org/en-US/docs/Web/CSS/background-color'>background-css</a> for the supported colors.",
            ),
            'fields?': type(
              type({
                'short?': type('boolean').describe('Whether this field should be a short field.'),
                title: type('string').describe('The title of this field.'),
                value: type('string').describe(
                  'The value of this field, displayed underneath the title value.',
                ),
              }),
            ).array(),
            'image_url?': type('string').describe(
              'The URL of the image to display in the attachment.',
            ),
            'message_link?': type('string').describe(
              'Only applicable if the `ts` field is provided, as it makes the time clickable to this link.',
            ),
            'text?': type('string').describe('The text to display in the attachment.'),
            'thumb_url?': type('string').describe(
              'The URL of a thumbnail image to display to the left of the attachment text.',
            ),
            'title?': type('string').describe(
              'Title to display for this attachment, displays under the author.',
            ),
            'title_link?': type('string').describe(
              'Providing this makes the title clickable, pointing to this link.',
            ),
            'title_link_download?': type('boolean').describe(
              'When this is true, a download icon appears and clicking this saves the link to file.',
            ),
            'ts?': type('string').describe('Displays the time next to the text portion.'),
            'video_url?': type('string').describe(
              "Video file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video'>HTML video element</a> for information.",
            ),
          }),
        ).array(),
        'customFields?': type({}).describe(
          "Custom fields for the message, such as a priority. Custom fields must be enabled, and the value must match the validation defined in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
        ),
      }),
    ),
  )
  .output(
    type({
      'ts?': 'number.integer',
      'channel?': 'string',
      'message?': type({
        'alias?': 'string',
        'msg?': 'string',
        'attachments?': type(type({})).array(),
        'parseUrls?': 'boolean',
        'groupable?': 'boolean',
        'emoji?': 'string',
        'ts?': 'string',
        'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
        'rid?': 'string',
        '_id?': 'string',
        '_updatedAt?': 'string',
        'md?': type(type({})).array(),
        'mentions?': type(type({})).array(),
        'channels?': type(type({})).array(),
        'urls?': type(type({})).array(),
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChatSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/chat.search',
    tags: ['Chat'],
    summary: 'Search Message',
    description:
      'Search for messages by room ID and text message. \n\n### Changelog\n| Version      | Description | \n| -------------| ------------|\n| 0.67.0       | Changed limit query parameter to count|\n| 0.60.0       | Added       |\n',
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
      roomId: type('string'),
      searchText: type('string'),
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
          'mentions?': type(type({})).array(),
          'channels?': type(type({})).array(),
          '_updatedAt?': 'string',
          'score?': 'number',
        }),
      ).array(),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChatSendMessage = os
  .route({
    method: 'POST',
    path: '/api/v1/chat.sendMessage',
    tags: ['Chat'],
    summary: 'Send Message',
    description:
      "Send a message to one room. Unlike `chat.postMessage`, this endpoint accepts `_id`, `blocks`, and `tshow`, but it can't send to more than one room.\n\n**Note**: You can only send the `alias` and `avatar` properties if your user has the `message-impersonate` (**Impersonate other users**) permission. By default, only the `bot` and `app` roles have this permission.\n\nThe server removes markdown trees (`md` and `descriptionMd`) from `attachments` before it saves the message. It does not generate a new `md` for the attachment.\n\n### Change Log\n| Version | Description                         |\n| ------- | ----------------------------------- |\n| 9.0.0   | Rejected `message` fields that are not part of the request body, such as fields that only the server sets, and `blocks` with an invalid structure. Stripped `md` and `descriptionMd` from `attachments` before saving the message. |\n| 6.8.0   | Added custom fields to messages.    |\n| 6.4.0   | Added the `previewUrls` parameter.  |\n| 2.4.0   | Added validation on user's identity |\n| 0.60.0  | Added                               |",
  })
  .input(
    type({
      message: type({
        't?': type('string').describe(
          'The message type, for example `e2e`. A system message type, such as `uj`, fails.',
        ),
        rid: type('string').describe('The room ID where the message is to be sent.'),
        'msg?': type('string').describe('The message text to send.'),
        'alias?': type('string').describe(
          'The name to display on the message instead of your name. Your username is still displayed. Requires the `message-impersonate` permission.',
        ),
        'emoji?': type('string').describe('An emoji to display as the message avatar.'),
        'avatar?': type('string').describe(
          'The URL of an image to display as the message avatar. Requires the `message-impersonate` permission.',
        ),
        'attachments?': type(
          type({
            'audio_url?': type('string').describe(
              "Audio file to attach. See <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/audio' target='_blank'>HTML audio element</a> for information.",
            ),
            'author_icon?': type('string').describe(
              "Displays a tiny icon to the left of the author's name.",
            ),
            'author_link?': type('string').describe(
              'Providing this makes the author name clickable and points to this link.',
            ),
            'author_name?': type('string').describe('Name of the author.'),
            'collapsed?': type('boolean').describe(
              'Causes the image, audio, and video sections to be displayed as collapsed when set to true.',
            ),
            'color?': type('string').describe(
              "See <a href='https://developer.mozilla.org/en-US/docs/Web/CSS/background-color' target='_blank'>background-css</a> for the supported format.",
            ),
            'fields?': type(
              type({
                'short?': type('boolean').describe('Whether this field should be a short field.'),
                title: type('string').describe('The title of this field.'),
                value: type('string').describe(
                  'The value of this field, displayed underneath the title value.',
                ),
              }),
            ).array(),
            'image_url?': type('string').describe(
              'The URL of the image to display in the attachment.',
            ),
            'message_link?': type('string').describe(
              'Only applicable if the `ts` parameter is provided, as it makes the time clickable to this link.',
            ),
            'text?': type('string').describe('The text to display in the attachment.'),
            'thumb_url?': type('string').describe(
              'The URL of a thumbnail image to display to the left of the attachment text.',
            ),
            'title?': type('string').describe(
              'Title to display for this attachment, displays under the author.',
            ),
            'title_link?': type('string').describe(
              'Providing this makes the title clickable, pointing to this link.',
            ),
            'title_link_download?': type('boolean').describe(
              'When this is true, a download icon appears and clicking this saves the link to file.',
            ),
            'ts?': type('string').describe('Displays the time next to the text portion.'),
            'video_url?': type('string').describe(
              "Video file to attach. See the <a href='https://developer.mozilla.org/en-US/docs/Web/HTML/Element/video' target='_blank'>HTML video element</a> for information.",
            ),
          }),
        )
          .array()
          .describe('An array of attachment objects with the following properties.'),
        'tmid?': type('string').describe('The ID of the message to reply to in a thread.'),
        'tshow?': type('boolean').describe(
          'Set to `true` to also show the thread reply in the room. Requires `tmid`.',
        ),
        'blocks?': type(
          type({
            'type?': 'string',
            'text?': type({ 'type?': 'string', 'text?': 'string' }),
            'fields?': type(type({ 'type?': 'string', 'text?': 'string' })).array(),
          }),
        )
          .array()
          .describe(
            "An array of UI Kit blocks to display in the message. See the **Message with Blocks** example and the <a href='https://developer.rocket.chat/docs/blocks' target='_blank'>Apps-Engine UI Blocks documentation</a>.\n\nThe request fails if:\n* `blocks` is not an array of objects.\n* The `elements` of an `actions` or `context` block is missing or is not an array of objects.\n* The `fields` of a `section` block is not an array of objects.\n* An `input` block has no `element` object.\n* A `linear_scale` element has a non-numeric `minValue` or `maxValue`, or more than 100 points.\n* An `appId` contains characters other than letters, digits, `-`, and `_`.\n* A block is nested more than 10 levels deep.\n\nBlocks with an unknown `type` or an unexpected `text` shape are saved as sent.",
          ),
        'customFields?': type({}).describe(
          "Custom fields for the message, such as a priority. Custom fields must be enabled, and the value must match the validation defined in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
        ),
        '_id?': type('string').describe(
          "The ID to give the new message. It must not match the ID of an existing message. If you don't send it, the server generates one.",
        ),
        'location?': type({}).describe(
          "A GeoJSON geometry to attach to the message, such as a `Point` with `coordinates` as `[longitude, latitude]`. Invalid GeoJSON, or a longitude or latitude out of range, fails. The server doesn't check the coordinate order, so swapped coordinates that are still in range are saved without an error. The web client shows a `Point` as a **Shared location** link to a map.",
        ),
        'groupable?': type('boolean').describe(
          "Set to `false` to show the message with its own header instead of grouping it with the sender's previous message.",
        ),
        'parseUrls?': type('boolean').describe(
          'Set to `false` to stop the server from extracting URLs from the message text. The message is saved with no `urls` entries and no link preview. Links in the message markdown (`md`) are still parsed.',
        ),
        'text?': type('string').describe(
          'A separate text field that the server saves as sent. It is not an alias of `msg`: the server does not generate `md` from it, and the web client does not display it. Use `msg` for the message text.',
        ),
        'e2e?': type('string').describe(
          'The encryption state of an end-to-end encrypted message: `pending` or `done`.',
        ),
        'e2eMentions?': type({}).describe(
          'Mentions in an end-to-end encrypted message, as `e2eUserMentions` and `e2eChannelMentions` arrays.',
        ),
        'content?': type({}).describe(
          'The encrypted content of an end-to-end encrypted message. Set `algorithm` to `rc.v1.aes-sha2` or `rc.v2.aes-sha2`, and `ciphertext` to the encrypted text. With `rc.v2.aes-sha2`, also send `iv` and `kid`. The server saves the object as sent and does not validate its properties.',
        ),
      }).describe(
        'Accepts only the properties listed here. Any other property, such as an unknown property or one that only the server sets (for example `u`, `ts`, `md`, `urls`, or `pinned`), fails.',
      ),
      'previewUrls?': type('string[]').describe('The URLs in `msg` to preview.'),
    }),
  )
  .output(
    type({
      'message?': type({
        'rid?': 'string',
        'msg?': 'string',
        'ts?': 'string',
        'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
        'md?': type(type({})).array(),
        'mentions?': type(type({})).array(),
        'channels?': type(type({})).array(),
        'urls?': type(type({})).array(),
        '_updatedAt?': 'string',
        '_id?': 'string',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChatStarMessage = os
  .route({
    method: 'POST',
    path: '/api/v1/chat.starMessage',
    tags: ['Chat'],
    summary: 'Star Message',
    description:
      "<a href='https://docs.rocket.chat/docs/message-actions#star-messages' target='_blank'>Star</a> a message.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n| 0.59.0       | Added       |",
  })
  .input(type({ messageId: type('string').describe('The message ID to star.') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ChatUnStarMessage = os
  .route({
    method: 'POST',
    path: '/api/v1/chat.unStarMessage',
    tags: ['Chat'],
    summary: 'Unstar Message',
    description:
      'Unstar a message.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n| 0.59.0           | Added       |',
  })
  .input(type({ messageId: type('string').describe('The message ID to unstar.') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChatSyncThreadsList = os
  .route({
    method: 'GET',
    path: '/api/v1/chat.syncThreadsList',
    tags: ['Chat'],
    summary: 'Sync Thread List',
    description:
      'List the threads of a room along with any data updates from a specified date.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 1.0.0        | Added       |',
  })
  .input(type({ 'sort?': type('unknown'), rid: type('string'), updatedSince: type('string') }))
  .output(
    type({
      'threads?': type({
        'update?': type(
          type({
            '_id?': 'string',
            'rid?': 'string',
            'msg?': 'string',
            'ts?': 'string',
            'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
            '_updatedAt?': 'string',
            'mentions?': type(type({})).array(),
            'channels?': type(type({})).array(),
            'replies?': 'string[]',
            'tcount?': 'number.integer',
            'tlm?': 'string',
          }),
        ).array(),
        'remove?': type(
          type({
            '_id?': 'string',
            'rid?': 'string',
            'msg?': 'string',
            'ts?': 'string',
            'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
            '_updatedAt?': 'string',
            'mentions?': type(type({})).array(),
            'channels?': type(type({})).array(),
            'replies?': 'string[]',
            'tcount?': 'number.integer',
            'tlm?': 'string',
            '_deletedAt?': 'string',
            '__collection__?': 'string',
          }),
        ).array(),
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChatSyncThreadMessages = os
  .route({
    method: 'GET',
    path: '/api/v1/chat.syncThreadMessages',
    tags: ['Chat'],
    summary: 'Sync Thread Messages',
    description:
      'List the messages in a thread along with any data updates from a specified date.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 1.0.0        | Added       |',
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
      updatedSince: type('string'),
      tmid: type('string'),
    }),
  )
  .output(
    type({
      'messages?': type({
        'update?': type(
          type({
            '_id?': 'string',
            'rid?': 'string',
            'tmid?': 'string',
            'msg?': 'string',
            'ts?': 'string',
            'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
            '_updatedAt?': 'string',
            'mentions?': type(type({})).array(),
            'channels?': type(type({})).array(),
          }),
        ).array(),
        'remove?': type(type({})).array(),
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChatSyncMessages = os
  .route({
    method: 'GET',
    path: '/api/v1/chat.syncMessages',
    tags: ['Chat'],
    summary: 'Sync Messages',
    description:
      'List updated and deleted messages in a room. Use `lastUpdate` to retrieve changes made after a specific date. To limit the results to messages originally sent at or after a specific date, use `fromTs` together with `lastUpdate`.\n\nYou can also paginate updated or deleted messages with the `next`, `previous`, and `type` parameters. This endpoint replaces the `loadMissedMessages` method, which was removed in 9.0.0.\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n| 8.8.0        | Added the `fromTs` parameter. |\n| 1.0.0        | Added       |',
  })
  .input(
    type({
      roomId: type('string'),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'lastUpdate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'fromTs?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'next?': type('string'),
      'previous?': type('string'),
      'type?': type("'UPDATED' | 'DELETED'"),
    }),
  )
  .output(
    type({
      'result?': type({
        'updated?': type(
          type({
            '_id?': 'string',
            'rid?': 'string',
            'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
            'msg?': 'string',
            'ts?': 'string',
            '_updatedAt?': 'string',
            'alias?': 'string',
            'token?': 'string',
            'unread?': 'boolean',
            'urls?': type(type({})).array(),
            'mentions?': type(type({})).array(),
            'channels?': type(type({})).array(),
            'md?': type(
              type({
                'type?': 'string',
                'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
              }),
            ).array(),
            't?': 'string',
            'groupable?': 'boolean',
          }),
        ).array(),
        'deleted?': type(
          type({
            _id: 'string',
            _deletedAt: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          }),
        ).array(),
        'cursor?': type({ 'next?': 'string | null', 'previous?': 'string | null' }),
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ChatGetURLPreview = os
  .route({
    method: 'GET',
    path: '/api/v1/chat.getURLPreview',
    tags: ['Chat'],
    summary: 'Get URL Preview',
    description:
      'Use this endpoint to get a URL preview that can be used in the send and update message endpoints.',
  })
  .input(type({ roomId: type('string'), url: type('string') }))
  .output(
    type({
      'urlPreview?': type({
        'url?': 'string',
        'meta?': type({}),
        'headers?': type({ 'contentLength?': 'string', 'contentType?': 'string' }),
        'ignoreParse?': 'boolean',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ImBlockUser = os
  .route({
    method: 'POST',
    path: '/api/v1/im.blockUser',
    tags: ['Direct Messages'],
    summary: 'Block User in DM',
    description:
      'Blocks or unblocks the other user in a direct message room. This endpoint replaces the `blockUser` and `unblockUser` DDP methods, which were removed in 9.0.0.\n\n### Changelog\n| Version      | Description |\n| ------------ | ------------|\n| 8.6.0        | Added       |',
  })
  .input(
    type({
      roomId: type('string').describe('The direct message room ID.'),
      block: type('boolean').describe(
        'Set to `true` to block the other user, or `false` to unblock them.',
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DmClose = os
  .route({
    method: 'POST',
    path: '/api/v1/dm.close',
    tags: ['Direct Messages'],
    summary: 'Close DM',
    description:
      "Removes the direct message from the user's list of direct messages.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n| 0.48.0       | Added       |",
  })
  .input(type({ roomId: type('string').describe('The room ID.') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DmCounters = os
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
  .input(type({ roomId: type('string'), 'userId?': type('string') }))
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

export const postApiV1DmCreate = os
  .route({
    method: 'POST',
    path: '/api/v1/dm.create',
    tags: ['Direct Messages'],
    summary: 'Create DM',
    description:
      'Create a direct message session with another user or more than one user.\n\nThe username must belong to a user in the workspace, unless it is a federated username and federation is enabled. \n\n### Changelog\n| Version | Description              |\n| ------- | ------------------------ |\n| 9.0.0   | Required the `create-d-other-users` permission instead of `view-room-administration` to use `excludeSelf`. Limited the response `room` object to `_id`, `rid`, `t`, and `usernames`. Rejected usernames that do not exist instead of creating the room without them. |\n| 3.18.0  | Added excludeSelf option |\n| 3.1.0   | Added usernames fields   |\n| 0.59.0  | Added                    |',
  })
  .input(
    type(
      type({
        username: type('string').describe(
          'The username of the user to open a direct message session.',
        ),
        'excludeSelf?': type('boolean').describe(
          'Creates the direct message session excluding the current authenticated user. Requires the `create-d-other-users` permission. Without it, the request fails with `error-not-allowed`. With a single `username`, the request fails with `error-invalid-user`. Use `usernames` with at least two usernames instead.',
        ),
      }),
    ).or(
      type({
        usernames: type('string').describe(
          'Comma-separated list of usernames to open a multiple direct message session.',
        ),
        'excludeSelf?': type('boolean').describe(
          'Creates the direct message session excluding the current authenticated user. Requires the `create-d-other-users` permission. Without it, the request fails with `error-not-allowed`. Include at least two usernames. A single username, in `username` or `usernames`, fails with `error-invalid-user`. An empty `usernames` value fails with `invalid username`.',
        ),
      }),
    ),
  )
  .output(
    type({
      'room?': type({
        '_id?': 'string',
        't?': 'string',
        'rid?': 'string',
        'usernames?': 'string[]',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DmDelete = os
  .route({
    method: 'POST',
    path: '/api/v1/dm.delete',
    tags: ['Direct Messages'],
    summary: 'Delete DM',
    description:
      'Delete a DM. Permission required: `view-room-administration`.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n|3.18.0        | Added       |',
  })
  .input(
    type(
      type({
        roomId: type('string').describe(
          "The room ID of the DM. This parameter is required if you don't enter the `username` parameter.",
        ),
      }),
    ).or(type({ username: type('string').describe('The username of the user in the DM.') })),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DmFiles = os
  .route({
    method: 'GET',
    path: '/api/v1/dm.files',
    tags: ['Direct Messages'],
    summary: 'Get DM Files',
    description:
      'Get all files in a DM. \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n|0.64.0            | Change `userId` to `user` object in response|\n|0.59.0            | Added       |',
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
      'typeGroup?': type('string'),
      'name?': type('string'),
      'roomId?': type('string'),
      'username?': type('string'),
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

export const getApiV1DmHistory = os
  .route({
    method: 'GET',
    path: '/api/v1/dm.history',
    tags: ['Direct Messages'],
    summary: 'DM History',
    description:
      'Retrieves the message history from a direct message.\n### Change Log\n| Version | Description             |\n| ------- | ----------------------- |\n| 0.75.0  | Added `offset` property |\n| 0.48.0  | Added                   |',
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
      'latest?': type('string'),
      'oldest?': type('string'),
      'inclusive?': type('string'),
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

export const getApiV1DmListEveryone = os
  .route({
    method: 'GET',
    path: '/api/v1/dm.list.everyone',
    tags: ['Direct Messages'],
    summary: 'List All DMs',
    description:
      'List all DMs in the workspace.  \n\nPermission required:`view-room-administration`.\n\n### Changelog\n| Version      | Description | \n| ------------ | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n|0.49.0        | Added       |',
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
      'ims?': type(
        type({
          '_id?': 'string',
          't?': 'string',
          'usernames?': 'string[]',
          'usersCount?': 'number.integer',
          'msgs?': 'number.integer',
          'ts?': 'string',
          'uids?': 'string[]',
          'default?': 'boolean',
          'ro?': 'boolean',
          'sysMes?': 'boolean',
          '_updatedAt?': 'string',
          '_USERNAMES?': 'string[]',
          'lastMessage?': type({
            'rid?': 'string',
            'msg?': 'string',
            'ts?': 'string',
            'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
            '_id?': 'string',
            '_updatedAt?': 'string',
            'urls?': type(type({ 'url?': 'string', 'meta?': type({}) })).array(),
            'mentions?': type(type({})).array(),
            'channels?': type(type({})).array(),
            'md?': type(
              type({
                'type?': 'string',
                'value?': type(
                  type({
                    'type?': 'string',
                    'value?': type(
                      type({
                        'type?': 'string',
                        'value?': 'string',
                        'src?': type({ 'type?': 'string', 'value?': 'string' }),
                        'label?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
                      }),
                    ).array(),
                  }),
                ).array(),
              }),
            ).array(),
          }),
          'lm?': 'string',
        }),
      ).array(),
      'offset?': 'number.integer',
      'count?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DmList = os
  .route({
    method: 'GET',
    path: '/api/v1/dm.list',
    tags: ['Direct Messages'],
    summary: 'List DMs',
    description:
      'List all the DMs of the authenticated user. \n\n### Change Log\n\n| Version | Description                                  |\n| ------- | -------------------------------------------- |\n|9.0.0   | Removed the `fields` parameter.       |\n| 0.67.0  | Remove `query` parameter support.            |\n| 0.62.0  | Add `query` parameter support.               |\n| 0.49.0  | Count and offset query parameters supported. |\n| 0.48.0  | Added                                        |',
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
      'ims?': type(
        type({
          '_id?': 'string',
          't?': 'string',
          'usernames?': 'string[]',
          'usersCount?': 'number.integer',
          'msgs?': 'number.integer',
          'ts?': 'string',
          'uids?': 'string[]',
          'encrypted?': 'boolean',
          'default?': 'boolean',
          'ro?': 'boolean',
          'sysMes?': 'boolean',
          '_updatedAt?': 'string',
          '_USERNAMES?': 'string[]',
          'e2eKeyId?': 'string',
          'lastMessage?': type({
            '_id?': 'string',
            'rid?': 'string',
            'msg?': 'string',
            'ts?': 'string',
            'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
            '_updatedAt?': 'string',
            'urls?': type(type({})).array(),
            'mentions?': type(
              type({
                '_id?': 'string',
                'username?': 'string',
                'name?': 'string',
                'type?': 'string',
              }),
            ).array(),
            'channels?': type(type({})).array(),
            'md?': type(
              type({
                'type?': 'string',
                'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
              }),
            ).array(),
          }),
          'lm?': 'string',
          'topic?': 'string',
        }),
      ).array(),
      'offset?': 'number.integer',
      'count?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DmMembers = os
  .route({
    method: 'GET',
    path: '/api/v1/dm.members',
    tags: ['Direct Messages'],
    summary: 'List DM Members',
    description:
      'List all the members of a DM. \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0   | Removed the `query` parameter.       |\n|0.59.0             | Added       |',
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
      'roomId?': type('string'),
      'username?': type('string'),
    }),
  )
  .output(
    type({
      'members?': type(
        type({
          '_id?': 'string',
          'username?': 'string',
          'status?': 'string',
          'name?': 'string',
          'utcOffset?': 'number.integer',
          'statusText?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DmMessages = os
  .route({
    method: 'GET',
    path: '/api/v1/dm.messages',
    tags: ['Direct Messages'],
    summary: 'List DM Messages',
    description:
      'List all the messages in a DM. \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 7.0.0  | Added `mentionIds`, `starredIds`, `pinned` query parameters.|         \n|0.59.0            | Added       |',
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
      'roomId?': type('string'),
      'username?': type('string'),
      'mentionIds?': type('string'),
      'starredIds?': type('string'),
      'pinned?': type('string'),
      'sort?': type('unknown'),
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
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DmMessagesOthers = os
  .route({
    method: 'GET',
    path: '/api/v1/dm.messages.others',
    tags: ['Direct Messages'],
    summary: 'Message Others',
    description:
      'Retrieves the messages from any direct message in the server.  For this method to work, navigate to  **Manage > Workspace > Settings > General > REST API > Enable Direct Message History Endpoint** and enable it. \n\nPermission required: `view-room-administration`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n|0.50.0  | Added                   |',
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

export const postApiV1DmOpen = os
  .route({
    method: 'POST',
    path: '/api/v1/dm.open',
    tags: ['Direct Messages'],
    summary: 'Open DM',
    description:
      "Adds a DM back to the user's list of direct messages.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n| 0.48.0           | Added       |",
  })
  .input(type({ roomId: type('string').describe('The room ID.') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DmSetTopic = os
  .route({
    method: 'POST',
    path: '/api/v1/dm.setTopic',
    tags: ['Direct Messages'],
    summary: 'Set DM Topic',
    description:
      'Set the topic of a DM.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n| 0.48.0           | Added       |',
  })
  .input(
    type({
      roomId: type('string').describe('The room ID of the direct message.'),
      topic: type('string').describe('The topic of the DM.'),
    }),
  )
  .output(type({ 'topic?': 'string', 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AutotranslateGetProviderUiMetadata = os
  .route({
    method: 'GET',
    path: '/api/v1/autotranslate.getProviderUiMetadata',
    tags: ['Auto-Translate'],
    summary: 'Get Translation Providers',
    description:
      'Lists the auto-translate providers registered in the workspace.\n\nThis endpoint replaces the `autoTranslate.getProviderUiMetadata` Realtime API method, which was removed in 9.0.0.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |',
  })
  .output(
    type({
      'providers?': type({
        '[string]': type({
          'name?': type('string').describe('The provider name.'),
          'displayName?': type('string').describe('The provider name to display in the UI.'),
        }),
      }).describe('The registered providers, keyed by provider name.'),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AutotranslateGetSupportedLanguages = os
  .route({
    method: 'GET',
    path: '/api/v1/autotranslate.getSupportedLanguages',
    tags: ['Auto-Translate'],
    summary: 'Get Supported Languages',
    description:
      'Get the list of languages supported by the translation service provider.\nMake sure that the auto-translate feature is configured in your workspace. For details, see the <a href="https://docs.rocket.chat/v1/docs/auto-translate-messages" target="_blank">Auto-Translate</a> user guide.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|1.3.0          | Added       |',
  })
  .input(type({ targetLanguage: type('string') }))
  .output(
    type({
      'languages?': type(
        type({ 'name?': 'string', 'supports_formality?': 'boolean', 'language?': 'string' }),
      ).array(),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AutotranslateSaveSettings = os
  .route({
    method: 'POST',
    path: '/api/v1/autotranslate.saveSettings',
    tags: ['Auto-Translate'],
    summary: 'Save Auto-Translate  Settings',
    description:
      'Saves autotranslate settings for a room.\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|1.3.0          | Added       |',
  })
  .input(
    type({
      roomId: type('string').describe("The room's id to apply setting."),
      field: type('string').describe("The setting to apply to user's subscription."),
      value: type('boolean').describe(
        'Boolean if the setting is autoTranslate and a string (the language) if the setting is autoTranslateLanguage.',
      ),
      'defaultLanguage?': type('string').describe('The default language.'),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AutotranslateTranslateMessage = os
  .route({
    method: 'POST',
    path: '/api/v1/autotranslate.translateMessage',
    tags: ['Auto-Translate'],
    summary: 'Translate Message',
    description:
      'Auto-translates the provided message.\n\nThe caller must have access to the room that contains the message.\nIf the caller is not a room member (or otherwise cannot access it), the endpoint returns `403 Forbidden` and no translation is performed.\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|1.3.0          | Added       |\n|8.5.0          | Added room-access check. |',
  })
  .input(
    type({
      messageId: type('string').describe("The message's id to be translated."),
      'targetLanguage?': type('string').describe(
        'The target language that the message will be translated.',
      ),
    }),
  )
  .output(
    type({
      'message?': type({
        '_id?': 'string',
        'rid?': 'string',
        'msg?': 'string',
        'ts?': 'string',
        'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
        '_updatedAt?': 'string',
        'mentions?': type(type({})).array(),
        'channels?': type(type({})).array(),
        'translations?': type({ 'en?': 'string' }),
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
