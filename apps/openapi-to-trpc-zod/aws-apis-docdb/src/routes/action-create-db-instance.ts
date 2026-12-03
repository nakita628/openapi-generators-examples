import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateDBInstanceRouter = t.router({
  getActionCreateDBInstance: t.procedure
    .input(
      z.object({
        DBInstanceIdentifier: z.string(),
        DBInstanceClass: z.string(),
        Engine: z.string(),
        AvailabilityZone: z.string().exactOptional(),
        PreferredMaintenanceWindow: z.string().exactOptional(),
        AutoMinorVersionUpgrade: z.boolean().exactOptional(),
        Tags: z.array(z.intersection(TagSchema, z.any())).exactOptional(),
        DBClusterIdentifier: z.string(),
        CopyTagsToSnapshot: z.boolean().exactOptional(),
        PromotionTier: z.int().exactOptional(),
        EnablePerformanceInsights: z.boolean().exactOptional(),
        PerformanceInsightsKMSKeyId: z.string().exactOptional(),
        Action: z.literal('CreateDBInstance'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDBInstance: t.procedure
    .input(z.object({ Action: z.literal('CreateDBInstance'), Version: z.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
