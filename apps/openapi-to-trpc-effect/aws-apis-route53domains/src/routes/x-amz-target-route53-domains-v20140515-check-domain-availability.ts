import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CheckDomainAvailabilityRequestSchema,
  CheckDomainAvailabilityResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515CheckDomainAvailabilityRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515CheckDomainAvailability: t.procedure
    .input(Schema.toStandardSchemaV1(CheckDomainAvailabilityRequestSchema))
    .output(Schema.toStandardSchemaV1(CheckDomainAvailabilityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
