import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DoubleOptionalSchema, StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionRestoreDBClusterFromS3Router = t.router({
  getActionRestoreDBClusterFromS3: t.procedure
    .input(
      z.object({
        AvailabilityZones: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        BackupRetentionPeriod: z.int().exactOptional(),
        CharacterSetName: z.string().exactOptional(),
        DatabaseName: z.string().exactOptional(),
        DBClusterIdentifier: z.string(),
        DBClusterParameterGroupName: z.string().exactOptional(),
        VpcSecurityGroupIds: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        DBSubnetGroupName: z.string().exactOptional(),
        Engine: z.string(),
        EngineVersion: z.string().exactOptional(),
        Port: z.int().exactOptional(),
        MasterUsername: z.string(),
        MasterUserPassword: z.string().exactOptional(),
        OptionGroupName: z.string().exactOptional(),
        PreferredBackupWindow: z.string().exactOptional(),
        PreferredMaintenanceWindow: z.string().exactOptional(),
        Tags: z
          .array(z.intersection(TagSchema, z.any()))
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        StorageEncrypted: z.boolean().exactOptional(),
        KmsKeyId: z.string().exactOptional(),
        EnableIAMDatabaseAuthentication: z.boolean().exactOptional(),
        SourceEngine: z.string(),
        SourceEngineVersion: z.string(),
        S3BucketName: z.string(),
        S3Prefix: z.string().exactOptional(),
        S3IngestionRoleArn: z.string(),
        BacktrackWindow: z.int().exactOptional(),
        EnableCloudwatchLogsExports: z.array(StringSchema).exactOptional(),
        DeletionProtection: z.boolean().exactOptional(),
        CopyTagsToSnapshot: z.boolean().exactOptional(),
        Domain: z.string().exactOptional(),
        DomainIAMRoleName: z.string().exactOptional(),
        ServerlessV2ScalingConfiguration: z
          .object({
            MinCapacity: z
              .intersection(
                DoubleOptionalSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The minimum number of Aurora capacity units (ACUs) for a DB instance in an Aurora Serverless v2 cluster. You can specify ACU values in half-step increments, such as 8, 8.5, 9, and so on. The smallest value that you can use is 0.5.',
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
                      'The maximum number of Aurora capacity units (ACUs) for a DB instance in an Aurora Serverless v2 cluster. You can specify ACU values in half-step increments, such as 40, 40.5, 41, and so on. The largest value that you can use is 128.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Contains the scaling configuration of an Aurora Serverless v2 DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2.html">Using Amazon Aurora Serverless v2</a> in the <i>Amazon Aurora User Guide</i>.</p>',
          })
          .exactOptional(),
        NetworkType: z.string().exactOptional(),
        ManageMasterUserPassword: z.boolean().exactOptional(),
        MasterUserSecretKmsKeyId: z.string().exactOptional(),
        StorageType: z.string().exactOptional(),
        Action: z.literal('RestoreDBClusterFromS3'),
        Version: z.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRestoreDBClusterFromS3: t.procedure
    .input(
      z.object({ Action: z.literal('RestoreDBClusterFromS3'), Version: z.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
