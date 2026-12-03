import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteProfileRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceDeleteProfileRouter = t.router({
  postXAmzTargetTransferServiceDeleteProfile: t.procedure
    .input(DeleteProfileRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
