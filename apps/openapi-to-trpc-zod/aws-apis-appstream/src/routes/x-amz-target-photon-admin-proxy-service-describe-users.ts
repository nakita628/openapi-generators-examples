import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeUsersRequestSchema, DescribeUsersResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDescribeUsersRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDescribeUsers: t.procedure
    .input(DescribeUsersRequestSchema)
    .output(DescribeUsersResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
