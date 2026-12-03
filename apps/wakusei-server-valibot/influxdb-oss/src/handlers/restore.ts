import { os } from '@orpc/server'
import * as v from 'valibot'
import { BucketMetadataManifestSchema, RestoredBucketMappingsSchema } from '../components'

export const postRestoreKv = os
  .route({
    method: 'POST',
    path: '/restore/kv',
    tags: ['Restore'],
    summary: 'Overwrite the embedded KV store on the server with a backed-up snapshot.',
    successDescription: 'KV store successfully overwritten.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRestoreSql = os
  .route({
    method: 'POST',
    path: '/restore/sql',
    tags: ['Restore'],
    summary: 'Overwrite the embedded SQL store on the server with a backed-up snapshot.',
    successStatus: 204,
    successDescription: 'SQL store successfully overwritten.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRestoreBucketBucketID = os
  .route({
    method: 'POST',
    path: '/restore/bucket/{bucketID}',
    tags: ['Restore'],
    summary: 'Overwrite storage metadata for a bucket with shard info from a backup.',
    deprecated: true,
    successDescription: 'ID mappings for shards in bucket.',
  })
  .input(v.object({ bucketID: v.string() }))
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRestoreBucketMetadata = os
  .route({
    method: 'POST',
    path: '/restore/bucketMetadata',
    tags: ['Restore'],
    summary: 'Create a new bucket pre-seeded with shard info from a backup.',
    successStatus: 201,
    successDescription: 'ID mappings for shards in new bucket.',
  })
  .input(BucketMetadataManifestSchema)
  .output(RestoredBucketMappingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRestoreShardsShardID = os
  .route({
    method: 'POST',
    path: '/restore/shards/{shardID}',
    tags: ['Restore'],
    summary: 'Restore a TSM snapshot into a shard.',
    successStatus: 204,
    successDescription: 'TSM snapshot successfully restored.',
  })
  .input(v.object({ shardID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
