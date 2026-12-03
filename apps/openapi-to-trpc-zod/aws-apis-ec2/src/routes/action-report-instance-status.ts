import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InstanceIdSchema, ReportInstanceReasonCodesSchema } from '../components'

const t = initTRPC.create()

export const ActionReportInstanceStatusRouter = t.router({
  getActionReportInstanceStatus: t.procedure
    .input(
      z.object({
        Description: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        EndTime: z.iso.datetime({ offset: true }).exactOptional(),
        InstanceId: z.array(z.intersection(InstanceIdSchema, z.any())),
        ReasonCode: z.array(z.intersection(ReportInstanceReasonCodesSchema, z.any())),
        StartTime: z.iso.datetime({ offset: true }).exactOptional(),
        Status: z.enum(['ok', 'impaired']),
        Action: z.literal('ReportInstanceStatus'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionReportInstanceStatus: t.procedure
    .input(
      z.object({ Action: z.literal('ReportInstanceStatus'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
