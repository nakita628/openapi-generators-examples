import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeStudioLifecycleConfigRequestSchema,
  DescribeStudioLifecycleConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeStudioLifecycleConfigRouter = t.router({
  postXAmzTargetSageMakerDescribeStudioLifecycleConfig: t.procedure
    .input(DescribeStudioLifecycleConfigRequestSchema)
    .output(DescribeStudioLifecycleConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
