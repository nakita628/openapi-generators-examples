import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeGroupRequestSchema, DescribeGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIdentityStoreDescribeGroupRouter = t.router({
  postXAmzTargetAWSIdentityStoreDescribeGroup: t.procedure
    .input(DescribeGroupRequestSchema)
    .output(DescribeGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
