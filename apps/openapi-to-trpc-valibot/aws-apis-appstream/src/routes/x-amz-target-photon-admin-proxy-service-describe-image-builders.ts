import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeImageBuildersRequestSchema,
  DescribeImageBuildersResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDescribeImageBuildersRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDescribeImageBuilders: t.procedure
    .input(DescribeImageBuildersRequestSchema)
    .output(DescribeImageBuildersResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
