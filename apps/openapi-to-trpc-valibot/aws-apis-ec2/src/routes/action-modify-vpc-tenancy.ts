import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionModifyVpcTenancyRouter = t.router({
  getActionModifyVpcTenancy: t.procedure
    .input(
      v.object({
        VpcId: v.string(),
        InstanceTenancy: v.literal('default'),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('ModifyVpcTenancy'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVpcTenancy: t.procedure
    .input(v.object({ Action: v.literal('ModifyVpcTenancy'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
