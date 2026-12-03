import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListRxNormInferenceJobsRequestSchema,
  ListRxNormInferenceJobsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030ListRxNormInferenceJobsRouter = t.router({
  postXAmzTargetComprehendMedical20181030ListRxNormInferenceJobs: t.procedure
    .input(Schema.toStandardSchemaV1(ListRxNormInferenceJobsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListRxNormInferenceJobsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
