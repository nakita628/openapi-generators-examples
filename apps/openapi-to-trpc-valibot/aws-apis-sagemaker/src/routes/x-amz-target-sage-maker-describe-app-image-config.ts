import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeAppImageConfigRequestSchema,
  DescribeAppImageConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeAppImageConfigRouter = t.router({
  postXAmzTargetSageMakerDescribeAppImageConfig: t.procedure
    .input(DescribeAppImageConfigRequestSchema)
    .output(DescribeAppImageConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
