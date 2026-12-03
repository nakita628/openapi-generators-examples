import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionModifyDBInstance = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyDBInstance',
    description:
      'Modifies settings for an instance. You can change one or more database configuration parameters by specifying these parameters and the new values in the request.',
    successDescription: 'Success',
  })
  .input(
    type({
      DBInstanceIdentifier: type('string'),
      'DBInstanceClass?': type('string'),
      'ApplyImmediately?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'PreferredMaintenanceWindow?': type('string'),
      'AutoMinorVersionUpgrade?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'NewDBInstanceIdentifier?': type('string'),
      'CACertificateIdentifier?': type('string'),
      'CopyTagsToSnapshot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'PromotionTier?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'EnablePerformanceInsights?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'PerformanceInsightsKMSKeyId?': type('string'),
      Action: type("'ModifyDBInstance'"),
      Version: type("'2014-10-31'"),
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
  .input(type({ Action: type("'ModifyDBInstance'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
