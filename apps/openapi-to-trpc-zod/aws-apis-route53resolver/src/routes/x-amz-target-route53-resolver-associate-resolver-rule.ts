import { initTRPC, TRPCError } from '@trpc/server'
import {
  AssociateResolverRuleRequestSchema,
  AssociateResolverRuleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverAssociateResolverRuleRouter = t.router({
  postXAmzTargetRoute53ResolverAssociateResolverRule: t.procedure
    .input(AssociateResolverRuleRequestSchema)
    .output(AssociateResolverRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
