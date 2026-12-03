import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionRestoreDBClusterToPointInTimeRouter = t.router({
  getActionRestoreDBClusterToPointInTime: t.procedure
    .input(
      z.object({
        DBClusterIdentifier: z.string(),
        RestoreType: z.string().exactOptional(),
        SourceDBClusterIdentifier: z.string(),
        RestoreToTime: z.iso.datetime({ offset: true }).exactOptional(),
        UseLatestRestorableTime: z.boolean().exactOptional(),
        Port: z.int().exactOptional(),
        DBSubnetGroupName: z.string().exactOptional(),
        VpcSecurityGroupIds: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        Tags: z.array(z.intersection(TagSchema, z.any())).exactOptional(),
        KmsKeyId: z.string().exactOptional(),
        EnableCloudwatchLogsExports: z.array(StringSchema).exactOptional(),
        DeletionProtection: z.boolean().exactOptional(),
        Action: z.literal('RestoreDBClusterToPointInTime'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRestoreDBClusterToPointInTime: t.procedure
    .input(
      z.object({
        Action: z.literal('RestoreDBClusterToPointInTime'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
