import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteHostKeyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceDeleteHostKeyRouter = t.router({
  postXAmzTargetTransferServiceDeleteHostKey: t.procedure
    .input(DeleteHostKeyRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
