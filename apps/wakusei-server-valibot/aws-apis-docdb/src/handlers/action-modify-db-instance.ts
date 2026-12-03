import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionModifyDBInstance = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyDBInstance',
    description:
      'Modifies settings for an instance. You can change one or more database configuration parameters by specifying these parameters and the new values in the request.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DBInstanceIdentifier: v.string(),
      DBInstanceClass: v.optional(v.string()),
      ApplyImmediately: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      PreferredMaintenanceWindow: v.optional(v.string()),
      AutoMinorVersionUpgrade: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      NewDBInstanceIdentifier: v.optional(v.string()),
      CACertificateIdentifier: v.optional(v.string()),
      CopyTagsToSnapshot: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      PromotionTier: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      EnablePerformanceInsights: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      PerformanceInsightsKMSKeyId: v.optional(v.string()),
      Action: v.literal('ModifyDBInstance'),
      Version: v.literal('2014-10-31'),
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
  .input(v.object({ Action: v.literal('ModifyDBInstance'), Version: v.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
