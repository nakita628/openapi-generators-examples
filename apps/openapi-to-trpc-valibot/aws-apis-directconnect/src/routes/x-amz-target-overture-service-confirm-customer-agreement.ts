import { initTRPC, TRPCError } from '@trpc/server'
import {
  ConfirmCustomerAgreementRequestSchema,
  ConfirmCustomerAgreementResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceConfirmCustomerAgreementRouter = t.router({
  postXAmzTargetOvertureServiceConfirmCustomerAgreement: t.procedure
    .input(ConfirmCustomerAgreementRequestSchema)
    .output(ConfirmCustomerAgreementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
