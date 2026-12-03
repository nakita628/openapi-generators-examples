import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeUserProfileRequestSchema, DescribeUserProfileResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeUserProfileRouter = t.router({
  postXAmzTargetSageMakerDescribeUserProfile: t.procedure
    .input(DescribeUserProfileRequestSchema)
    .output(DescribeUserProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
