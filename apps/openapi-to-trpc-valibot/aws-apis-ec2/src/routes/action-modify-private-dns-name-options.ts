import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionModifyPrivateDnsNameOptionsRouter = t.router({
  getActionModifyPrivateDnsNameOptions: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        InstanceId: v.string(),
        PrivateDnsHostnameType: v.optional(v.picklist(['ip-name', 'resource-name'])),
        EnableResourceNameDnsARecord: v.optional(v.boolean()),
        EnableResourceNameDnsAAAARecord: v.optional(v.boolean()),
        Action: v.literal('ModifyPrivateDnsNameOptions'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyPrivateDnsNameOptions: t.procedure
    .input(
      v.object({
        Action: v.literal('ModifyPrivateDnsNameOptions'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
