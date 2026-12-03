import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeAssessmentTargetsRequestSchema,
  DescribeAssessmentTargetsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceDescribeAssessmentTargetsRouter = t.router({
  postXAmzTargetInspectorServiceDescribeAssessmentTargets: t.procedure
    .input(DescribeAssessmentTargetsRequestSchema)
    .output(DescribeAssessmentTargetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
