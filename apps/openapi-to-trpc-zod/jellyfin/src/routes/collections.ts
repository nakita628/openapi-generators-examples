import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CollectionCreationResultSchema } from '../components'

const t = initTRPC.create()

export const CollectionsRouter = t.router({
  postCollections: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ids: z.array(z.string()).exactOptional(),
        parentId: z.uuid().exactOptional(),
        isLocked: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(CollectionCreationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionIdItems: t.procedure
    .input(z.object({ collectionId: z.uuid(), ids: z.array(z.uuid()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionIdItems: t.procedure
    .input(z.object({ collectionId: z.uuid(), ids: z.array(z.uuid()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
