import { initTRPC, TRPCError } from '@trpc/server'
import {
  CancelMailboxExportJobRequestSchema,
  CancelMailboxExportJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceCancelMailboxExportJobRouter = t.router({
  postXAmzTargetWorkMailServiceCancelMailboxExportJob: t.procedure
    .input(CancelMailboxExportJobRequestSchema)
    .output(CancelMailboxExportJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
