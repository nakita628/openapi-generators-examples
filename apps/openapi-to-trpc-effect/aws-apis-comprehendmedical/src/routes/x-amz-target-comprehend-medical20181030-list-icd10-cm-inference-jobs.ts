import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListICD10CMInferenceJobsRequestSchema,
  ListICD10CMInferenceJobsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030ListICD10CMInferenceJobsRouter = t.router({
  postXAmzTargetComprehendMedical20181030ListICD10CMInferenceJobs: t.procedure
    .input(Schema.toStandardSchemaV1(ListICD10CMInferenceJobsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListICD10CMInferenceJobsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
