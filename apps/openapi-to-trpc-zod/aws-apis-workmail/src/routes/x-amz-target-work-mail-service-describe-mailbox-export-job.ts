import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeMailboxExportJobRequestSchema,
  DescribeMailboxExportJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDescribeMailboxExportJobRouter = t.router({
  postXAmzTargetWorkMailServiceDescribeMailboxExportJob: t.procedure
    .input(DescribeMailboxExportJobRequestSchema)
    .output(DescribeMailboxExportJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
