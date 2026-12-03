import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BaseItemDtoQueryResultSchema,
  CreatePlaylistDtoSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  MediaTypeSchema,
  PlaylistCreationResultSchema,
  PlaylistDtoSchema,
  PlaylistUserPermissionsSchema,
  UpdatePlaylistDtoSchema,
  UpdatePlaylistUserDtoSchema,
} from '../components'

const t = initTRPC.create()

export const PlaylistsRouter = t.router({
  getPlaylistsItemIdInstantMix: t.procedure
    .input(
      z.object({
        itemId: z.uuid(),
        userId: z.uuid().exactOptional(),
        limit: z.int32().exactOptional(),
        fields: z.array(ItemFieldsSchema).exactOptional(),
        enableImages: z.boolean().exactOptional(),
        enableUserData: z.boolean().exactOptional(),
        imageTypeLimit: z.int32().exactOptional(),
        enableImageTypes: z.array(ImageTypeSchema).exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlaylists: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ids: z.array(z.uuid()).exactOptional(),
        userId: z.uuid().exactOptional(),
        mediaType: MediaTypeSchema.exactOptional(),
        body: CreatePlaylistDtoSchema.meta({ description: 'Create new playlist dto.' }),
      }),
    )
    .output(PlaylistCreationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaylistsPlaylistId: t.procedure
    .input(z.object({ playlistId: z.uuid() }))
    .output(PlaylistDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlaylistsPlaylistId: t.procedure
    .input(
      z.object({
        playlistId: z.uuid(),
        body: UpdatePlaylistDtoSchema.meta({
          description:
            'Update existing playlist dto. Fields set to `null` will not be updated and keep their current values.',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaylistsPlaylistIdItems: t.procedure
    .input(
      z.object({
        playlistId: z.uuid(),
        userId: z.uuid().exactOptional(),
        startIndex: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        fields: z.array(ItemFieldsSchema).exactOptional(),
        enableImages: z.boolean().exactOptional(),
        enableUserData: z.boolean().exactOptional(),
        imageTypeLimit: z.int32().exactOptional(),
        enableImageTypes: z.array(ImageTypeSchema).exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlaylistsPlaylistIdItems: t.procedure
    .input(
      z.object({
        playlistId: z.uuid(),
        ids: z.array(z.uuid()).exactOptional(),
        position: z.int32().exactOptional(),
        userId: z.uuid().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlaylistsPlaylistIdItems: t.procedure
    .input(z.object({ playlistId: z.string(), entryIds: z.array(z.string()).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlaylistsPlaylistIdItemsItemIdMoveNewIndex: t.procedure
    .input(z.object({ playlistId: z.string(), itemId: z.string(), newIndex: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaylistsPlaylistIdUsers: t.procedure
    .input(z.object({ playlistId: z.uuid() }))
    .output(z.array(PlaylistUserPermissionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlaylistsPlaylistIdUsersUserId: t.procedure
    .input(z.object({ playlistId: z.uuid(), userId: z.uuid() }))
    .output(PlaylistUserPermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlaylistsPlaylistIdUsersUserId: t.procedure
    .input(
      z.object({
        playlistId: z.uuid(),
        userId: z.uuid(),
        body: UpdatePlaylistUserDtoSchema.meta({
          description:
            'Update existing playlist user dto. Fields set to `null` will not be updated and keep their current values.',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlaylistsPlaylistIdUsersUserId: t.procedure
    .input(z.object({ playlistId: z.uuid(), userId: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
