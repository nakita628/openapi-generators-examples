import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeHapgRequestSchema, DescribeHapgResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCloudHsmFrontendServiceDescribeHapgRouter = t.router({
  postXAmzTargetCloudHsmFrontendServiceDescribeHapg: t.procedure
    .input(DescribeHapgRequestSchema)
    .output(DescribeHapgResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
