import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateFirewallConfigRequestSchema,
  UpdateFirewallConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverUpdateFirewallConfigRouter = t.router({
  postXAmzTargetRoute53ResolverUpdateFirewallConfig: t.procedure
    .input(UpdateFirewallConfigRequestSchema)
    .output(UpdateFirewallConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
