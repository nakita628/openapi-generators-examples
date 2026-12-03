import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeRxNormInferenceJobRequestSchema,
  DescribeRxNormInferenceJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030DescribeRxNormInferenceJobRouter = t.router({
  postXAmzTargetComprehendMedical20181030DescribeRxNormInferenceJob: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeRxNormInferenceJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeRxNormInferenceJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
