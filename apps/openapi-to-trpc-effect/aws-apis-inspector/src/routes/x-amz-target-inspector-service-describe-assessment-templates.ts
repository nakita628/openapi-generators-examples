import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeAssessmentTemplatesRequestSchema,
  DescribeAssessmentTemplatesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceDescribeAssessmentTemplatesRouter = t.router({
  postXAmzTargetInspectorServiceDescribeAssessmentTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeAssessmentTemplatesRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeAssessmentTemplatesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
