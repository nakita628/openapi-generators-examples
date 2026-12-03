import { os } from '@orpc/server'
import * as v from 'valibot'
import { SnapshotDescriptionSchema, UsageSchema } from '../components'

export const getSnapshots = os
  .route({
    method: 'GET',
    path: '/snapshots',
    tags: ['Snapshots'],
    summary: 'List of storage snapshots',
    description: 'Get list of snapshots of the whole storage',
    successDescription: 'successful operation',
  })
  .output(
    v.object({
      usage: v.optional(v.union([UsageSchema, v.nullable(v.any())]), null),
      time: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Time spent to process this request'),
          v.metadata({ examples: [0.002] }),
        ),
      ),
      status: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ok'] }))),
      result: v.optional(v.array(SnapshotDescriptionSchema)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSnapshots = os
  .route({
    method: 'POST',
    path: '/snapshots',
    tags: ['Snapshots'],
    summary: 'Create storage snapshot',
    description: 'Create new snapshot of the whole storage',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      wait: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        time: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Time spent to process this request'),
          v.metadata({ examples: [0.002] }),
        ),
        status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        result: SnapshotDescriptionSchema,
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSnapshotsSnapshotName = os
  .route({
    method: 'GET',
    path: '/snapshots/{snapshot_name}',
    tags: ['Snapshots'],
    summary: 'Download storage snapshot',
    description: 'Download specified snapshot of the whole storage as a file',
    successDescription: 'Snapshot file',
  })
  .input(v.object({ snapshot_name: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSnapshotsSnapshotName = os
  .route({
    method: 'DELETE',
    path: '/snapshots/{snapshot_name}',
    tags: ['Snapshots'],
    summary: 'Delete storage snapshot',
    description: 'Delete snapshot of the whole storage',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      snapshot_name: v.string(),
      wait: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        time: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Time spent to process this request'),
          v.metadata({ examples: [0.002] }),
        ),
        status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        result: v.boolean(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
