import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BaseItemDtoQueryResultSchema,
  BaseItemKindSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  MediaTypeSchema,
  UserItemDataDtoSchema,
} from '../components'

export const getUserItemsItemIdUserData = os
  .route({
    method: 'GET',
    path: '/UserItems/{itemId}/UserData',
    tags: ['UserData'],
    summary: 'Get Item User Data.',
    successDescription: 'return item user data.',
  })
  .input(z.object({ itemId: z.uuid(), userId: z.uuid().exactOptional() }))
  .output(UserItemDataDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserItemsItemIdUserData = os
  .route({
    method: 'POST',
    path: '/UserItems/{itemId}/UserData',
    tags: ['UserData'],
    summary: 'Update Item User Data.',
    successDescription: 'return updated user item data.',
  })
  .input(z.object({ itemId: z.uuid(), userId: z.uuid().exactOptional() }))
  .output(UserItemDataDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserItemsResume = os
  .route({
    method: 'GET',
    path: '/UserItems/Resume',
    tags: ['Library'],
    summary: 'Gets items based on a query.',
    successDescription: 'Items returned.',
  })
  .input(
    z.object({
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
      searchTerm: z.string().exactOptional(),
      parentId: z.uuid().exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ItemFieldsSchema),
        )
        .exactOptional(),
      mediaTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(MediaTypeSchema),
        )
        .exactOptional(),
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
      excludeItemTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(BaseItemKindSchema),
        )
        .exactOptional(),
      includeItemTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(BaseItemKindSchema),
        )
        .exactOptional(),
      enableTotalRecordCount: z.stringbool().default(true).exactOptional(),
      enableImages: z.stringbool().default(true).exactOptional(),
      excludeActiveSessions: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserItemsItemIdRating = os
  .route({
    method: 'POST',
    path: '/UserItems/{itemId}/Rating',
    tags: ['UserData'],
    summary: "Updates a user's rating for an item.",
    successDescription: 'Item rating updated.',
  })
  .input(
    z.object({
      itemId: z.uuid(),
      userId: z.uuid().exactOptional(),
      likes: z.stringbool().exactOptional(),
    }),
  )
  .output(UserItemDataDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserItemsItemIdRating = os
  .route({
    method: 'DELETE',
    path: '/UserItems/{itemId}/Rating',
    tags: ['UserData'],
    summary: "Deletes a user's saved personal rating for an item.",
    successDescription: 'Personal rating removed.',
  })
  .input(z.object({ itemId: z.uuid(), userId: z.uuid().exactOptional() }))
  .output(UserItemDataDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
