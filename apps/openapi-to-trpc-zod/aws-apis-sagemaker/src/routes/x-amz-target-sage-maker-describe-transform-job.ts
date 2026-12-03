import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeTransformJobRequestSchema,
  DescribeTransformJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeTransformJobRouter = t.router({
  postXAmzTargetSageMakerDescribeTransformJob: t.procedure
    .input(DescribeTransformJobRequestSchema)
    .output(DescribeTransformJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
