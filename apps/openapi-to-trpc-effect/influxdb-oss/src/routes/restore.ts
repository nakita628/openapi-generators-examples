import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BucketMetadataManifestSchema, RestoredBucketMappingsSchema } from '../components'

const t = initTRPC.create()

export const restoreRouter = t.router({
  postRestoreKv: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'token is the root token for the instance after restore (this is overwritten during the restore)',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestoreSql: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRestoreBucketBucketID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestoreBucketMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(BucketMetadataManifestSchema))
    .output(Schema.toStandardSchemaV1(RestoredBucketMappingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestoreShardsShardID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ shardID: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
