import { os } from '@orpc/server'
import * as v from 'valibot'
import { SnapshotInfoSchema } from '../components'

export const getSnapshots = os
  .route({
    method: 'GET',
    path: '/snapshots',
    tags: ['snapshots'],
    summary: 'List snapshots',
    description: 'List all snapshots for the team',
    successDescription: 'Successfully returned snapshots',
  })
  .input(
    v.object({
      sandboxID: v.optional(
        v.pipe(v.string(), v.description('Filter snapshots by source sandbox ID')),
      ),
      name: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      nextToken: v.optional(v.string()),
    }),
  )
  .output(v.array(SnapshotInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
