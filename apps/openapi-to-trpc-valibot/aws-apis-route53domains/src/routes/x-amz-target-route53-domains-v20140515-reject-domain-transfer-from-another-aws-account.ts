import { initTRPC, TRPCError } from '@trpc/server'
import {
  RejectDomainTransferFromAnotherAwsAccountRequestSchema,
  RejectDomainTransferFromAnotherAwsAccountResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515RejectDomainTransferFromAnotherAwsAccountRouter =
  t.router({
    postXAmzTargetRoute53DomainsV20140515RejectDomainTransferFromAnotherAwsAccount: t.procedure
      .input(RejectDomainTransferFromAnotherAwsAccountRequestSchema)
      .output(RejectDomainTransferFromAnotherAwsAccountResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
