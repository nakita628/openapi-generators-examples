import { os } from '@orpc/server'
import * as z from 'zod'

export const getBackupKv = os
  .route({
    method: 'GET',
    path: '/backup/kv',
    tags: ['Backup'],
    summary:
      "Download snapshot of metadata stored in the server's embedded KV store. Don't use with InfluxDB versions greater than InfluxDB 2.1.x.",
    description:
      "Retrieves a snapshot of metadata stored in the server's embedded KV store.\nInfluxDB versions greater than 2.1.x don't include metadata stored in embedded SQL;\navoid using this endpoint with versions greater than 2.1.x.\n",
    deprecated: true,
    successDescription: 'Success. The response contains a snapshot of KV metadata.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBackupMetadata = os
  .route({
    method: 'GET',
    path: '/backup/metadata',
    tags: ['Backup'],
    summary: 'Download snapshot of all metadata in the server',
    successDescription: 'Snapshot of metadata',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBackupShardsShardID = os
  .route({
    method: 'GET',
    path: '/backup/shards/{shardID}',
    tags: ['Backup'],
    summary: 'Download snapshot of all TSM data in a shard',
    successDescription: 'TSM snapshot.',
  })
  .input(
    z.object({
      shardID: z.coerce.bigint().pipe(z.int64()),
      since: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
