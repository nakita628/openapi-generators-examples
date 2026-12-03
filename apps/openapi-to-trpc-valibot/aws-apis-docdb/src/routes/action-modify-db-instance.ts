import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionModifyDBInstanceRouter = t.router({
  getActionModifyDBInstance: t.procedure
    .input(
      v.object({
        DBInstanceIdentifier: v.string(),
        DBInstanceClass: v.optional(v.string()),
        ApplyImmediately: v.optional(v.boolean()),
        PreferredMaintenanceWindow: v.optional(v.string()),
        AutoMinorVersionUpgrade: v.optional(v.boolean()),
        NewDBInstanceIdentifier: v.optional(v.string()),
        CACertificateIdentifier: v.optional(v.string()),
        CopyTagsToSnapshot: v.optional(v.boolean()),
        PromotionTier: v.optional(v.pipe(v.number(), v.integer())),
        EnablePerformanceInsights: v.optional(v.boolean()),
        PerformanceInsightsKMSKeyId: v.optional(v.string()),
        Action: v.literal('ModifyDBInstance'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDBInstance: t.procedure
    .input(v.object({ Action: v.literal('ModifyDBInstance'), Version: v.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
