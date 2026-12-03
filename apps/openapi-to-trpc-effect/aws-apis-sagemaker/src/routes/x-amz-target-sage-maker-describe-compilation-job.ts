import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeCompilationJobRequestSchema,
  DescribeCompilationJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeCompilationJobRouter = t.router({
  postXAmzTargetSageMakerDescribeCompilationJob: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeCompilationJobRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeCompilationJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
