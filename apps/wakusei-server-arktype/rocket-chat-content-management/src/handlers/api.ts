import { os } from '@orpc/server'
import { type } from 'arktype'

export const getApiV1EmojiCustomAll = os
  .route({
    method: 'GET',
    path: '/api/v1/emoji-custom.all',
    tags: ['Custom Emoji'],
    summary: 'List All Custom Emojis',
    description:
      'List all custom emojis.\n\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|7.11.0            | Added the `name` query parameter       |\n|0.63.0            | Added       |',
  })
  .input(
    type({
      'name?': type('string'),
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
      'emojis?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'aliases?': 'string[]',
          'extension?': 'string',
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

export const postApiV1EmojiCustomCreate = os
  .route({
    method: 'POST',
    path: '/api/v1/emoji-custom.create',
    tags: ['Custom Emoji'],
    summary: 'Create an Emoji',
    description:
      'Upload a custom emoji to the workspace. Make sure that you have configured the storage system. For details, refer to the [Manage Custom Sounds and Emojis](https://docs.rocket.chat/docs/manage-custom-sounds-and-emojis) document.\n\nPermission required: `manage-emoji`\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|0.74.0            | Added       |\n',
  })
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1EmojiCustomDelete = os
  .route({
    method: 'POST',
    path: '/api/v1/emoji-custom.delete',
    tags: ['Custom Emoji'],
    summary: 'Delete a Custom Emoji',
    description:
      'Delete a custom emoji. Permission required: `manage-emoji`\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|0.74.0            | Added       |',
  })
  .input(type({ emojiId: type('string').describe('Enter the emoji ID to delete.') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1EmojiCustomList = os
  .route({
    method: 'GET',
    path: '/api/v1/emoji-custom.list',
    tags: ['Custom Emoji'],
    summary: 'Get Updated List of Custom Emojis',
    description:
      'Get a list of updated and removed emojis.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0   | Removed the `query` parameter.       |\n|7.0.0            | Added  `_id` and  `_updatedAt` query parameter     |\n|0.75.0            | Added       |',
  })
  .input(
    type({
      'updatedSince?': type('string'),
      '_updatedAt?': type('string'),
      '_id?': type('string'),
    }),
  )
  .output(
    type({
      'emojis?': type({
        'update?': type(
          type({
            '_id?': 'string',
            'name?': 'string',
            'aliases?': type(type({})).array(),
            'extension?': 'string',
            '_updatedAt?': 'string',
          }),
        ).array(),
        'remove?': type(
          type({
            '_id?': 'string',
            'name?': 'string',
            'aliases?': type(type({})).array(),
            'extension?': 'string',
            '_updatedAt?': 'string',
          }),
        ).array(),
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1EmojiCustomUpdate = os
  .route({
    method: 'POST',
    path: '/api/v1/emoji-custom.update',
    tags: ['Custom Emoji'],
    summary: 'Update a Custom Emoji',
    description:
      'Update a custom emoji. Permission required: `manage-emoji`\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|0.74.0            | Added       |',
  })
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CustomSoundsList = os
  .route({
    method: 'GET',
    path: '/api/v1/custom-sounds.list',
    tags: ['Custom Sounds'],
    summary: 'List Custom Sounds',
    description:
      'List all custom sounds. \n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0   | Removed the `query` parameter.       |\n| 2.4.0            | Added       |\n| 2.4.0            | Added `name` query parameter for filtering.      |',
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
      'name?': type('string'),
      'sort?': type('unknown'),
    }),
  )
  .output(
    type({
      'sounds?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'extension?': 'string',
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

export const postApiV1CustomSoundsCreate = os
  .route({
    method: 'POST',
    path: '/api/v1/custom-sounds.create',
    tags: ['Custom Sounds'],
    summary: 'Create Custom Sound',
    description:
      'Upload a new custom sound to the workspace.\n\n- The request must be sent as `multipart/form-data` and contain the audio file in the `sound` field and the display name in the `name` field.\n\n- The file size must not exceed `5 MB` (5242880 bytes), and the file MIME type must be one of `audio/mpeg`, `audio/mp3`, `audio/wav`, or `audio/x-wav`.\n\nThis endpoint replaces the DDP methods `insertOrUpdateSound` and `uploadCustomSound`, which were removed in 9.0.0.\n\nPermission required: `manage-sounds`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | The `403` response returns `errorType: error-forbidden`.       |\n| 8.5.0   | Added       |',
  })
  .output(type({ 'sound?': type({ '_id?': 'string' }), 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CustomSoundsUpdate = os
  .route({
    method: 'POST',
    path: '/api/v1/custom-sounds.update',
    tags: ['Custom Sounds'],
    summary: 'Update Custom Sound',
    description:
      'Update an existing custom sound.\n\n- The request must be sent as `multipart/form-data`. The `_id` and `name` fields are required; the `sound` file field is optional and only required when replacing the audio file.\n\n- When a new file is provided, the file size must not exceed `5 MB` (5242880 bytes), and the file MIME type must be one of `audio/mpeg`, `audio/mp3`, `audio/wav`, or `audio/x-wav`.\n\nThis endpoint replaces the DDP methods `insertOrUpdateSound` and `uploadCustomSound`, which were removed in 9.0.0.\n\nPermission required: `manage-sounds`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | The `403` response returns `errorType: error-forbidden`.       |\n| 8.5.0   | Added       |',
  })
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CustomUserStatusList = os
  .route({
    method: 'GET',
    path: '/api/v1/custom-user-status.list',
    tags: ['Custom User Status'],
    summary: 'List Custom User Status',
    description:
      "Lists all available custom user's status.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|9.0.0   | Removed the `query` parameter.       |\n|7.0.0           | Added `name` and `_id` query parameters for filtering.      |\n|2.4.0            | Added       |",
  })
  .input(
    type({
      'name?': type('string'),
      '_id?': type('string'),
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
      'statuses?': type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'statusType?': 'string',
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

export const postApiV1CustomUserStatusCreate = os
  .route({
    method: 'POST',
    path: '/api/v1/custom-user-status.create',
    tags: ['Custom User Status'],
    summary: 'Create Custom Status',
    description:
      'Create a custom user status. Permission required: `manage-user-status`\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|2.4.0            | Added       |\n',
  })
  .input(
    type({
      name: type('string').describe('The name of the custom status.'),
      statusType: type('string').describe(
        'The `statusType` of the custom status. Valid status type includes: `Online`, `Busy`, `Away`, `Offline`.',
      ),
    }),
  )
  .output(
    type({
      'customUserStatus?': type({
        '_id?': 'string',
        'name?': 'string',
        'statusType?': 'string',
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CustomUserStatusUpdate = os
  .route({
    method: 'POST',
    path: '/api/v1/custom-user-status.update',
    tags: ['Custom User Status'],
    summary: 'Update Custom Status',
    description:
      'Update a custom status. Permission required: `manage-user-status`\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|2.4.0            | Added       |',
  })
  .input(
    type({
      _id: type('string').describe('The `_id` of the custom status.'),
      name: type('string').describe('The updated name of the custom status.'),
      statusType: type('string').describe('The updated `statusType` of the custom status'),
    }),
  )
  .output(
    type({
      'customUserStatus?': type({
        '_id?': 'string',
        'name?': 'string',
        'statusType?': 'string',
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CustomUserStatusDelete = os
  .route({
    method: 'POST',
    path: '/api/v1/custom-user-status.delete',
    tags: ['Custom User Status'],
    summary: 'Delete Custom User Status',
    description:
      'Delete a custom user status. Permission required: `manage-user-status`\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|2.4.0            | Added       |',
  })
  .input(type({ customUserStatusId: type('string').describe('The `_id` of the custom status') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AssetsSetAsset = os
  .route({
    method: 'POST',
    path: '/api/v1/assets.setAsset',
    tags: ['Assets'],
    summary: 'Set Asset',
    description:
      "Upload an <a href=\"https://docs.rocket.chat/docs/assets\" target=\"_blank\"> asset</a> by name. Permissions required: `manage-assets`. Make sure that the workspace's <a href='https://docs.rocket.chat/docs/file-upload' target='_blank'>file upload settings</a> are configured as required. The allowed file size and type depend on the file upload settings.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|0.69.0           | Added       |",
  })
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AssetsUnsetAsset = os
  .route({
    method: 'POST',
    path: '/api/v1/assets.unsetAsset',
    tags: ['Assets'],
    summary: 'Unset Asset',
    description:
      'Remove an asset by name. Permissions required: `manage-assets` .\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|0.69.0           | Added       |',
  })
  .input(
    type({
      assetName: type('string').describe(
        'Type of asset to remove. The value can be one of the following:\n* `logo`\n* `background`\n* `favicon_ico`\n* `favicon`\n* `favicon_16`\n* `favicon_32`\n* `favicon_192`\n* `favicon_512`\n* `touchicon_180`\n* `touchicon_180_pre`\n* `tile_70`\n* `tile_144`\n* `tile_150`\n* `tile_310_square`\n* `tile_310_wide`\n* `safari_pinned`',
      ),
      'refreshAllClients?': type('boolean').describe(
        'Set to true if all clients must be refreshed to immediately apply the changes.',
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1CustomSoundsDelete = os
  .route({
    method: 'POST',
    path: '/api/v1/custom-sounds.delete',
    tags: ['Custom Sounds'],
    summary: 'Delete Custom Sound',
    description:
      'Delete a custom sound from the workspace by its `_id`. This also removes the associated audio file from storage. This endpoint replaces the DDP method `deleteCustomSound`, which was removed in 9.0.0.\n\nPermission required: `manage-sounds`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | The `403` response returns `errorType: error-forbidden`.       |\n| 8.6.0   | Added       |',
  })
  .input(
    type({
      _id: type('string').describe(
        'The ID of the custom sound to delete. Must be at least one character long.',
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CustomSoundsGetOne = os
  .route({
    method: 'GET',
    path: '/api/v1/custom-sounds.getOne',
    tags: ['Custom Sounds'],
    summary: 'Get Custom Sound',
    description:
      '- Returns one custom sound record for the workspace. You must pass the sound’s `_id` as a query parameter.\n\n- Authentication is required. The response includes the sound’s metadata (`name`, `extension`, `_updatedAt`), not the binary file.\n\n### Changelog\n\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | The `403` response returns `errorType: error-forbidden`.       |\n| 8.3.0   | Added       |',
  })
  .input(type({ _id: type('string') }))
  .output(
    type({
      'success?': 'boolean',
      'sound?': type({
        '_id?': 'string',
        'name?': 'string',
        'extension?': 'string',
        '_updatedAt?': 'string',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
