import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateEgressOnlyInternetGatewayRouter = t.router({
  getActionCreateEgressOnlyInternetGateway: t.procedure
    .input(
      v.object({
        ClientToken: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        VpcId: v.string(),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        Action: v.literal('CreateEgressOnlyInternetGateway'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateEgressOnlyInternetGateway: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateEgressOnlyInternetGateway'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
