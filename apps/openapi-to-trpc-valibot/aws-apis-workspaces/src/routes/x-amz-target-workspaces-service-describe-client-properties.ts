import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeClientPropertiesRequestSchema,
  DescribeClientPropertiesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDescribeClientPropertiesRouter = t.router({
  postXAmzTargetWorkspacesServiceDescribeClientProperties: t.procedure
    .input(DescribeClientPropertiesRequestSchema)
    .output(DescribeClientPropertiesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
