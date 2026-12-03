import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CheckDomainTransferabilityRequestSchema,
  CheckDomainTransferabilityResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515CheckDomainTransferabilityRouter = t.router({
  postXAmzTargetRoute53DomainsV20140515CheckDomainTransferability: t.procedure
    .input(Schema.toStandardSchemaV1(CheckDomainTransferabilityRequestSchema))
    .output(Schema.toStandardSchemaV1(CheckDomainTransferabilityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
