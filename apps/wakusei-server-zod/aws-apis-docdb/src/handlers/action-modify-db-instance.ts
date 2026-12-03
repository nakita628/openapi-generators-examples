import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionModifyDBInstance = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyDBInstance',
    description:
      'Modifies settings for an instance. You can change one or more database configuration parameters by specifying these parameters and the new values in the request.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBInstanceIdentifier: z.string(),
      DBInstanceClass: z.string().exactOptional(),
      ApplyImmediately: z.stringbool().exactOptional(),
      PreferredMaintenanceWindow: z.string().exactOptional(),
      AutoMinorVersionUpgrade: z.stringbool().exactOptional(),
      NewDBInstanceIdentifier: z.string().exactOptional(),
      CACertificateIdentifier: z.string().exactOptional(),
      CopyTagsToSnapshot: z.stringbool().exactOptional(),
      PromotionTier: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      EnablePerformanceInsights: z.stringbool().exactOptional(),
      PerformanceInsightsKMSKeyId: z.string().exactOptional(),
      Action: z.literal('ModifyDBInstance'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyDBInstance = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyDBInstance',
    description:
      'Modifies settings for an instance. You can change one or more database configuration parameters by specifying these parameters and the new values in the request.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('ModifyDBInstance'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
