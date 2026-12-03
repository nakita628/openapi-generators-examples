import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      shardID: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      since: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
