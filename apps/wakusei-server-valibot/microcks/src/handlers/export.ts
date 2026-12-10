import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      serviceIds: v.pipe(
        v.unknown(),
        v.metadata({ type: 'array', items: { type: 'string' } }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  )
  .output(v.file())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
