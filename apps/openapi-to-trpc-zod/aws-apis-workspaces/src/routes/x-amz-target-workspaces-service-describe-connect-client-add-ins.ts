import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeConnectClientAddInsRequestSchema,
  DescribeConnectClientAddInsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDescribeConnectClientAddInsRouter = t.router({
  postXAmzTargetWorkspacesServiceDescribeConnectClientAddIns: t.procedure
    .input(DescribeConnectClientAddInsRequestSchema)
    .output(DescribeConnectClientAddInsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
