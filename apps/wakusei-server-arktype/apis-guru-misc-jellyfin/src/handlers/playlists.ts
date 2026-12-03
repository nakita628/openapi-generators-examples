import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BaseItemDtoQueryResultSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  PlaylistCreationResultSchema,
} from '../components'

export const postPlaylists = os
  .route({
    method: 'POST',
    path: '/Playlists',
    tags: ['Playlists'],
    summary: 'Creates a new playlist.',
    description:
      'For backwards compatibility parameters can be sent via Query or Body, with Query having higher precedence.',
    successDescription: 'Success',
  })
  .input(
    type({
      'name?': type('string | null').describe('The playlist name.'),
      'ids?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string.uuid[]'),
        )
          .or('null')
          .describe('The item ids.'),
      ),
      'userId?': type('string.uuid | null').describe('The user id.'),
      'mediaType?': type('string | null').describe('The media type.'),
      'Ids?': type('string.uuid[] | null').describe(
        'Gets or sets item ids to add to the playlist.',
      ),
      'MediaType?': type('string | null').describe('Gets or sets the media type.'),
      'Name?': type('string | null').describe('Gets or sets the name of the new playlist.'),
      'UserId?': type('string.uuid | null').describe('Gets or sets the user id.'),
    }),
  )
  .output(PlaylistCreationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlaylistsIdInstantMix = os
  .route({
    method: 'GET',
    path: '/Playlists/{id}/InstantMix',
    tags: ['InstantMix'],
    summary: 'Creates an instant playlist based on a given song.',
    successDescription: 'Instant playlist returned.',
  })
  .input(
    type({
      id: type('string.uuid').describe('The item id.'),
      'userId?': type('string.uuid | null').describe(
        'Optional. Filter by user id, and attach user data.',
      ),
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('Optional. The maximum number of records to return.'),
      ),
      'fields?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ItemFieldsSchema).array(),
          ),
        )
          .or('null')
          .describe('Optional. Specify additional fields of information to return in the output.'),
      ),
      'enableImages?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Include image information in output.'),
      ),
      'enableUserData?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Include user data.'),
      ),
      'imageTypeLimit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('Optional. The max number of images to return, per image type.'),
      ),
      'enableImageTypes?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ImageTypeSchema).array(),
          ),
        )
          .or('null')
          .describe('Optional. The image types to include in the output.'),
      ),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlaylistsPlaylistIdItems = os
  .route({
    method: 'GET',
    path: '/Playlists/{playlistId}/Items',
    tags: ['Playlists'],
    summary: 'Gets the original items of a playlist.',
    successDescription: 'Original playlist returned.',
  })
  .input(
    type({
      playlistId: type('string.uuid').describe('The playlist id.'),
      userId: type('string.uuid').describe('User id.'),
      'startIndex?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe(
            'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          ),
      ),
      'limit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('Optional. The maximum number of records to return.'),
      ),
      'fields?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ItemFieldsSchema).array(),
          ),
        )
          .or('null')
          .describe('Optional. Specify additional fields of information to return in the output.'),
      ),
      'enableImages?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Include image information in output.'),
      ),
      'enableUserData?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Optional. Include user data.'),
      ),
      'imageTypeLimit?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        )
          .or('null')
          .describe('Optional. The max number of images to return, per image type.'),
      ),
      'enableImageTypes?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ImageTypeSchema).array(),
          ),
        )
          .or('null')
          .describe('Optional. The image types to include in the output.'),
      ),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlaylistsPlaylistIdItems = os
  .route({
    method: 'POST',
    path: '/Playlists/{playlistId}/Items',
    tags: ['Playlists'],
    summary: 'Adds items to a playlist.',
    successStatus: 204,
    successDescription: 'Items added to playlist.',
  })
  .input(
    type({
      playlistId: type('string.uuid').describe('The playlist id.'),
      'ids?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string.uuid[]'),
        )
          .or('null')
          .describe('Item id, comma delimited.'),
      ),
      'userId?': type('string.uuid | null').describe('The userId.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlaylistsPlaylistIdItems = os
  .route({
    method: 'DELETE',
    path: '/Playlists/{playlistId}/Items',
    tags: ['Playlists'],
    summary: 'Removes items from a playlist.',
    successStatus: 204,
    successDescription: 'Items removed.',
  })
  .input(
    type({
      playlistId: type('string').describe('The playlist id.'),
      'entryIds?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        )
          .or('null')
          .describe('The item ids, comma delimited.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlaylistsPlaylistIdItemsItemIdMoveNewIndex = os
  .route({
    method: 'POST',
    path: '/Playlists/{playlistId}/Items/{itemId}/Move/{newIndex}',
    tags: ['Playlists'],
    summary: 'Moves a playlist item.',
    successStatus: 204,
    successDescription: 'Item moved to new index.',
  })
  .input(
    type({
      playlistId: type('string').describe('The playlist id.'),
      itemId: type('string').describe('The item id.'),
      newIndex: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The new index.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
