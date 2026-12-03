import { os } from '@orpc/server'
import * as z from 'zod'
import { UsageDailySnapshotEntitySchema } from '../components'

export const getUsageDailySnapshots = os
  .route({
    method: 'GET',
    path: '/usage_daily_snapshots',
    tags: ['usage_daily_snapshots'],
    summary: 'List Usage Daily Snapshots',
    description: 'List Usage Daily Snapshots',
    successDescription: 'A list of UsageDailySnapshots objects.',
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
  .output(z.array(UsageDailySnapshotEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
