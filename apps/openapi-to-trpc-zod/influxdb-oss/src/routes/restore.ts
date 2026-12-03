import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BucketMetadataManifestSchema, RestoredBucketMappingsSchema } from '../components'

const t = initTRPC.create()

export const restoreRouter = t.router({
  postRestoreKv: t.procedure
    .output(
      z.object({
        token: z
          .string()
          .meta({
            description:
              'token is the root token for the instance after restore (this is overwritten during the restore)',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestoreSql: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRestoreBucketBucketID: t.procedure
    .input(z.object({ bucketID: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestoreBucketMetadata: t.procedure
    .input(BucketMetadataManifestSchema)
    .output(RestoredBucketMappingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRestoreShardsShardID: t.procedure.input(z.object({ shardID: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
