import { initTRPC, TRPCError } from '@trpc/server'
import {
  TransferDomainToAnotherAwsAccountRequestSchema,
  TransferDomainToAnotherAwsAccountResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515TransferDomainToAnotherAwsAccountRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515TransferDomainToAnotherAwsAccount: t.procedure
    .input(TransferDomainToAnotherAwsAccountRequestSchema)
    .output(TransferDomainToAnotherAwsAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
