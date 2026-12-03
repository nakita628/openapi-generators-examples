import { os } from '@orpc/server'
import * as z from 'zod'

export const getExport = os
  .route({
    method: 'GET',
    path: '/export',
    tags: ['mock'],
    summary: 'Export a snapshot',
    description: 'Export a repostiory snapshot with requested services',
    successDescription: 'Snapshot file representing the export of requested services',
  })
  .input(
    z.object({
      serviceIds: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
    }),
  )
  .output(z.file())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
