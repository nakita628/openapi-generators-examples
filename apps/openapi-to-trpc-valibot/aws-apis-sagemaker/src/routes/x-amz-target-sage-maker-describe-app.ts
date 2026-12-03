import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeAppRequestSchema, DescribeAppResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeAppRouter = t.router({
  postXAmzTargetSageMakerDescribeApp: t.procedure
    .input(DescribeAppRequestSchema)
    .output(DescribeAppResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
