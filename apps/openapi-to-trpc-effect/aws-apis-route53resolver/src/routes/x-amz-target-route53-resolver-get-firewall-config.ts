import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetFirewallConfigRequestSchema, GetFirewallConfigResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverGetFirewallConfigRouter = t.router({
  postXAmzTargetRoute53ResolverGetFirewallConfig: t.procedure
    .input(Schema.toStandardSchemaV1(GetFirewallConfigRequestSchema))
    .output(Schema.toStandardSchemaV1(GetFirewallConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
