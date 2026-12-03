import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeImageRequestSchema, DescribeImageResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeImageRouter = t.router({
  postXAmzTargetSageMakerDescribeImage: t.procedure
    .input(DescribeImageRequestSchema)
    .output(DescribeImageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
