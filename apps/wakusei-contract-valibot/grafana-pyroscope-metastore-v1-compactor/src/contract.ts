import { oc } from '@orpc/contract'
import {
  MetastoreV1DeleteDatasetsRequestSchema,
  MetastoreV1DeleteDatasetsResponseSchema,
  MetastoreV1ListCompactionJobsRequestSchema,
  MetastoreV1ListCompactionJobsResponseSchema,
  MetastoreV1PollCompactionJobsRequestSchema,
  MetastoreV1PollCompactionJobsResponseSchema,
} from './components'

export const contract = {
  postMetastoreV1CompactionServiceDeleteDatasets: oc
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
    .output(MetastoreV1DeleteDatasetsResponseSchema),
  postMetastoreV1CompactionServiceListCompactionJobs: oc
    .route({
      method: 'POST',
      path: '/metastore.v1.CompactionService/ListCompactionJobs',
      tags: ['metastore.v1.CompactionService'],
      summary: 'Read-only snapshot of queued and assigned jobs.',
      description: 'Read-only snapshot of queued and assigned jobs.',
      successDescription: 'Success',
    })
    .input(MetastoreV1ListCompactionJobsRequestSchema)
    .output(MetastoreV1ListCompactionJobsResponseSchema),
  postMetastoreV1CompactionServicePollCompactionJobs: oc
    .route({
      method: 'POST',
      path: '/metastore.v1.CompactionService/PollCompactionJobs',
      tags: ['metastore.v1.CompactionService'],
      summary: 'Used to both retrieve jobs and update the jobs status at the same time.',
      description: 'Used to both retrieve jobs and update the jobs status at the same time.',
      successDescription: 'Success',
    })
    .input(MetastoreV1PollCompactionJobsRequestSchema)
    .output(MetastoreV1PollCompactionJobsResponseSchema),
}
