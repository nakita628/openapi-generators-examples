import { initTRPC, TRPCError } from '@trpc/server'
import { RenewDomainRequestSchema, RenewDomainResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515RenewDomainRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515RenewDomain: t.procedure
    .input(RenewDomainRequestSchema)
    .output(RenewDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
