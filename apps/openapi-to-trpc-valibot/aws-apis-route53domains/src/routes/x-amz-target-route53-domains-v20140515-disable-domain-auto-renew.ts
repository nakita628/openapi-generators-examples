import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisableDomainAutoRenewRequestSchema,
  DisableDomainAutoRenewResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515DisableDomainAutoRenewRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515DisableDomainAutoRenew: t.procedure
    .input(DisableDomainAutoRenewRequestSchema)
    .output(DisableDomainAutoRenewResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
