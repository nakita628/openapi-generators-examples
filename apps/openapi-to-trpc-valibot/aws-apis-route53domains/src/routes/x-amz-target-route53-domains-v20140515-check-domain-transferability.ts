import { initTRPC, TRPCError } from '@trpc/server'
import {
  CheckDomainTransferabilityRequestSchema,
  CheckDomainTransferabilityResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515CheckDomainTransferabilityRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515CheckDomainTransferability: t.procedure
    .input(CheckDomainTransferabilityRequestSchema)
    .output(CheckDomainTransferabilityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
