import { os } from '@orpc/server'
import * as v from 'valibot'
import { DoubleOptionalSchema, LogTypeListSchema, StringSchema } from '../components'

export const getActionModifyDBCluster = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyDBCluster',
    description:
      'Modify a setting for a DB cluster. You can change one or more database configuration parameters by specifying these parameters and the new values in the request.',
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
      OptionGroupName: v.optional(v.string()),
      PreferredBackupWindow: v.optional(v.string()),
      PreferredMaintenanceWindow: v.optional(v.string()),
      EnableIAMDatabaseAuthentication: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
            '<p>The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs will be exported (or not exported) to CloudWatch Logs.</p>',
          ),
        ),
      ),
      EngineVersion: v.optional(v.string()),
      AllowMajorVersionUpgrade: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      DBInstanceParameterGroupName: v.optional(v.string()),
      DeletionProtection: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      CopyTagsToSnapshot: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ServerlessV2ScalingConfiguration: v.optional(
        v.pipe(
          v.partial(
            v.object({
              MinCapacity: v.intersect([
                DoubleOptionalSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The minimum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 8, 8.5, 9, and so on.',
                  ),
                ),
              ]),
              MaxCapacity: v.intersect([
                DoubleOptionalSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The maximum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 40, 40.5, 41, and so on.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            '<p>Contains the scaling configuration of a Neptune Serverless DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-using.html">Using Amazon Neptune Serverless</a> in the <i>Amazon Neptune User Guide</i>.</p>',
          ),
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
      'Modify a setting for a DB cluster. You can change one or more database configuration parameters by specifying these parameters and the new values in the request.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('ModifyDBCluster'), Version: v.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
