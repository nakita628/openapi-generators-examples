import { initTRPC, TRPCError } from '@trpc/server'
import {
  EnableDomainAutoRenewRequestSchema,
  EnableDomainAutoRenewResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515EnableDomainAutoRenewRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515EnableDomainAutoRenew: t.procedure
    .input(EnableDomainAutoRenewRequestSchema)
    .output(EnableDomainAutoRenewResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
