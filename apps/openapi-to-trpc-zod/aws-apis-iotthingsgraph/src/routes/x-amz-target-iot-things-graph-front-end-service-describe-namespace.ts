import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeNamespaceRequestSchema, DescribeNamespaceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceDescribeNamespaceRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceDescribeNamespace: t.procedure
    .input(DescribeNamespaceRequestSchema)
    .output(DescribeNamespaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
