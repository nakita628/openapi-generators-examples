import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionModifyInstanceMaintenanceOptionsRouter = t.router({
  getActionModifyInstanceMaintenanceOptions: t.procedure
    .input(
      v.object({
        InstanceId: v.string(),
        AutoRecovery: v.optional(v.picklist(['disabled', 'default'])),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('ModifyInstanceMaintenanceOptions'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyInstanceMaintenanceOptions: t.procedure
    .input(
      v.object({
        Action: v.literal('ModifyInstanceMaintenanceOptions'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
