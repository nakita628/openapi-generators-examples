import { initTRPC, TRPCError } from '@trpc/server'
import { GetDomainDetailRequestSchema, GetDomainDetailResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515GetDomainDetailRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515GetDomainDetail: t.procedure
    .input(GetDomainDetailRequestSchema)
    .output(GetDomainDetailResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
