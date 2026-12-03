import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListPHIDetectionJobsRequestSchema,
  ListPHIDetectionJobsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030ListPHIDetectionJobsRouter = t.router({
  postXAmzTargetComprehendMedical20181030ListPHIDetectionJobs: t.procedure
    .input(Schema.toStandardSchemaV1(ListPHIDetectionJobsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListPHIDetectionJobsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
