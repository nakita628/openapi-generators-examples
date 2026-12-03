import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetFirewallDomainListRequestSchema,
  GetFirewallDomainListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverGetFirewallDomainListRouter = t.router({
  postXAmzTargetRoute53ResolverGetFirewallDomainList: t.procedure
    .input(Schema.toStandardSchemaV1(GetFirewallDomainListRequestSchema))
    .output(Schema.toStandardSchemaV1(GetFirewallDomainListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
