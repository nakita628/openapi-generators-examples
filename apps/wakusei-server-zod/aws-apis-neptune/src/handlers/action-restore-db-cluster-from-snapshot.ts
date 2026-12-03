import { os } from '@orpc/server'
import * as z from 'zod'
import { DoubleOptionalSchema, StringSchema, TagSchema } from '../components'

export const getActionRestoreDBClusterFromSnapshot = os
  .route({
    method: 'GET',
    path: '/#Action=RestoreDBClusterFromSnapshot',
    description:
      '<p>Creates a new DB cluster from a DB snapshot or DB cluster snapshot.</p> <p>If a DB snapshot is specified, the target DB cluster is created from the source DB snapshot with a default configuration and default security group.</p> <p>If a DB cluster snapshot is specified, the target DB cluster is created from the source DB cluster restore point with the same configuration as the original source DB cluster, except that the new DB cluster is created with the default security group.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AvailabilityZones: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      DBClusterIdentifier: z.string(),
      SnapshotIdentifier: z.string(),
      Engine: z.string(),
      EngineVersion: z.string().exactOptional(),
      Port: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      DBSubnetGroupName: z.string().exactOptional(),
      DatabaseName: z.string().exactOptional(),
      OptionGroupName: z.string().exactOptional(),
      VpcSecurityGroupIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      Tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSchema, z.any())),
        )
        .exactOptional(),
      KmsKeyId: z.string().exactOptional(),
      EnableIAMDatabaseAuthentication: z.stringbool().exactOptional(),
      EnableCloudwatchLogsExports: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        )
        .exactOptional(),
      DBClusterParameterGroupName: z.string().exactOptional(),
      DeletionProtection: z.stringbool().exactOptional(),
      CopyTagsToSnapshot: z.stringbool().exactOptional(),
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
      Action: z.literal('RestoreDBClusterFromSnapshot'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRestoreDBClusterFromSnapshot = os
  .route({
    method: 'POST',
    path: '/#Action=RestoreDBClusterFromSnapshot',
    description:
      '<p>Creates a new DB cluster from a DB snapshot or DB cluster snapshot.</p> <p>If a DB snapshot is specified, the target DB cluster is created from the source DB snapshot with a default configuration and default security group.</p> <p>If a DB cluster snapshot is specified, the target DB cluster is created from the source DB cluster restore point with the same configuration as the original source DB cluster, except that the new DB cluster is created with the default security group.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('RestoreDBClusterFromSnapshot'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
