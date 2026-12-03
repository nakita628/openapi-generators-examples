import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AccessScopePathRequestSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateNetworkInsightsAccessScopeRouter = t.router({
  getActionCreateNetworkInsightsAccessScope: t.procedure
    .input(
      v.object({
        MatchPath: v.optional(v.array(v.intersect([AccessScopePathRequestSchema, v.any()]))),
        ExcludePath: v.optional(v.array(v.intersect([AccessScopePathRequestSchema, v.any()]))),
        ClientToken: v.string(),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('CreateNetworkInsightsAccessScope'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateNetworkInsightsAccessScope: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateNetworkInsightsAccessScope'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
