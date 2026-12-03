import { os } from '@orpc/server'
import * as z from 'zod'
import { RemoteBandwidthSnapshotEntitySchema } from '../components'

export const getRemoteBandwidthSnapshots = os
  .route({
    method: 'GET',
    path: '/remote_bandwidth_snapshots',
    tags: ['remote_bandwidth_snapshots'],
    summary: 'List Remote Bandwidth Snapshots',
    description: 'List Remote Bandwidth Snapshots',
    successDescription: 'A list of RemoteBandwidthSnapshots objects.',
  })
  .input(
    z.object({
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort_by: z.object({}).exactOptional(),
      filter: z.object({}).exactOptional(),
      filter_gt: z.object({}).exactOptional(),
      filter_gteq: z.object({}).exactOptional(),
      filter_like: z.object({}).exactOptional(),
      filter_lt: z.object({}).exactOptional(),
      filter_lteq: z.object({}).exactOptional(),
    }),
  )
  .output(z.array(RemoteBandwidthSnapshotEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
