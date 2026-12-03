import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CollectionDefinitionSchema,
  CollectionNameSchema,
  CollectionSchema,
  CollectionsListSchema,
} from '../components'

const t = initTRPC.create()

export const collectionsRouter = t.router({
  getCollections: t.procedure.output(Schema.toStandardSchemaV1(CollectionsListSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCollections: t.procedure
    .input(Schema.toStandardSchemaV1(CollectionDefinitionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsCollectionName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ collectionName: CollectionNameSchema })))
    .output(Schema.toStandardSchemaV1(CollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ collectionName: CollectionNameSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
