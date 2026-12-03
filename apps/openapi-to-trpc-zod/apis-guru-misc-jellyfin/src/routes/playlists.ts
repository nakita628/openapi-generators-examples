import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BaseItemDtoQueryResultSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  PlaylistCreationResultSchema,
} from '../components'

const t = initTRPC.create()

export const PlaylistsRouter = t.router({
  postPlaylists: t.procedure
    .input(
      z.object({
        name: z.string().nullable().meta({ description: 'The playlist name.' }).exactOptional(),
        ids: z.array(z.uuid()).nullable().meta({ description: 'The item ids.' }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaylistsIdInstantMix: t.procedure
    .input(
      z.object({
        id: z.uuid().meta({ description: 'The item id.' }),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
        limit: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' })
          .exactOptional(),
        fields: z
          .array(ItemFieldsSchema)
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          })
          .exactOptional(),
        enableImages: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Include image information in output.' })
          .exactOptional(),
        enableUserData: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Include user data.' })
          .exactOptional(),
        imageTypeLimit: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The max number of images to return, per image type.' })
          .exactOptional(),
        enableImageTypes: z
          .array(ImageTypeSchema)
          .nullable()
          .meta({ description: 'Optional. The image types to include in the output.' })
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaylistsPlaylistIdItems: t.procedure
    .input(
      z.object({
        playlistId: z.uuid().meta({ description: 'The playlist id.' }),
        userId: z.uuid().meta({ description: 'User id.' }),
        startIndex: z
          .int32()
          .nullable()
          .meta({
            description:
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
          })
          .exactOptional(),
        limit: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The maximum number of records to return.' })
          .exactOptional(),
        fields: z
          .array(ItemFieldsSchema)
          .nullable()
          .meta({
            description:
              'Optional. Specify additional fields of information to return in the output.',
          })
          .exactOptional(),
        enableImages: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Include image information in output.' })
          .exactOptional(),
        enableUserData: z
          .boolean()
          .nullable()
          .meta({ description: 'Optional. Include user data.' })
          .exactOptional(),
        imageTypeLimit: z
          .int32()
          .nullable()
          .meta({ description: 'Optional. The max number of images to return, per image type.' })
          .exactOptional(),
        enableImageTypes: z
          .array(ImageTypeSchema)
          .nullable()
          .meta({ description: 'Optional. The image types to include in the output.' })
          .exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlaylistsPlaylistIdItems: t.procedure
    .input(
      z.object({
        playlistId: z.uuid().meta({ description: 'The playlist id.' }),
        ids: z
          .array(z.uuid())
          .nullable()
          .meta({ description: 'Item id, comma delimited.' })
          .exactOptional(),
        userId: z.uuid().nullable().meta({ description: 'The userId.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlaylistsPlaylistIdItems: t.procedure
    .input(
      z.object({
        playlistId: z.string().meta({ description: 'The playlist id.' }),
        entryIds: z
          .array(z.string())
          .nullable()
          .meta({ description: 'The item ids, comma delimited.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlaylistsPlaylistIdItemsItemIdMoveNewIndex: t.procedure
    .input(
      z.object({
        playlistId: z.string().meta({ description: 'The playlist id.' }),
        itemId: z.string().meta({ description: 'The item id.' }),
        newIndex: z.int32().meta({ description: 'The new index.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
