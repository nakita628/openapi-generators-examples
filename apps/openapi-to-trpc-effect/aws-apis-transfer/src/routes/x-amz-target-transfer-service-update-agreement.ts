import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateAgreementRequestSchema, UpdateAgreementResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceUpdateAgreementRouter = t.router({
  postXAmzTargetTransferServiceUpdateAgreement: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateAgreementRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateAgreementResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
