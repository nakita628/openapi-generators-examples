import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      serviceIds: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type('File'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
