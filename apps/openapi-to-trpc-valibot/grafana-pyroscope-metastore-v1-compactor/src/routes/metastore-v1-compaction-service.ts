import { initTRPC, TRPCError } from '@trpc/server'
import {
  MetastoreV1DeleteDatasetsRequestSchema,
  MetastoreV1DeleteDatasetsResponseSchema,
  MetastoreV1ListCompactionJobsRequestSchema,
  MetastoreV1ListCompactionJobsResponseSchema,
  MetastoreV1PollCompactionJobsRequestSchema,
  MetastoreV1PollCompactionJobsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const metastoreV1CompactionServiceRouter = t.router({
  postMetastoreV1CompactionServiceDeleteDatasets: t.procedure
    .input(MetastoreV1DeleteDatasetsRequestSchema)
    .output(MetastoreV1DeleteDatasetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetastoreV1CompactionServiceListCompactionJobs: t.procedure
    .input(MetastoreV1ListCompactionJobsRequestSchema)
    .output(MetastoreV1ListCompactionJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetastoreV1CompactionServicePollCompactionJobs: t.procedure
    .input(MetastoreV1PollCompactionJobsRequestSchema)
    .output(MetastoreV1PollCompactionJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
