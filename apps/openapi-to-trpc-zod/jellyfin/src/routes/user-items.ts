import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BaseItemDtoQueryResultSchema,
  BaseItemKindSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  MediaTypeSchema,
  UpdateUserItemDataDtoSchema,
  UserItemDataDtoSchema,
} from '../components'

const t = initTRPC.create()

export const UserItemsRouter = t.router({
  getUserItemsItemIdUserData: t.procedure
    .input(z.object({ userId: z.uuid().exactOptional(), itemId: z.uuid() }))
    .output(UserItemDataDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserItemsItemIdUserData: t.procedure
    .input(
      z.object({
        userId: z.uuid().exactOptional(),
        itemId: z.uuid(),
        body: UpdateUserItemDataDtoSchema.meta({
          description: 'This is used by the api to get information about a item user data.',
        }),
      }),
    )
    .output(UserItemDataDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserItemsResume: t.procedure
    .input(
      z.object({
        userId: z.uuid().exactOptional(),
        startIndex: z.int32().exactOptional(),
        limit: z.int32().exactOptional(),
        searchTerm: z.string().exactOptional(),
        parentId: z.uuid().exactOptional(),
        fields: z.array(ItemFieldsSchema).exactOptional(),
        mediaTypes: z.array(MediaTypeSchema).exactOptional(),
        enableUserData: z.boolean().exactOptional(),
        imageTypeLimit: z.int32().exactOptional(),
        enableImageTypes: z.array(ImageTypeSchema).exactOptional(),
        excludeItemTypes: z.array(BaseItemKindSchema).exactOptional(),
        includeItemTypes: z.array(BaseItemKindSchema).exactOptional(),
        enableTotalRecordCount: z.boolean().default(true).exactOptional(),
        enableImages: z.boolean().default(true).exactOptional(),
        excludeActiveSessions: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserItemsItemIdRating: t.procedure
    .input(
      z.object({
        userId: z.uuid().exactOptional(),
        itemId: z.uuid(),
        likes: z.boolean().exactOptional(),
      }),
    )
    .output(UserItemDataDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserItemsItemIdRating: t.procedure
    .input(z.object({ userId: z.uuid().exactOptional(), itemId: z.uuid() }))
    .output(UserItemDataDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
