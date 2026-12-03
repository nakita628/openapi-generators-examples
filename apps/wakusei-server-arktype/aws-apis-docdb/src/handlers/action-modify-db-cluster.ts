import { os } from '@orpc/server'
import { type } from 'arktype'
import { LogTypeListSchema, StringSchema } from '../components'

export const getActionModifyDBCluster = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyDBCluster',
    description:
      'Modifies a setting for an Amazon DocumentDB cluster. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. ',
    successDescription: 'Success',
  })
  .input(
    type({
      DBClusterIdentifier: type('string'),
      'NewDBClusterIdentifier?': type('string'),
      'ApplyImmediately?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'BackupRetentionPeriod?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'DBClusterParameterGroupName?': type('string'),
      'VpcSecurityGroupIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'Port?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'MasterUserPassword?': type('string'),
      'PreferredBackupWindow?': type('string'),
      'PreferredMaintenanceWindow?': type('string'),
      'CloudwatchLogsExportConfiguration?': type({
        'EnableLogTypes?': type(LogTypeListSchema).and(
          type('unknown').describe('The list of log types to enable.'),
        ),
        'DisableLogTypes?': type(LogTypeListSchema).and(
          type('unknown').describe('The list of log types to disable.'),
        ),
      }).describe(
        '<p>The configuration setting for the log types to be enabled for export to Amazon CloudWatch Logs for a specific instance or cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs are exported (or not exported) to CloudWatch Logs. The values within these arrays depend on the engine that is being used.</p>',
      ),
      'EngineVersion?': type('string'),
      'DeletionProtection?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'ModifyDBCluster'"),
      Version: type("'2014-10-31'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyDBCluster = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyDBCluster',
    description:
      'Modifies a setting for an Amazon DocumentDB cluster. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. ',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ModifyDBCluster'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
