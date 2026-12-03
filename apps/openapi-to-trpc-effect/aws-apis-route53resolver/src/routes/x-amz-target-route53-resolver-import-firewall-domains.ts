import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ImportFirewallDomainsRequestSchema,
  ImportFirewallDomainsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverImportFirewallDomainsRouter = t.router({
  postXAmzTargetRoute53ResolverImportFirewallDomains: t.procedure
    .input(Schema.toStandardSchemaV1(ImportFirewallDomainsRequestSchema))
    .output(Schema.toStandardSchemaV1(ImportFirewallDomainsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
