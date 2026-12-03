import { os } from '@orpc/server'
import {
  MetastoreV1DeleteDatasetsRequestSchema,
  MetastoreV1DeleteDatasetsResponseSchema,
  MetastoreV1ListCompactionJobsRequestSchema,
  MetastoreV1ListCompactionJobsResponseSchema,
  MetastoreV1PollCompactionJobsRequestSchema,
  MetastoreV1PollCompactionJobsResponseSchema,
} from '../components'

export const postMetastoreV1CompactionServiceDeleteDatasets = os
  .route({
    method: 'POST',
    path: '/metastore.v1.CompactionService/DeleteDatasets',
    tags: ['metastore.v1.CompactionService'],
    summary:
      'Plans whole-dataset deletion; dry runs are read-only, non-dry runs require the leader.',
    description:
      'Plans whole-dataset deletion; dry runs are read-only, non-dry runs require the leader.',
    successDescription: 'Success',
  })
  .input(MetastoreV1DeleteDatasetsRequestSchema)
  .output(MetastoreV1DeleteDatasetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMetastoreV1CompactionServiceListCompactionJobs = os
  .route({
    method: 'POST',
    path: '/metastore.v1.CompactionService/ListCompactionJobs',
    tags: ['metastore.v1.CompactionService'],
    summary: 'Read-only snapshot of queued and assigned jobs.',
    description: 'Read-only snapshot of queued and assigned jobs.',
    successDescription: 'Success',
  })
  .input(MetastoreV1ListCompactionJobsRequestSchema)
  .output(MetastoreV1ListCompactionJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMetastoreV1CompactionServicePollCompactionJobs = os
  .route({
    method: 'POST',
    path: '/metastore.v1.CompactionService/PollCompactionJobs',
    tags: ['metastore.v1.CompactionService'],
    summary: 'Used to both retrieve jobs and update the jobs status at the same time.',
    description: 'Used to both retrieve jobs and update the jobs status at the same time.',
    successDescription: 'Success',
  })
  .input(MetastoreV1PollCompactionJobsRequestSchema)
  .output(MetastoreV1PollCompactionJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
