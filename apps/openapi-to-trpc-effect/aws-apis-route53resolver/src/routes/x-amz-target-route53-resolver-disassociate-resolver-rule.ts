import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociateResolverRuleRequestSchema,
  DisassociateResolverRuleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverDisassociateResolverRuleRouter = t.router({
  postXAmzTargetRoute53ResolverDisassociateResolverRule: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateResolverRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(DisassociateResolverRuleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
