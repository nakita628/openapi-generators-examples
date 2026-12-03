import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CollectionListSchema,
  CollectionModelSchema,
  CreateCollectionRequestSchema,
} from '../components'

const t = initTRPC.create()

export const collectionsRouter = t.router({
  getCollections: t.procedure.output(Schema.toStandardSchemaV1(CollectionListSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCollections: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCollectionRequestSchema))
    .output(Schema.toStandardSchemaV1(CollectionModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(CollectionModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ collection_name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
