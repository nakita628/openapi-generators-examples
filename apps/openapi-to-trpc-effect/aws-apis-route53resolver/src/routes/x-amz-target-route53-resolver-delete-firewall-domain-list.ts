import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteFirewallDomainListRequestSchema,
  DeleteFirewallDomainListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverDeleteFirewallDomainListRouter = t.router({
  postXAmzTargetRoute53ResolverDeleteFirewallDomainList: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteFirewallDomainListRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteFirewallDomainListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
