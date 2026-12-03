import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeCompilationJobRequestSchema,
  DescribeCompilationJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeCompilationJobRouter = t.router({
  postXAmzTargetSageMakerDescribeCompilationJob: t.procedure
    .input(DescribeCompilationJobRequestSchema)
    .output(DescribeCompilationJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
