import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LogTypeListSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyDBClusterRouter = t.router({
  getActionModifyDBCluster: t.procedure
    .input(
      z.object({
        DBClusterIdentifier: z.string(),
        NewDBClusterIdentifier: z.string().exactOptional(),
        ApplyImmediately: z.boolean().exactOptional(),
        BackupRetentionPeriod: z.int().exactOptional(),
        DBClusterParameterGroupName: z.string().exactOptional(),
        VpcSecurityGroupIds: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        Port: z.int().exactOptional(),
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
        DeletionProtection: z.boolean().exactOptional(),
        Action: z.literal('ModifyDBCluster'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDBCluster: t.procedure
    .input(z.object({ Action: z.literal('ModifyDBCluster'), Version: z.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
