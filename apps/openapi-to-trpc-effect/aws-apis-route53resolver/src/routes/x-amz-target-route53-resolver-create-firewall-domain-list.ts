import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateFirewallDomainListRequestSchema,
  CreateFirewallDomainListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverCreateFirewallDomainListRouter = t.router({
  postXAmzTargetRoute53ResolverCreateFirewallDomainList: t.procedure
    .input(Schema.toStandardSchemaV1(CreateFirewallDomainListRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateFirewallDomainListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
