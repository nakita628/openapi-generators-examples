import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  SchemasCollectionResponseSchema,
  SchemasPaginatedCollectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const collectionsRouter = t.router({
  getCollections: t.procedure
    .output(Schema.toStandardSchemaV1(SchemasPaginatedCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ collection_slug: Schema.String })))
    .output(Schema.toStandardSchemaV1(SchemasCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
