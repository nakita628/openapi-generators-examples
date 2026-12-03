import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BaseItemDtoQueryResultSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  MediaTypeSchema,
  PlaylistCreationResultSchema,
  PlaylistDtoSchema,
  PlaylistUserPermissionsSchema,
} from '../components'

export const getPlaylistsItemIdInstantMix = os
  .route({
    method: 'GET',
    path: '/Playlists/{itemId}/InstantMix',
    tags: ['InstantMix'],
    summary: 'Creates an instant playlist based on a given playlist.',
    successDescription: 'Instant playlist returned.',
  })
  .input(
    type({
      itemId: type('string.uuid'),
      'userId?': type('string.uuid'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ItemFieldsSchema).array(),
      ),
      'enableImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'enableUserData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'imageTypeLimit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'enableImageTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ImageTypeSchema).array(),
      ),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlaylists = os
  .route({
    method: 'POST',
    path: '/Playlists',
    tags: ['Playlist'],
    summary: 'Creates a new playlist.',
    description:
      'For backwards compatibility parameters can be sent via Query or Body, with Query having higher precedence.\nQuery parameters are obsolete.',
    successDescription: 'Playlist created.',
  })
  .input(
    type({
      'name?': type('string'),
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'userId?': type('string.uuid'),
      'mediaType?': MediaTypeSchema,
    }),
  )
  .output(PlaylistCreationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlaylistsPlaylistId = os
  .route({
    method: 'GET',
    path: '/Playlists/{playlistId}',
    tags: ['Playlist'],
    summary: 'Get a playlist.',
    successDescription: 'The playlist.',
  })
  .input(type({ playlistId: type('string.uuid') }))
  .output(PlaylistDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlaylistsPlaylistId = os
  .route({
    method: 'POST',
    path: '/Playlists/{playlistId}',
    tags: ['Playlist'],
    summary: 'Updates a playlist.',
    successStatus: 204,
    successDescription: 'Playlist updated.',
  })
  .input(type({ playlistId: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlaylistsPlaylistIdItems = os
  .route({
    method: 'GET',
    path: '/Playlists/{playlistId}/Items',
    tags: ['Playlist'],
    summary: 'Gets the original items of a playlist.',
    successDescription: 'Original playlist returned.',
  })
  .input(
    type({
      playlistId: type('string.uuid'),
      'userId?': type('string.uuid'),
      'startIndex?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ItemFieldsSchema).array(),
      ),
      'enableImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'enableUserData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'imageTypeLimit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'enableImageTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ImageTypeSchema).array(),
      ),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlaylistsPlaylistIdItems = os
  .route({
    method: 'POST',
    path: '/Playlists/{playlistId}/Items',
    tags: ['Playlist'],
    summary: 'Adds items to a playlist.',
    successStatus: 204,
    successDescription: 'Items added to playlist.',
  })
  .input(
    type({
      playlistId: type('string.uuid'),
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'position?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'userId?': type('string.uuid'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlaylistsPlaylistIdItems = os
  .route({
    method: 'DELETE',
    path: '/Playlists/{playlistId}/Items',
    tags: ['Playlist'],
    summary: 'Removes items from a playlist.',
    successStatus: 204,
    successDescription: 'Items removed.',
  })
  .input(
    type({
      playlistId: type('string'),
      'entryIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlaylistsPlaylistIdItemsItemIdMoveNewIndex = os
  .route({
    method: 'POST',
    path: '/Playlists/{playlistId}/Items/{itemId}/Move/{newIndex}',
    tags: ['Playlist'],
    summary: 'Moves a playlist item.',
    successStatus: 204,
    successDescription: 'Item moved to new index.',
  })
  .input(
    type({
      playlistId: type('string'),
      itemId: type('string'),
      newIndex: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlaylistsPlaylistIdUsers = os
  .route({
    method: 'GET',
    path: '/Playlists/{playlistId}/Users',
    tags: ['Playlist'],
    summary: "Get a playlist's users.",
    successDescription: 'Found shares.',
  })
  .input(type({ playlistId: type('string.uuid') }))
  .output(type(PlaylistUserPermissionsSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlaylistsPlaylistIdUsersUserId = os
  .route({
    method: 'GET',
    path: '/Playlists/{playlistId}/Users/{userId}',
    tags: ['Playlist'],
    summary: 'Get a playlist user.',
    successDescription: 'User permission found.',
  })
  .input(type({ playlistId: type('string.uuid'), userId: type('string.uuid') }))
  .output(PlaylistUserPermissionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlaylistsPlaylistIdUsersUserId = os
  .route({
    method: 'POST',
    path: '/Playlists/{playlistId}/Users/{userId}',
    tags: ['Playlist'],
    summary: "Modify a user of a playlist's users.",
    successStatus: 204,
    successDescription: "User's permissions modified.",
  })
  .input(type({ playlistId: type('string.uuid'), userId: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlaylistsPlaylistIdUsersUserId = os
  .route({
    method: 'DELETE',
    path: '/Playlists/{playlistId}/Users/{userId}',
    tags: ['Playlist'],
    summary: "Remove a user from a playlist's users.",
    successStatus: 204,
    successDescription: 'User permissions removed from playlist.',
  })
  .input(type({ playlistId: type('string.uuid'), userId: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
