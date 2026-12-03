import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ClusterRequestSchema, ClusterResponseSchema, JobIdSchema } from '../components'

const t = initTRPC.create()

export const clusterRouter = t.router({
  postCluster: t.procedure
    .input(Schema.toStandardSchemaV1(ClusterRequestSchema))
    .output(Schema.toStandardSchemaV1(ClusterResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClusterCalculate: t.procedure
    .input(Schema.toStandardSchemaV1(ClusterRequestSchema))
    .output(Schema.toStandardSchemaV1(JobIdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClusterSolutionJobId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ClusterResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
