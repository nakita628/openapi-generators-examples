import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeDirectoryConfigsRequestSchema,
  DescribeDirectoryConfigsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDescribeDirectoryConfigsRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDescribeDirectoryConfigs: t.procedure
    .input(DescribeDirectoryConfigsRequestSchema)
    .output(DescribeDirectoryConfigsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
