import { os } from '@orpc/server'
import * as v from 'valibot'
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
    }),
  )
  .output(v.array(UsageSnapshotEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
