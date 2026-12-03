import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccessScopePathRequestSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateNetworkInsightsAccessScopeRouter = t.router({
  getActionCreateNetworkInsightsAccessScope: t.procedure
    .input(
      z.object({
        MatchPath: z.array(z.intersection(AccessScopePathRequestSchema, z.any())).exactOptional(),
        ExcludePath: z.array(z.intersection(AccessScopePathRequestSchema, z.any())).exactOptional(),
        ClientToken: z.string(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('CreateNetworkInsightsAccessScope'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateNetworkInsightsAccessScope: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateNetworkInsightsAccessScope'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
