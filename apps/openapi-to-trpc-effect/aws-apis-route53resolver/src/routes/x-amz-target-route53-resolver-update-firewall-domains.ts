import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateFirewallDomainsRequestSchema,
  UpdateFirewallDomainsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverUpdateFirewallDomainsRouter = t.router({
  postXAmzTargetRoute53ResolverUpdateFirewallDomains: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateFirewallDomainsRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateFirewallDomainsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
