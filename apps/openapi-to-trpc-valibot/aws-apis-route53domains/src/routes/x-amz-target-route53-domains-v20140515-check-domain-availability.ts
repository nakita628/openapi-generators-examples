import { initTRPC, TRPCError } from '@trpc/server'
import {
  CheckDomainAvailabilityRequestSchema,
  CheckDomainAvailabilityResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515CheckDomainAvailabilityRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515CheckDomainAvailability: t.procedure
    .input(CheckDomainAvailabilityRequestSchema)
    .output(CheckDomainAvailabilityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
