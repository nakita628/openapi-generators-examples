import { os } from '@orpc/server'
import { SummarizedTaskViewSchema } from '../components'

export const postSnapshots = os
  .route({
    method: 'POST',
    path: '/snapshots',
    tags: ['Snapshots'],
    summary: 'Create a snapshot',
    description:
      'Triggers a snapshot creation process. Once the process is complete, a snapshot is created in the snapshot directory. If the snapshot directory does not exist yet, it will be created.',
    successStatus: 202,
    successDescription: 'Snapshot is being created',
  })
  .output(SummarizedTaskViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
