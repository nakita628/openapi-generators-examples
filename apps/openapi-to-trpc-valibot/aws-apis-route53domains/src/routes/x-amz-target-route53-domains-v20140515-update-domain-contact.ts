import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateDomainContactRequestSchema, UpdateDomainContactResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515UpdateDomainContactRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515UpdateDomainContact: t.procedure
    .input(UpdateDomainContactRequestSchema)
    .output(UpdateDomainContactResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
