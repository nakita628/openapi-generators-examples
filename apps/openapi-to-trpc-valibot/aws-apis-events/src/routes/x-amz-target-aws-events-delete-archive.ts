import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteArchiveRequestSchema, DeleteArchiveResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsDeleteArchiveRouter = t.router({
  postXAmzTargetAWSEventsDeleteArchive: t.procedure
    .input(DeleteArchiveRequestSchema)
    .output(DeleteArchiveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
