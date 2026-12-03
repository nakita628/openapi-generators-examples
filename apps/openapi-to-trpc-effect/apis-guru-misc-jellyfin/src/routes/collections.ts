import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { CollectionCreationResultSchema } from '../components'

const t = initTRPC.create()

export const CollectionsRouter = t.router({
  postCollections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The name of the collection.' }),
          ),
          ids: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Item Ids to add to the collection.',
            }),
          ),
          parentId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
              description: 'Optional. Create the collection within a specific folder.',
            }),
          ),
          isLocked: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            { description: 'Whether or not to lock the new collection.' },
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionCreationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsCollectionIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collectionId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The collection id.',
          }),
          ids: Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
            description: 'Item ids, comma delimited.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCollectionsCollectionIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collectionId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The collection id.',
          }),
          ids: Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
            description: 'Item ids, comma delimited.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
