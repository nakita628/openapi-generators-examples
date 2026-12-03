import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyInstanceMaintenanceOptionsRouter = t.router({
  getActionModifyInstanceMaintenanceOptions: t.procedure
    .input(
      z.object({
        InstanceId: z.string(),
        AutoRecovery: z.enum(['disabled', 'default']).exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('ModifyInstanceMaintenanceOptions'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyInstanceMaintenanceOptions: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyInstanceMaintenanceOptions'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
