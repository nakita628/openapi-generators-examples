import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyDBInstanceRouter = t.router({
  getActionModifyDBInstance: t.procedure
    .input(
      z.object({
        DBInstanceIdentifier: z.string(),
        DBInstanceClass: z.string().exactOptional(),
        ApplyImmediately: z.boolean().exactOptional(),
        PreferredMaintenanceWindow: z.string().exactOptional(),
        AutoMinorVersionUpgrade: z.boolean().exactOptional(),
        NewDBInstanceIdentifier: z.string().exactOptional(),
        CACertificateIdentifier: z.string().exactOptional(),
        CopyTagsToSnapshot: z.boolean().exactOptional(),
        PromotionTier: z.int().exactOptional(),
        EnablePerformanceInsights: z.boolean().exactOptional(),
        PerformanceInsightsKMSKeyId: z.string().exactOptional(),
        Action: z.literal('ModifyDBInstance'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDBInstance: t.procedure
    .input(z.object({ Action: z.literal('ModifyDBInstance'), Version: z.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
