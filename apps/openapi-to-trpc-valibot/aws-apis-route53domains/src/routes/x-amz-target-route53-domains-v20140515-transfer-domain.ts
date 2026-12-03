import { initTRPC, TRPCError } from '@trpc/server'
import { TransferDomainRequestSchema, TransferDomainResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515TransferDomainRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515TransferDomain: t.procedure
    .input(TransferDomainRequestSchema)
    .output(TransferDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
