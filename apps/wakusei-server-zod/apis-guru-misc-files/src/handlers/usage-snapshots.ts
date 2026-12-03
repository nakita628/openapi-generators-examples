import { os } from '@orpc/server'
import * as z from 'zod'
import { UsageSnapshotEntitySchema } from '../components'

export const getUsageSnapshots = os
  .route({
    method: 'GET',
    path: '/usage_snapshots',
    tags: ['usage_snapshots'],
    summary: 'List Usage Snapshots',
    description: 'List Usage Snapshots',
    successDescription: 'A list of UsageSnapshots objects.',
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
    }),
  )
  .output(z.array(UsageSnapshotEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
