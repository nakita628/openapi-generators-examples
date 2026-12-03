import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(RemoteBandwidthSnapshotEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
