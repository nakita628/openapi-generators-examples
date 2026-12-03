import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DoubleOptionalSchema, StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateDBClusterRouter = t.router({
  getActionCreateDBCluster: t.procedure
    .input(
      z.object({
        AvailabilityZones: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        BackupRetentionPeriod: z.int().exactOptional(),
        CharacterSetName: z.string().exactOptional(),
        CopyTagsToSnapshot: z.boolean().exactOptional(),
        DatabaseName: z.string().exactOptional(),
        DBClusterIdentifier: z.string(),
        DBClusterParameterGroupName: z.string().exactOptional(),
        VpcSecurityGroupIds: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        DBSubnetGroupName: z.string().exactOptional(),
        Engine: z.string(),
        EngineVersion: z.string().exactOptional(),
        Port: z.int().exactOptional(),
        MasterUsername: z.string().exactOptional(),
        MasterUserPassword: z.string().exactOptional(),
        OptionGroupName: z.string().exactOptional(),
        PreferredBackupWindow: z.string().exactOptional(),
        PreferredMaintenanceWindow: z.string().exactOptional(),
        ReplicationSourceIdentifier: z.string().exactOptional(),
        Tags: z.array(z.intersection(TagSchema, z.any())).exactOptional(),
        StorageEncrypted: z.boolean().exactOptional(),
        KmsKeyId: z.string().exactOptional(),
        PreSignedUrl: z.string().exactOptional(),
        EnableIAMDatabaseAuthentication: z.boolean().exactOptional(),
        EnableCloudwatchLogsExports: z.array(StringSchema).exactOptional(),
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
        GlobalClusterIdentifier: z
          .string()
          .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
          .min(1)
          .max(255)
          .exactOptional(),
        Action: z.literal('CreateDBCluster'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDBCluster: t.procedure
    .input(z.object({ Action: z.literal('CreateDBCluster'), Version: z.literal('2014-10-31') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
