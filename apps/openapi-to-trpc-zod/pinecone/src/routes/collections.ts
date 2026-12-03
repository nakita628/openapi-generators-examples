import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CollectionListSchema,
  CollectionModelSchema,
  CreateCollectionRequestSchema,
} from '../components'

const t = initTRPC.create()

export const collectionsRouter = t.router({
  getCollections: t.procedure.output(CollectionListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCollections: t.procedure
    .input(CreateCollectionRequestSchema)
    .output(CollectionModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionName: t.procedure
    .input(z.object({ collection_name: z.string() }))
    .output(CollectionModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionName: t.procedure
    .input(z.object({ collection_name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
