import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteAccessRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceDeleteAccessRouter = t.router({
  postXAmzTargetTransferServiceDeleteAccess: t.procedure
    .input(DeleteAccessRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
