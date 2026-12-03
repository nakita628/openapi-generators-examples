import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LogTypeListSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyDBClusterRouter = t.router({
  getActionModifyDBCluster: t.procedure
    .input(
      v.object({
        DBClusterIdentifier: v.string(),
        NewDBClusterIdentifier: v.optional(v.string()),
        ApplyImmediately: v.optional(v.boolean()),
        BackupRetentionPeriod: v.optional(v.pipe(v.number(), v.integer())),
        DBClusterParameterGroupName: v.optional(v.string()),
        VpcSecurityGroupIds: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        Port: v.optional(v.pipe(v.number(), v.integer())),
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
        DeletionProtection: v.optional(v.boolean()),
        Action: v.literal('ModifyDBCluster'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDBCluster: t.procedure
    .input(v.object({ Action: v.literal('ModifyDBCluster'), Version: v.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
