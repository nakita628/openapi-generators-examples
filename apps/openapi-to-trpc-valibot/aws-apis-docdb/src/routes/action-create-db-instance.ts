import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateDBInstanceRouter = t.router({
  getActionCreateDBInstance: t.procedure
    .input(
      v.object({
        DBInstanceIdentifier: v.string(),
        DBInstanceClass: v.string(),
        Engine: v.string(),
        AvailabilityZone: v.optional(v.string()),
        PreferredMaintenanceWindow: v.optional(v.string()),
        AutoMinorVersionUpgrade: v.optional(v.boolean()),
        Tags: v.optional(v.array(v.intersect([TagSchema, v.any()]))),
        DBClusterIdentifier: v.string(),
        CopyTagsToSnapshot: v.optional(v.boolean()),
        PromotionTier: v.optional(v.pipe(v.number(), v.integer())),
        EnablePerformanceInsights: v.optional(v.boolean()),
        PerformanceInsightsKMSKeyId: v.optional(v.string()),
        Action: v.literal('CreateDBInstance'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDBInstance: t.procedure
    .input(v.object({ Action: v.literal('CreateDBInstance'), Version: v.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
