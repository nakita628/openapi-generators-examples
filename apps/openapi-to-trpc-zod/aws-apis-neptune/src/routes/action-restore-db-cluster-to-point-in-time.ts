import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DoubleOptionalSchema, StringSchema, TagSchema } from '../components'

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
        OptionGroupName: z.string().exactOptional(),
        VpcSecurityGroupIds: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        Tags: z.array(z.intersection(TagSchema, z.any())).exactOptional(),
        KmsKeyId: z.string().exactOptional(),
        EnableIAMDatabaseAuthentication: z.boolean().exactOptional(),
        EnableCloudwatchLogsExports: z.array(StringSchema).exactOptional(),
        DBClusterParameterGroupName: z.string().exactOptional(),
        DeletionProtection: z.boolean().exactOptional(),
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
