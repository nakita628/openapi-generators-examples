import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionGetTransitGatewayPolicyTableEntriesRouter = t.router({
  getActionGetTransitGatewayPolicyTableEntries: t.procedure
    .input(
      v.object({
        TransitGatewayPolicyTableId: v.string(),
        Filter: v.optional(v.array(v.intersect([FilterSchema, v.any()]))),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(1000))),
        NextToken: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('GetTransitGatewayPolicyTableEntries'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetTransitGatewayPolicyTableEntries: t.procedure
    .input(
      v.object({
        Action: v.literal('GetTransitGatewayPolicyTableEntries'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
