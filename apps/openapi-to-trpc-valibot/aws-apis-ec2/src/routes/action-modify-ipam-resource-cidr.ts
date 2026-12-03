import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionModifyIpamResourceCidrRouter = t.router({
  getActionModifyIpamResourceCidr: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        ResourceId: v.string(),
        ResourceCidr: v.string(),
        ResourceRegion: v.string(),
        CurrentIpamScopeId: v.string(),
        DestinationIpamScopeId: v.optional(v.string()),
        Monitored: v.boolean(),
        Action: v.literal('ModifyIpamResourceCidr'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyIpamResourceCidr: t.procedure
    .input(
      v.object({ Action: v.literal('ModifyIpamResourceCidr'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
