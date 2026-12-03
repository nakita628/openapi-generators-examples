import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      DBClusterIdentifier: z.string(),
      NewDBClusterIdentifier: z.string().exactOptional(),
      ApplyImmediately: z.stringbool().exactOptional(),
      BackupRetentionPeriod: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      DBClusterParameterGroupName: z.string().exactOptional(),
      VpcSecurityGroupIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      Port: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      MasterUserPassword: z.string().exactOptional(),
      OptionGroupName: z.string().exactOptional(),
      PreferredBackupWindow: z.string().exactOptional(),
      PreferredMaintenanceWindow: z.string().exactOptional(),
      EnableIAMDatabaseAuthentication: z.stringbool().exactOptional(),
      CloudwatchLogsExportConfiguration: z
        .object({
          EnableLogTypes: z
            .intersection(
              LogTypeListSchema,
              z.any().meta({ description: 'The list of log types to enable.' }),
            )
            .exactOptional(),
          DisableLogTypes: z
            .intersection(
              LogTypeListSchema,
              z.any().meta({ description: 'The list of log types to disable.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            '<p>The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs will be exported (or not exported) to CloudWatch Logs.</p>',
        })
        .exactOptional(),
      EngineVersion: z.string().exactOptional(),
      AllowMajorVersionUpgrade: z.stringbool().exactOptional(),
      DBInstanceParameterGroupName: z.string().exactOptional(),
      DeletionProtection: z.stringbool().exactOptional(),
      CopyTagsToSnapshot: z.stringbool().exactOptional(),
      ServerlessV2ScalingConfiguration: z
        .object({
          MinCapacity: z
            .intersection(
              DoubleOptionalSchema,
              z
                .any()
                .meta({
                  description:
                    'The minimum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 8, 8.5, 9, and so on.',
                }),
            )
            .exactOptional(),
          MaxCapacity: z
            .intersection(
              DoubleOptionalSchema,
              z
                .any()
                .meta({
                  description:
                    'The maximum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 40, 40.5, 41, and so on.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            '<p>Contains the scaling configuration of a Neptune Serverless DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-using.html">Using Amazon Neptune Serverless</a> in the <i>Amazon Neptune User Guide</i>.</p>',
        })
        .exactOptional(),
      Action: z.literal('ModifyDBCluster'),
      Version: z.literal('2014-10-31'),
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
  .input(z.object({ Action: z.literal('ModifyDBCluster'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
