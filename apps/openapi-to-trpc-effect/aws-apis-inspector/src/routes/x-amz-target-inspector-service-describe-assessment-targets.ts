import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeAssessmentTargetsRequestSchema,
  DescribeAssessmentTargetsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceDescribeAssessmentTargetsRouter = t.router({
  postXAmzTargetInspectorServiceDescribeAssessmentTargets: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeAssessmentTargetsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeAssessmentTargetsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
