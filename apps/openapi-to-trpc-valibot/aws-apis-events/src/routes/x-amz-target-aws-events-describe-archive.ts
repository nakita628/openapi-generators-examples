import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeArchiveRequestSchema, DescribeArchiveResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsDescribeArchiveRouter = t.router({
  postXAmzTargetAWSEventsDescribeArchive: t.procedure
    .input(DescribeArchiveRequestSchema)
    .output(DescribeArchiveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
