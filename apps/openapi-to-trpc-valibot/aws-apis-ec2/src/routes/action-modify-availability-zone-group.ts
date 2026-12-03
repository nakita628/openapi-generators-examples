import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionModifyAvailabilityZoneGroupRouter = t.router({
  getActionModifyAvailabilityZoneGroup: t.procedure
    .input(
      v.object({
        GroupName: v.string(),
        OptInStatus: v.picklist(['opted-in', 'not-opted-in']),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('ModifyAvailabilityZoneGroup'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyAvailabilityZoneGroup: t.procedure
    .input(
      v.object({
        Action: v.literal('ModifyAvailabilityZoneGroup'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
