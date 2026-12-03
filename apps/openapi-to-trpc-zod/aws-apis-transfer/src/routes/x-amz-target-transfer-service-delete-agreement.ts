import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteAgreementRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceDeleteAgreementRouter = t.router({
  postXAmzTargetTransferServiceDeleteAgreement: t.procedure
    .input(DeleteAgreementRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
