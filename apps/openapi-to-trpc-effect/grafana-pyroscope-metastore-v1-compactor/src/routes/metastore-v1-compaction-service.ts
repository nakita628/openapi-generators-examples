import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(MetastoreV1DeleteDatasetsRequestSchema))
    .output(Schema.toStandardSchemaV1(MetastoreV1DeleteDatasetsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetastoreV1CompactionServiceListCompactionJobs: t.procedure
    .input(Schema.toStandardSchemaV1(MetastoreV1ListCompactionJobsRequestSchema))
    .output(Schema.toStandardSchemaV1(MetastoreV1ListCompactionJobsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetastoreV1CompactionServicePollCompactionJobs: t.procedure
    .input(Schema.toStandardSchemaV1(MetastoreV1PollCompactionJobsRequestSchema))
    .output(Schema.toStandardSchemaV1(MetastoreV1PollCompactionJobsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
