import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DoubleOptionalSchema, StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionRestoreDBClusterFromS3Router = t.router({
  getActionRestoreDBClusterFromS3: t.procedure
    .input(
      v.object({
        AvailabilityZones: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        BackupRetentionPeriod: v.optional(v.pipe(v.number(), v.integer())),
        CharacterSetName: v.optional(v.string()),
        DatabaseName: v.optional(v.string()),
        DBClusterIdentifier: v.string(),
        DBClusterParameterGroupName: v.optional(v.string()),
        VpcSecurityGroupIds: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        DBSubnetGroupName: v.optional(v.string()),
        Engine: v.string(),
        EngineVersion: v.optional(v.string()),
        Port: v.optional(v.pipe(v.number(), v.integer())),
        MasterUsername: v.string(),
        MasterUserPassword: v.optional(v.string()),
        OptionGroupName: v.optional(v.string()),
        PreferredBackupWindow: v.optional(v.string()),
        PreferredMaintenanceWindow: v.optional(v.string()),
        Tags: v.optional(
          v.pipe(
            v.array(v.intersect([TagSchema, v.any()])),
            v.description(
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
            ),
          ),
        ),
        StorageEncrypted: v.optional(v.boolean()),
        KmsKeyId: v.optional(v.string()),
        EnableIAMDatabaseAuthentication: v.optional(v.boolean()),
        SourceEngine: v.string(),
        SourceEngineVersion: v.string(),
        S3BucketName: v.string(),
        S3Prefix: v.optional(v.string()),
        S3IngestionRoleArn: v.string(),
        BacktrackWindow: v.optional(v.pipe(v.number(), v.integer())),
        EnableCloudwatchLogsExports: v.optional(v.array(StringSchema)),
        DeletionProtection: v.optional(v.boolean()),
        CopyTagsToSnapshot: v.optional(v.boolean()),
        Domain: v.optional(v.string()),
        DomainIAMRoleName: v.optional(v.string()),
        ServerlessV2ScalingConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                MinCapacity: v.intersect([
                  DoubleOptionalSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The minimum number of Aurora capacity units (ACUs) for a DB instance in an Aurora Serverless v2 cluster. You can specify ACU values in half-step increments, such as 8, 8.5, 9, and so on. The smallest value that you can use is 0.5.',
                    ),
                  ),
                ]),
                MaxCapacity: v.intersect([
                  DoubleOptionalSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The maximum number of Aurora capacity units (ACUs) for a DB instance in an Aurora Serverless v2 cluster. You can specify ACU values in half-step increments, such as 40, 40.5, 41, and so on. The largest value that you can use is 128.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>Contains the scaling configuration of an Aurora Serverless v2 DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless-v2.html">Using Amazon Aurora Serverless v2</a> in the <i>Amazon Aurora User Guide</i>.</p>',
            ),
          ),
        ),
        NetworkType: v.optional(v.string()),
        ManageMasterUserPassword: v.optional(v.boolean()),
        MasterUserSecretKmsKeyId: v.optional(v.string()),
        StorageType: v.optional(v.string()),
        Action: v.literal('RestoreDBClusterFromS3'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRestoreDBClusterFromS3: t.procedure
    .input(
      v.object({ Action: v.literal('RestoreDBClusterFromS3'), Version: v.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
