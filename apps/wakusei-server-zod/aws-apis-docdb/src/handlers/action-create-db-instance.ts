import { os } from '@orpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

export const getActionCreateDBInstance = os
  .route({
    method: 'GET',
    path: '/#Action=CreateDBInstance',
    description: 'Creates a new instance.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBInstanceIdentifier: z.string(),
      DBInstanceClass: z.string(),
      Engine: z.string(),
      AvailabilityZone: z.string().exactOptional(),
      PreferredMaintenanceWindow: z.string().exactOptional(),
      AutoMinorVersionUpgrade: z.stringbool().exactOptional(),
      Tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSchema, z.any())),
        )
        .exactOptional(),
      DBClusterIdentifier: z.string(),
      CopyTagsToSnapshot: z.stringbool().exactOptional(),
      PromotionTier: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      EnablePerformanceInsights: z.stringbool().exactOptional(),
      PerformanceInsightsKMSKeyId: z.string().exactOptional(),
      Action: z.literal('CreateDBInstance'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateDBInstance = os
  .route({
    method: 'POST',
    path: '/#Action=CreateDBInstance',
    description: 'Creates a new instance.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CreateDBInstance'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
