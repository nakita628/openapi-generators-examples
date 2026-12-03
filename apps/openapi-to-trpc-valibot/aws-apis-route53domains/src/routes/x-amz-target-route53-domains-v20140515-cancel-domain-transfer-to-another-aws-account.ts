import { initTRPC, TRPCError } from '@trpc/server'
import {
  CancelDomainTransferToAnotherAwsAccountRequestSchema,
  CancelDomainTransferToAnotherAwsAccountResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515CancelDomainTransferToAnotherAwsAccountRouter =
  t.router({
    postXAmzTargetRoute53DomainsV20140515CancelDomainTransferToAnotherAwsAccount: t.procedure
      .input(CancelDomainTransferToAnotherAwsAccountRequestSchema)
      .output(CancelDomainTransferToAnotherAwsAccountResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
