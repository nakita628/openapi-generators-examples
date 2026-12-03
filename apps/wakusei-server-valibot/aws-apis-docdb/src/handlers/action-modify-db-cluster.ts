import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      DBClusterIdentifier: v.string(),
      NewDBClusterIdentifier: v.optional(v.string()),
      ApplyImmediately: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      BackupRetentionPeriod: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      DBClusterParameterGroupName: v.optional(v.string()),
      VpcSecurityGroupIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
      ),
      Port: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      MasterUserPassword: v.optional(v.string()),
      PreferredBackupWindow: v.optional(v.string()),
      PreferredMaintenanceWindow: v.optional(v.string()),
      CloudwatchLogsExportConfiguration: v.optional(
        v.pipe(
          v.partial(
            v.object({
              EnableLogTypes: v.intersect([
                LogTypeListSchema,
                v.pipe(v.any(), v.description('The list of log types to enable.')),
              ]),
              DisableLogTypes: v.intersect([
                LogTypeListSchema,
                v.pipe(v.any(), v.description('The list of log types to disable.')),
              ]),
            }),
          ),
          v.description(
            '<p>The configuration setting for the log types to be enabled for export to Amazon CloudWatch Logs for a specific instance or cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs are exported (or not exported) to CloudWatch Logs. The values within these arrays depend on the engine that is being used.</p>',
          ),
        ),
      ),
      EngineVersion: v.optional(v.string()),
      DeletionProtection: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('ModifyDBCluster'),
      Version: v.literal('2014-10-31'),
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
  .input(v.object({ Action: v.literal('ModifyDBCluster'), Version: v.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
