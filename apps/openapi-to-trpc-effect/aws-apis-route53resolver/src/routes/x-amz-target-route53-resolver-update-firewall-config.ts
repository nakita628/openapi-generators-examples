import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateFirewallConfigRequestSchema,
  UpdateFirewallConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverUpdateFirewallConfigRouter = t.router({
  postXAmzTargetRoute53ResolverUpdateFirewallConfig: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateFirewallConfigRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateFirewallConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
