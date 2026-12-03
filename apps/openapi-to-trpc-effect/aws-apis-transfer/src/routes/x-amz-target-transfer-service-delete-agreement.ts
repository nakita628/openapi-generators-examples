import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteAgreementRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceDeleteAgreementRouter = t.router({
  postXAmzTargetTransferServiceDeleteAgreement: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteAgreementRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
