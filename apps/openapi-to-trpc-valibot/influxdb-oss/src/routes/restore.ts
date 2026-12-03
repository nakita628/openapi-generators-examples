import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BucketMetadataManifestSchema, RestoredBucketMappingsSchema } from '../components'

const t = initTRPC.create()

export const restoreRouter = t.router({
  postRestoreKv: t.procedure
    .output(
      v.partial(
        v.object({
          token: v.pipe(
            v.string(),
            v.description(
              'token is the root token for the instance after restore (this is overwritten during the restore)',
            ),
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
    .input(v.object({ bucketID: v.string() }))
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestoreBucketMetadata: t.procedure
    .input(BucketMetadataManifestSchema)
    .output(RestoredBucketMappingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestoreShardsShardID: t.procedure.input(v.object({ shardID: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
