import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CollectionCreationResultSchema } from '../components'

const t = initTRPC.create()

export const CollectionsRouter = t.router({
  postCollections: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .nullable()
          .meta({ description: 'The name of the collection.' })
          .exactOptional(),
        ids: z
          .array(z.string())
          .nullable()
          .meta({ description: 'Item Ids to add to the collection.' })
          .exactOptional(),
        parentId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Create the collection within a specific folder.' })
          .exactOptional(),
        isLocked: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether or not to lock the new collection.' })
          .exactOptional(),
      }),
    )
    .output(CollectionCreationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionIdItems: t.procedure
    .input(
      z.object({
        collectionId: z.uuid().meta({ description: 'The collection id.' }),
        ids: z.array(z.uuid()).meta({ description: 'Item ids, comma delimited.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionIdItems: t.procedure
    .input(
      z.object({
        collectionId: z.uuid().meta({ description: 'The collection id.' }),
        ids: z.array(z.uuid()).meta({ description: 'Item ids, comma delimited.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
