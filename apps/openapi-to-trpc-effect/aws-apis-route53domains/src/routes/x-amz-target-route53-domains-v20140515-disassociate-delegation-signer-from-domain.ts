import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociateDelegationSignerFromDomainRequestSchema,
  DisassociateDelegationSignerFromDomainResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53DomainsV20140515DisassociateDelegationSignerFromDomainRouter =
  t.router({
    postXAmzTargetRoute53DomainsV20140515DisassociateDelegationSignerFromDomain: t.procedure
      .input(Schema.toStandardSchemaV1(DisassociateDelegationSignerFromDomainRequestSchema))
      .output(Schema.toStandardSchemaV1(DisassociateDelegationSignerFromDomainResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
