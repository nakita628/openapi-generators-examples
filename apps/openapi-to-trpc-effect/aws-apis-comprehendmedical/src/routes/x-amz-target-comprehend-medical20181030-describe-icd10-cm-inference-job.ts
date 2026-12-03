import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeICD10CMInferenceJobRequestSchema,
  DescribeICD10CMInferenceJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030DescribeICD10CMInferenceJobRouter = t.router({
  postXAmzTargetComprehendMedical20181030DescribeICD10CMInferenceJob: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeICD10CMInferenceJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeICD10CMInferenceJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
