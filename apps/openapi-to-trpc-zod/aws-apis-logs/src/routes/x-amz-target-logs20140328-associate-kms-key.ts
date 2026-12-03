import { initTRPC, TRPCError } from '@trpc/server'
import { AssociateKmsKeyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328AssociateKmsKeyRouter = t.router({
  postXAmzTargetLogs20140328AssociateKmsKey: t.procedure
    .input(AssociateKmsKeyRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
