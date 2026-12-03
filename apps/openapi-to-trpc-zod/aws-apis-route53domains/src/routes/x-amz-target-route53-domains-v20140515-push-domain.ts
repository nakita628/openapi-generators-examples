import { initTRPC, TRPCError } from '@trpc/server'
import { PushDomainRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515PushDomainRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515PushDomain: t.procedure
    .input(PushDomainRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
