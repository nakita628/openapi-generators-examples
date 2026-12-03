import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      itemId: z.uuid(),
      userId: z.uuid().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ItemFieldsSchema),
        )
        .exactOptional(),
      enableImages: z.stringbool().exactOptional(),
      enableUserData: z.stringbool().exactOptional(),
      imageTypeLimit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      enableImageTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ImageTypeSchema),
        )
        .exactOptional(),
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
    z.object({
      name: z.string().exactOptional(),
      ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      userId: z.uuid().exactOptional(),
      mediaType: MediaTypeSchema.exactOptional(),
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
  .input(z.object({ playlistId: z.uuid() }))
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
  .input(z.object({ playlistId: z.uuid() }))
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
    z.object({
      playlistId: z.uuid(),
      userId: z.uuid().exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ItemFieldsSchema),
        )
        .exactOptional(),
      enableImages: z.stringbool().exactOptional(),
      enableUserData: z.stringbool().exactOptional(),
      imageTypeLimit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      enableImageTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ImageTypeSchema),
        )
        .exactOptional(),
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
    z.object({
      playlistId: z.uuid(),
      ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()),
        )
        .exactOptional(),
      position: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      userId: z.uuid().exactOptional(),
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
    z.object({
      playlistId: z.string(),
      entryIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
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
    z.object({
      playlistId: z.string(),
      itemId: z.string(),
      newIndex: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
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
  .input(z.object({ playlistId: z.uuid() }))
  .output(z.array(PlaylistUserPermissionsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlaylistsPlaylistIdUsersUserId = os
  .route({
    method: 'GET',
    path: '/Playlists/{playlistId}/Users/{userId}',
    tags: ['Playlist'],
    summary: 'Get a playlist user.',
    successDescription: 'User permission found.',
  })
  .input(z.object({ playlistId: z.uuid(), userId: z.uuid() }))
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
  .input(z.object({ playlistId: z.uuid(), userId: z.uuid() }))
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
  .input(z.object({ playlistId: z.uuid(), userId: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
