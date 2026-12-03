import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      usage: z.union([UsageSchema, z.any().nullable()]).default(null).exactOptional(),
      time: z
        .float32()
        .meta({ description: 'Time spent to process this request', examples: [0.002] })
        .exactOptional(),
      status: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
      result: z.array(SnapshotDescriptionSchema).exactOptional(),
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
  .input(z.object({ wait: z.stringbool().exactOptional() }))
  .output(
    z.object({
      time: z
        .float32()
        .meta({ description: 'Time spent to process this request', examples: [0.002] })
        .exactOptional(),
      status: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
      result: SnapshotDescriptionSchema.exactOptional(),
    }),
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
  .input(z.object({ snapshot_name: z.string() }))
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
  .input(z.object({ snapshot_name: z.string(), wait: z.stringbool().exactOptional() }))
  .output(
    z.object({
      time: z
        .float32()
        .meta({ description: 'Time spent to process this request', examples: [0.002] })
        .exactOptional(),
      status: z
        .string()
        .meta({ examples: ['ok'] })
        .exactOptional(),
      result: z.boolean().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
