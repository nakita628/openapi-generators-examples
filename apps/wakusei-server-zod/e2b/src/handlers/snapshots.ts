import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      sandboxID: z
        .string()
        .meta({ description: 'Filter snapshots by source sandbox ID' })
        .exactOptional(),
      name: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
  )
  .output(z.array(SnapshotInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
