import { os } from '@orpc/server'
import * as z from 'zod'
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
      PreferredBackupWindow: z.string().exactOptional(),
      PreferredMaintenanceWindow: z.string().exactOptional(),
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
            '<p>The configuration setting for the log types to be enabled for export to Amazon CloudWatch Logs for a specific instance or cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs are exported (or not exported) to CloudWatch Logs. The values within these arrays depend on the engine that is being used.</p>',
        })
        .exactOptional(),
      EngineVersion: z.string().exactOptional(),
      DeletionProtection: z.stringbool().exactOptional(),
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
      'Modifies a setting for an Amazon DocumentDB cluster. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. ',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('ModifyDBCluster'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
