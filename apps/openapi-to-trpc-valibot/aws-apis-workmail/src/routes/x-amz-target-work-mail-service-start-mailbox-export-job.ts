import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartMailboxExportJobRequestSchema,
  StartMailboxExportJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceStartMailboxExportJobRouter = t.router({
  postXAmzTargetWorkMailServiceStartMailboxExportJob: t.procedure
    .input(StartMailboxExportJobRequestSchema)
    .output(StartMailboxExportJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
