import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionRestoreDBClusterFromSnapshotRouter = t.router({
  getActionRestoreDBClusterFromSnapshot: t.procedure
    .input(
      z.object({
        AvailabilityZones: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        DBClusterIdentifier: z.string(),
        SnapshotIdentifier: z.string(),
        Engine: z.string(),
        EngineVersion: z.string().exactOptional(),
        Port: z.int().exactOptional(),
        DBSubnetGroupName: z.string().exactOptional(),
        VpcSecurityGroupIds: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        Tags: z.array(z.intersection(TagSchema, z.any())).exactOptional(),
        KmsKeyId: z.string().exactOptional(),
        EnableCloudwatchLogsExports: z.array(StringSchema).exactOptional(),
        DeletionProtection: z.boolean().exactOptional(),
        DBClusterParameterGroupName: z.string().exactOptional(),
        Action: z.literal('RestoreDBClusterFromSnapshot'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRestoreDBClusterFromSnapshot: t.procedure
    .input(
      z.object({
        Action: z.literal('RestoreDBClusterFromSnapshot'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
