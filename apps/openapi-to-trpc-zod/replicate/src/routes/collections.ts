import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  SchemasCollectionResponseSchema,
  SchemasPaginatedCollectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const collectionsRouter = t.router({
  getCollections: t.procedure.output(SchemasPaginatedCollectionResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCollectionsCollectionSlug: t.procedure
    .input(z.object({ collection_slug: z.string() }))
    .output(SchemasCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
