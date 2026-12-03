import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      name: z.string().nullable().meta({ description: 'The playlist name.' }).exactOptional(),
      ids: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.uuid()),
            )
            .nullable()
            .meta({ description: 'The item ids.' }),
        )
        .exactOptional(),
      userId: z.uuid().nullable().meta({ description: 'The user id.' }).exactOptional(),
      mediaType: z.string().nullable().meta({ description: 'The media type.' }).exactOptional(),
      Ids: z
        .array(z.uuid())
        .nullable()
        .meta({ description: 'Gets or sets item ids to add to the playlist.' })
        .exactOptional(),
      MediaType: z
        .string()
        .nullable()
        .meta({ description: 'Gets or sets the media type.' })
        .exactOptional(),
      Name: z
        .string()
        .nullable()
        .meta({ description: 'Gets or sets the name of the new playlist.' })
        .exactOptional(),
      UserId: z
        .uuid()
        .nullable()
        .meta({ description: 'Gets or sets the user id.' })
        .exactOptional(),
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
    z.object({
      id: z.uuid().meta({ description: 'The item id.' }),
      userId: z
        .uuid()
        .nullable()
        .meta({ description: 'Optional. Filter by user id, and attach user data.' })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'Optional. The maximum number of records to return.' }),
        )
        .exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ItemFieldsSchema),
            )
            .nullable()
            .meta({
              description:
                'Optional. Specify additional fields of information to return in the output.',
            }),
        )
        .exactOptional(),
      enableImages: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional. Include image information in output.' }),
        )
        .exactOptional(),
      enableUserData: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
        )
        .exactOptional(),
      imageTypeLimit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'Optional. The max number of images to return, per image type.' }),
        )
        .exactOptional(),
      enableImageTypes: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ImageTypeSchema),
            )
            .nullable()
            .meta({ description: 'Optional. The image types to include in the output.' }),
        )
        .exactOptional(),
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
    z.object({
      playlistId: z.uuid().meta({ description: 'The playlist id.' }),
      userId: z.uuid().meta({ description: 'User id.' }),
      startIndex: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({
              description:
                'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            }),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'Optional. The maximum number of records to return.' }),
        )
        .exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ItemFieldsSchema),
            )
            .nullable()
            .meta({
              description:
                'Optional. Specify additional fields of information to return in the output.',
            }),
        )
        .exactOptional(),
      enableImages: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional. Include image information in output.' }),
        )
        .exactOptional(),
      enableUserData: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
        )
        .exactOptional(),
      imageTypeLimit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .nullable()
            .meta({ description: 'Optional. The max number of images to return, per image type.' }),
        )
        .exactOptional(),
      enableImageTypes: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ImageTypeSchema),
            )
            .nullable()
            .meta({ description: 'Optional. The image types to include in the output.' }),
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
    tags: ['Playlists'],
    summary: 'Adds items to a playlist.',
    successStatus: 204,
    successDescription: 'Items added to playlist.',
  })
  .input(
    z.object({
      playlistId: z.uuid().meta({ description: 'The playlist id.' }),
      ids: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.uuid()),
            )
            .nullable()
            .meta({ description: 'Item id, comma delimited.' }),
        )
        .exactOptional(),
      userId: z.uuid().nullable().meta({ description: 'The userId.' }).exactOptional(),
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
    z.object({
      playlistId: z.string().meta({ description: 'The playlist id.' }),
      entryIds: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .nullable()
            .meta({ description: 'The item ids, comma delimited.' }),
        )
        .exactOptional(),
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
    z.object({
      playlistId: z.string().meta({ description: 'The playlist id.' }),
      itemId: z.string().meta({ description: 'The item id.' }),
      newIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: 'The new index.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
