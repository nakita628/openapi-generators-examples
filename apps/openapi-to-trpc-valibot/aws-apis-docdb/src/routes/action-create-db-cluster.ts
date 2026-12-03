import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateDBClusterRouter = t.router({
  getActionCreateDBCluster: t.procedure
    .input(
      v.object({
        AvailabilityZones: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        BackupRetentionPeriod: v.optional(v.pipe(v.number(), v.integer())),
        DBClusterIdentifier: v.string(),
        DBClusterParameterGroupName: v.optional(v.string()),
        VpcSecurityGroupIds: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        DBSubnetGroupName: v.optional(v.string()),
        Engine: v.string(),
        EngineVersion: v.optional(v.string()),
        Port: v.optional(v.pipe(v.number(), v.integer())),
        MasterUsername: v.optional(v.string()),
        MasterUserPassword: v.optional(v.string()),
        PreferredBackupWindow: v.optional(v.string()),
        PreferredMaintenanceWindow: v.optional(v.string()),
        Tags: v.optional(v.array(v.intersect([TagSchema, v.any()]))),
        StorageEncrypted: v.optional(v.boolean()),
        KmsKeyId: v.optional(v.string()),
        PreSignedUrl: v.optional(v.string()),
        EnableCloudwatchLogsExports: v.optional(v.array(StringSchema)),
        DeletionProtection: v.optional(v.boolean()),
        GlobalClusterIdentifier: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z][0-9A-Za-z-:._]*/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
        ),
        Action: v.literal('CreateDBCluster'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDBCluster: t.procedure
    .input(v.object({ Action: v.literal('CreateDBCluster'), Version: v.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
