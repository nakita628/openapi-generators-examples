import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      cursor: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      sort_by: v.optional(v.object({})),
      filter: v.optional(v.object({})),
      filter_gt: v.optional(v.object({})),
      filter_gteq: v.optional(v.object({})),
      filter_like: v.optional(v.object({})),
      filter_lt: v.optional(v.object({})),
      filter_lteq: v.optional(v.object({})),
    }),
  )
  .output(v.array(UsageDailySnapshotEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
