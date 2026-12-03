import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateAgreementRequestSchema, CreateAgreementResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceCreateAgreementRouter = t.router({
  postXAmzTargetTransferServiceCreateAgreement: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAgreementRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateAgreementResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
