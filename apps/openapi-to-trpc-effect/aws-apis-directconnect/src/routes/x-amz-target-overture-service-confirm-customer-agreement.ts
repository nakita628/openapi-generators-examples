import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ConfirmCustomerAgreementRequestSchema,
  ConfirmCustomerAgreementResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceConfirmCustomerAgreementRouter = t.router({
  postXAmzTargetOvertureServiceConfirmCustomerAgreement: t.procedure
    .input(Schema.toStandardSchemaV1(ConfirmCustomerAgreementRequestSchema))
    .output(Schema.toStandardSchemaV1(ConfirmCustomerAgreementResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
