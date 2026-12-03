import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeAssessmentRunsRequestSchema,
  DescribeAssessmentRunsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceDescribeAssessmentRunsRouter = t.router({
  postXAmzTargetInspectorServiceDescribeAssessmentRuns: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeAssessmentRunsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeAssessmentRunsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
