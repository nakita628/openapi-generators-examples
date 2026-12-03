import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionRestoreDBClusterFromSnapshotRouter = t.router({
  getActionRestoreDBClusterFromSnapshot: t.procedure
    .input(
      v.object({
        AvailabilityZones: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        DBClusterIdentifier: v.string(),
        SnapshotIdentifier: v.string(),
        Engine: v.string(),
        EngineVersion: v.optional(v.string()),
        Port: v.optional(v.pipe(v.number(), v.integer())),
        DBSubnetGroupName: v.optional(v.string()),
        VpcSecurityGroupIds: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        Tags: v.optional(v.array(v.intersect([TagSchema, v.any()]))),
        KmsKeyId: v.optional(v.string()),
        EnableCloudwatchLogsExports: v.optional(v.array(StringSchema)),
        DeletionProtection: v.optional(v.boolean()),
        DBClusterParameterGroupName: v.optional(v.string()),
        Action: v.literal('RestoreDBClusterFromSnapshot'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRestoreDBClusterFromSnapshot: t.procedure
    .input(
      v.object({
        Action: v.literal('RestoreDBClusterFromSnapshot'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
