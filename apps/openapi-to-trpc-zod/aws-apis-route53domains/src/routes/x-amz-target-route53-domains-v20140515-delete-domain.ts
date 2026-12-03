import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteDomainRequestSchema, DeleteDomainResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515DeleteDomainRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515DeleteDomain: t.procedure
    .input(DeleteDomainRequestSchema)
    .output(DeleteDomainResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
