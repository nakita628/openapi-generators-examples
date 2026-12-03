import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  DoubleOptionalSchema,
  FilterSchema,
  LogTypeListSchema,
  ParameterSchema,
  StringSchema,
  TagSchema,
} from './components'

export const contract = {
  getActionAddRoleToDBCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=AddRoleToDBCluster',
      description:
        'Associates an Identity and Access Management (IAM) role with an Neptune DB cluster.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBClusterIdentifier: v.string(),
        RoleArn: v.string(),
        FeatureName: v.optional(v.string()),
        Action: v.literal('AddRoleToDBCluster'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionAddRoleToDBCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=AddRoleToDBCluster',
      description:
        'Associates an Identity and Access Management (IAM) role with an Neptune DB cluster.',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('AddRoleToDBCluster'), Version: v.literal('2014-10-31') })),
  getActionAddSourceIdentifierToSubscription: oc
    .route({
      method: 'GET',
      path: '/#Action=AddSourceIdentifierToSubscription',
      description: 'Adds a source identifier to an existing event notification subscription.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        SubscriptionName: v.string(),
        SourceIdentifier: v.string(),
        Action: v.literal('AddSourceIdentifierToSubscription'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionAddSourceIdentifierToSubscription: oc
    .route({
      method: 'POST',
      path: '/#Action=AddSourceIdentifierToSubscription',
      description: 'Adds a source identifier to an existing event notification subscription.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('AddSourceIdentifierToSubscription'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  getActionAddTagsToResource: oc
    .route({
      method: 'GET',
      path: '/#Action=AddTagsToResource',
      description:
        'Adds metadata tags to an Amazon Neptune resource. These tags can also be used with cost allocation reporting to track cost associated with Amazon Neptune resources, or used in a Condition statement in an IAM policy for Amazon Neptune.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceName: v.string(),
        Tags: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSchema, v.any()])),
        ),
        Action: v.literal('AddTagsToResource'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionAddTagsToResource: oc
    .route({
      method: 'POST',
      path: '/#Action=AddTagsToResource',
      description:
        'Adds metadata tags to an Amazon Neptune resource. These tags can also be used with cost allocation reporting to track cost associated with Amazon Neptune resources, or used in a Condition statement in an IAM policy for Amazon Neptune.',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('AddTagsToResource'), Version: v.literal('2014-10-31') })),
  getActionApplyPendingMaintenanceAction: oc
    .route({
      method: 'GET',
      path: '/#Action=ApplyPendingMaintenanceAction',
      description:
        'Applies a pending maintenance action to a resource (for example, to a DB instance).',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceIdentifier: v.string(),
        ApplyAction: v.string(),
        OptInType: v.string(),
        Action: v.literal('ApplyPendingMaintenanceAction'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionApplyPendingMaintenanceAction: oc
    .route({
      method: 'POST',
      path: '/#Action=ApplyPendingMaintenanceAction',
      description:
        'Applies a pending maintenance action to a resource (for example, to a DB instance).',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('ApplyPendingMaintenanceAction'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  getActionCopyDBClusterParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CopyDBClusterParameterGroup',
      description: 'Copies the specified DB cluster parameter group.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        SourceDBClusterParameterGroupIdentifier: v.string(),
        TargetDBClusterParameterGroupIdentifier: v.string(),
        TargetDBClusterParameterGroupDescription: v.string(),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([TagSchema, v.any()])),
          ),
        ),
        Action: v.literal('CopyDBClusterParameterGroup'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionCopyDBClusterParameterGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=CopyDBClusterParameterGroup',
      description: 'Copies the specified DB cluster parameter group.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('CopyDBClusterParameterGroup'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  getActionCopyDBClusterSnapshot: oc
    .route({
      method: 'GET',
      path: '/#Action=CopyDBClusterSnapshot',
      description:
        '<p>Copies a snapshot of a DB cluster.</p> <p>To copy a DB cluster snapshot from a shared manual DB cluster snapshot, <code>SourceDBClusterSnapshotIdentifier</code> must be the Amazon Resource Name (ARN) of the shared DB cluster snapshot.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        SourceDBClusterSnapshotIdentifier: v.string(),
        TargetDBClusterSnapshotIdentifier: v.string(),
        KmsKeyId: v.optional(v.string()),
        PreSignedUrl: v.optional(v.string()),
        CopyTags: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([TagSchema, v.any()])),
          ),
        ),
        Action: v.literal('CopyDBClusterSnapshot'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionCopyDBClusterSnapshot: oc
    .route({
      method: 'POST',
      path: '/#Action=CopyDBClusterSnapshot',
      description:
        '<p>Copies a snapshot of a DB cluster.</p> <p>To copy a DB cluster snapshot from a shared manual DB cluster snapshot, <code>SourceDBClusterSnapshotIdentifier</code> must be the Amazon Resource Name (ARN) of the shared DB cluster snapshot.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('CopyDBClusterSnapshot'), Version: v.literal('2014-10-31') }),
    ),
  getActionCopyDBParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CopyDBParameterGroup',
      description: 'Copies the specified DB parameter group.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        SourceDBParameterGroupIdentifier: v.string(),
        TargetDBParameterGroupIdentifier: v.string(),
        TargetDBParameterGroupDescription: v.string(),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([TagSchema, v.any()])),
          ),
        ),
        Action: v.literal('CopyDBParameterGroup'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionCopyDBParameterGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=CopyDBParameterGroup',
      description: 'Copies the specified DB parameter group.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('CopyDBParameterGroup'), Version: v.literal('2014-10-31') }),
    ),
  getActionCreateDBCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateDBCluster',
      description:
        '<p>Creates a new Amazon Neptune DB cluster.</p> <p>You can use the <code>ReplicationSourceIdentifier</code> parameter to create the DB cluster as a Read Replica of another DB cluster or Amazon Neptune DB instance.</p> <p>Note that when you create a new cluster using <code>CreateDBCluster</code> directly, deletion protection is disabled by default (when you create a new production cluster in the console, deletion protection is enabled by default). You can only delete a DB cluster if its <code>DeletionProtection</code> field is set to <code>false</code>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AvailabilityZones: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        BackupRetentionPeriod: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        CharacterSetName: v.optional(v.string()),
        CopyTagsToSnapshot: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        DatabaseName: v.optional(v.string()),
        DBClusterIdentifier: v.string(),
        DBClusterParameterGroupName: v.optional(v.string()),
        VpcSecurityGroupIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        DBSubnetGroupName: v.optional(v.string()),
        Engine: v.string(),
        EngineVersion: v.optional(v.string()),
        Port: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        MasterUsername: v.optional(v.string()),
        MasterUserPassword: v.optional(v.string()),
        OptionGroupName: v.optional(v.string()),
        PreferredBackupWindow: v.optional(v.string()),
        PreferredMaintenanceWindow: v.optional(v.string()),
        ReplicationSourceIdentifier: v.optional(v.string()),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([TagSchema, v.any()])),
          ),
        ),
        StorageEncrypted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        KmsKeyId: v.optional(v.string()),
        PreSignedUrl: v.optional(v.string()),
        EnableIAMDatabaseAuthentication: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        EnableCloudwatchLogsExports: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StringSchema),
          ),
        ),
        DeletionProtection: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ServerlessV2ScalingConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                MinCapacity: v.intersect([
                  DoubleOptionalSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The minimum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 8, 8.5, 9, and so on.',
                    ),
                  ),
                ]),
                MaxCapacity: v.intersect([
                  DoubleOptionalSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The maximum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 40, 40.5, 41, and so on.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>Contains the scaling configuration of a Neptune Serverless DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-using.html">Using Amazon Neptune Serverless</a> in the <i>Amazon Neptune User Guide</i>.</p>',
            ),
          ),
        ),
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
    ),
  postActionCreateDBCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateDBCluster',
      description:
        '<p>Creates a new Amazon Neptune DB cluster.</p> <p>You can use the <code>ReplicationSourceIdentifier</code> parameter to create the DB cluster as a Read Replica of another DB cluster or Amazon Neptune DB instance.</p> <p>Note that when you create a new cluster using <code>CreateDBCluster</code> directly, deletion protection is disabled by default (when you create a new production cluster in the console, deletion protection is enabled by default). You can only delete a DB cluster if its <code>DeletionProtection</code> field is set to <code>false</code>.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('CreateDBCluster'), Version: v.literal('2014-10-31') })),
  getActionCreateDBClusterEndpoint: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateDBClusterEndpoint',
      description:
        'Creates a new custom endpoint and associates it with an Amazon Neptune DB cluster.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBClusterIdentifier: v.string(),
        DBClusterEndpointIdentifier: v.string(),
        EndpointType: v.string(),
        StaticMembers: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StringSchema),
          ),
        ),
        ExcludedMembers: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StringSchema),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([TagSchema, v.any()])),
          ),
        ),
        Action: v.literal('CreateDBClusterEndpoint'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionCreateDBClusterEndpoint: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateDBClusterEndpoint',
      description:
        'Creates a new custom endpoint and associates it with an Amazon Neptune DB cluster.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('CreateDBClusterEndpoint'), Version: v.literal('2014-10-31') }),
    ),
  getActionCreateDBClusterParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateDBClusterParameterGroup',
      description:
        '<p>Creates a new DB cluster parameter group.</p> <p>Parameters in a DB cluster parameter group apply to all of the instances in a DB cluster.</p> <p> A DB cluster parameter group is initially created with the default parameters for the database engine used by instances in the DB cluster. To provide custom values for any of the parameters, you must modify the group after creating it using <a>ModifyDBClusterParameterGroup</a>. Once you\'ve created a DB cluster parameter group, you need to associate it with your DB cluster using <a>ModifyDBCluster</a>. When you associate a new DB cluster parameter group with a running DB cluster, you need to reboot the DB instances in the DB cluster without failover for the new DB cluster parameter group and associated settings to take effect.</p> <important> <p>After you create a DB cluster parameter group, you should wait at least 5 minutes before creating your first DB cluster that uses that DB cluster parameter group as the default parameter group. This allows Amazon Neptune to fully complete the create action before the DB cluster parameter group is used as the default for a new DB cluster. This is especially important for parameters that are critical when creating the default database for a DB cluster, such as the character set for the default database defined by the <code>character_set_database</code> parameter. You can use the <i>Parameter Groups</i> option of the <a href="https://console.aws.amazon.com/rds/">Amazon Neptune console</a> or the <a>DescribeDBClusterParameters</a> command to verify that your DB cluster parameter group has been created or modified.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBClusterParameterGroupName: v.string(),
        DBParameterGroupFamily: v.string(),
        Description: v.string(),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([TagSchema, v.any()])),
          ),
        ),
        Action: v.literal('CreateDBClusterParameterGroup'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionCreateDBClusterParameterGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateDBClusterParameterGroup',
      description:
        '<p>Creates a new DB cluster parameter group.</p> <p>Parameters in a DB cluster parameter group apply to all of the instances in a DB cluster.</p> <p> A DB cluster parameter group is initially created with the default parameters for the database engine used by instances in the DB cluster. To provide custom values for any of the parameters, you must modify the group after creating it using <a>ModifyDBClusterParameterGroup</a>. Once you\'ve created a DB cluster parameter group, you need to associate it with your DB cluster using <a>ModifyDBCluster</a>. When you associate a new DB cluster parameter group with a running DB cluster, you need to reboot the DB instances in the DB cluster without failover for the new DB cluster parameter group and associated settings to take effect.</p> <important> <p>After you create a DB cluster parameter group, you should wait at least 5 minutes before creating your first DB cluster that uses that DB cluster parameter group as the default parameter group. This allows Amazon Neptune to fully complete the create action before the DB cluster parameter group is used as the default for a new DB cluster. This is especially important for parameters that are critical when creating the default database for a DB cluster, such as the character set for the default database defined by the <code>character_set_database</code> parameter. You can use the <i>Parameter Groups</i> option of the <a href="https://console.aws.amazon.com/rds/">Amazon Neptune console</a> or the <a>DescribeDBClusterParameters</a> command to verify that your DB cluster parameter group has been created or modified.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('CreateDBClusterParameterGroup'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  getActionCreateDBClusterSnapshot: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateDBClusterSnapshot',
      description: 'Creates a snapshot of a DB cluster.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBClusterSnapshotIdentifier: v.string(),
        DBClusterIdentifier: v.string(),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([TagSchema, v.any()])),
          ),
        ),
        Action: v.literal('CreateDBClusterSnapshot'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionCreateDBClusterSnapshot: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateDBClusterSnapshot',
      description: 'Creates a snapshot of a DB cluster.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('CreateDBClusterSnapshot'), Version: v.literal('2014-10-31') }),
    ),
  getActionCreateDBInstance: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateDBInstance',
      description: 'Creates a new DB instance.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBName: v.optional(v.string()),
        DBInstanceIdentifier: v.string(),
        AllocatedStorage: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        DBInstanceClass: v.string(),
        Engine: v.string(),
        MasterUsername: v.optional(v.string()),
        MasterUserPassword: v.optional(v.string()),
        DBSecurityGroups: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        VpcSecurityGroupIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        AvailabilityZone: v.optional(v.string()),
        DBSubnetGroupName: v.optional(v.string()),
        PreferredMaintenanceWindow: v.optional(v.string()),
        DBParameterGroupName: v.optional(v.string()),
        BackupRetentionPeriod: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        PreferredBackupWindow: v.optional(v.string()),
        Port: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        MultiAZ: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        EngineVersion: v.optional(v.string()),
        AutoMinorVersionUpgrade: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        LicenseModel: v.optional(v.string()),
        Iops: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        OptionGroupName: v.optional(v.string()),
        CharacterSetName: v.optional(v.string()),
        PubliclyAccessible: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([TagSchema, v.any()])),
          ),
        ),
        DBClusterIdentifier: v.string(),
        StorageType: v.optional(v.string()),
        TdeCredentialArn: v.optional(v.string()),
        TdeCredentialPassword: v.optional(v.string()),
        StorageEncrypted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        KmsKeyId: v.optional(v.string()),
        Domain: v.optional(v.string()),
        CopyTagsToSnapshot: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        MonitoringInterval: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        MonitoringRoleArn: v.optional(v.string()),
        DomainIAMRoleName: v.optional(v.string()),
        PromotionTier: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        Timezone: v.optional(v.string()),
        EnableIAMDatabaseAuthentication: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        EnablePerformanceInsights: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        PerformanceInsightsKMSKeyId: v.optional(v.string()),
        EnableCloudwatchLogsExports: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StringSchema),
          ),
        ),
        DeletionProtection: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('CreateDBInstance'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionCreateDBInstance: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateDBInstance',
      description: 'Creates a new DB instance.',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('CreateDBInstance'), Version: v.literal('2014-10-31') })),
  getActionCreateDBParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateDBParameterGroup',
      description:
        "<p>Creates a new DB parameter group.</p> <p>A DB parameter group is initially created with the default parameters for the database engine used by the DB instance. To provide custom values for any of the parameters, you must modify the group after creating it using <i>ModifyDBParameterGroup</i>. Once you've created a DB parameter group, you need to associate it with your DB instance using <i>ModifyDBInstance</i>. When you associate a new DB parameter group with a running DB instance, you need to reboot the DB instance without failover for the new DB parameter group and associated settings to take effect.</p> <important> <p>After you create a DB parameter group, you should wait at least 5 minutes before creating your first DB instance that uses that DB parameter group as the default parameter group. This allows Amazon Neptune to fully complete the create action before the parameter group is used as the default for a new DB instance. This is especially important for parameters that are critical when creating the default database for a DB instance, such as the character set for the default database defined by the <code>character_set_database</code> parameter. You can use the <i>Parameter Groups</i> option of the Amazon Neptune console or the <i>DescribeDBParameters</i> command to verify that your DB parameter group has been created or modified.</p> </important>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBParameterGroupName: v.string(),
        DBParameterGroupFamily: v.string(),
        Description: v.string(),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([TagSchema, v.any()])),
          ),
        ),
        Action: v.literal('CreateDBParameterGroup'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionCreateDBParameterGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateDBParameterGroup',
      description:
        "<p>Creates a new DB parameter group.</p> <p>A DB parameter group is initially created with the default parameters for the database engine used by the DB instance. To provide custom values for any of the parameters, you must modify the group after creating it using <i>ModifyDBParameterGroup</i>. Once you've created a DB parameter group, you need to associate it with your DB instance using <i>ModifyDBInstance</i>. When you associate a new DB parameter group with a running DB instance, you need to reboot the DB instance without failover for the new DB parameter group and associated settings to take effect.</p> <important> <p>After you create a DB parameter group, you should wait at least 5 minutes before creating your first DB instance that uses that DB parameter group as the default parameter group. This allows Amazon Neptune to fully complete the create action before the parameter group is used as the default for a new DB instance. This is especially important for parameters that are critical when creating the default database for a DB instance, such as the character set for the default database defined by the <code>character_set_database</code> parameter. You can use the <i>Parameter Groups</i> option of the Amazon Neptune console or the <i>DescribeDBParameters</i> command to verify that your DB parameter group has been created or modified.</p> </important>",
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('CreateDBParameterGroup'), Version: v.literal('2014-10-31') }),
    ),
  getActionCreateDBSubnetGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateDBSubnetGroup',
      description:
        'Creates a new DB subnet group. DB subnet groups must contain at least one subnet in at least two AZs in the Amazon Region.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBSubnetGroupName: v.string(),
        DBSubnetGroupDescription: v.string(),
        SubnetIds: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([TagSchema, v.any()])),
          ),
        ),
        Action: v.literal('CreateDBSubnetGroup'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionCreateDBSubnetGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateDBSubnetGroup',
      description:
        'Creates a new DB subnet group. DB subnet groups must contain at least one subnet in at least two AZs in the Amazon Region.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('CreateDBSubnetGroup'), Version: v.literal('2014-10-31') }),
    ),
  getActionCreateEventSubscription: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateEventSubscription',
      description:
        '<p>Creates an event notification subscription. This action requires a topic ARN (Amazon Resource Name) created by either the Neptune console, the SNS console, or the SNS API. To obtain an ARN with SNS, you must create a topic in Amazon SNS and subscribe to the topic. The ARN is displayed in the SNS console.</p> <p>You can specify the type of source (SourceType) you want to be notified of, provide a list of Neptune sources (SourceIds) that triggers the events, and provide a list of event categories (EventCategories) for events you want to be notified of. For example, you can specify SourceType = db-instance, SourceIds = mydbinstance1, mydbinstance2 and EventCategories = Availability, Backup.</p> <p>If you specify both the SourceType and SourceIds, such as SourceType = db-instance and SourceIdentifier = myDBInstance1, you are notified of all the db-instance events for the specified source. If you specify a SourceType but do not specify a SourceIdentifier, you receive notice of the events for that source type for all your Neptune sources. If you do not specify either the SourceType nor the SourceIdentifier, you are notified of events generated from all Neptune sources belonging to your customer account.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        SubscriptionName: v.string(),
        SnsTopicArn: v.string(),
        SourceType: v.optional(v.string()),
        EventCategories: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        SourceIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        Enabled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([TagSchema, v.any()])),
          ),
        ),
        Action: v.literal('CreateEventSubscription'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionCreateEventSubscription: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateEventSubscription',
      description:
        '<p>Creates an event notification subscription. This action requires a topic ARN (Amazon Resource Name) created by either the Neptune console, the SNS console, or the SNS API. To obtain an ARN with SNS, you must create a topic in Amazon SNS and subscribe to the topic. The ARN is displayed in the SNS console.</p> <p>You can specify the type of source (SourceType) you want to be notified of, provide a list of Neptune sources (SourceIds) that triggers the events, and provide a list of event categories (EventCategories) for events you want to be notified of. For example, you can specify SourceType = db-instance, SourceIds = mydbinstance1, mydbinstance2 and EventCategories = Availability, Backup.</p> <p>If you specify both the SourceType and SourceIds, such as SourceType = db-instance and SourceIdentifier = myDBInstance1, you are notified of all the db-instance events for the specified source. If you specify a SourceType but do not specify a SourceIdentifier, you receive notice of the events for that source type for all your Neptune sources. If you do not specify either the SourceType nor the SourceIdentifier, you are notified of events generated from all Neptune sources belonging to your customer account.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('CreateEventSubscription'), Version: v.literal('2014-10-31') }),
    ),
  getActionCreateGlobalCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateGlobalCluster',
      description:
        '<p>Creates a Neptune global database spread across multiple Amazon Regions. The global database contains a single primary cluster with read-write capability, and read-only secondary clusters that receive data from the primary cluster through high-speed replication performed by the Neptune storage subsystem.</p> <p>You can create a global database that is initially empty, and then add a primary cluster and secondary clusters to it, or you can specify an existing Neptune cluster during the create operation to become the primary cluster of the global database.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        GlobalClusterIdentifier: v.pipe(
          v.string(),
          v.regex(/[A-Za-z][0-9A-Za-z-:._]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        SourceDBClusterIdentifier: v.optional(v.string()),
        Engine: v.optional(v.string()),
        EngineVersion: v.optional(v.string()),
        DeletionProtection: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        StorageEncrypted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('CreateGlobalCluster'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionCreateGlobalCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateGlobalCluster',
      description:
        '<p>Creates a Neptune global database spread across multiple Amazon Regions. The global database contains a single primary cluster with read-write capability, and read-only secondary clusters that receive data from the primary cluster through high-speed replication performed by the Neptune storage subsystem.</p> <p>You can create a global database that is initially empty, and then add a primary cluster and secondary clusters to it, or you can specify an existing Neptune cluster during the create operation to become the primary cluster of the global database.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('CreateGlobalCluster'), Version: v.literal('2014-10-31') }),
    ),
  getActionDeleteDBCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteDBCluster',
      description:
        "<p>The DeleteDBCluster action deletes a previously provisioned DB cluster. When you delete a DB cluster, all automated backups for that DB cluster are deleted and can't be recovered. Manual DB cluster snapshots of the specified DB cluster are not deleted.</p> <p>Note that the DB Cluster cannot be deleted if deletion protection is enabled. To delete it, you must first set its <code>DeletionProtection</code> field to <code>False</code>.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBClusterIdentifier: v.string(),
        SkipFinalSnapshot: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        FinalDBSnapshotIdentifier: v.optional(v.string()),
        Action: v.literal('DeleteDBCluster'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionDeleteDBCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteDBCluster',
      description:
        "<p>The DeleteDBCluster action deletes a previously provisioned DB cluster. When you delete a DB cluster, all automated backups for that DB cluster are deleted and can't be recovered. Manual DB cluster snapshots of the specified DB cluster are not deleted.</p> <p>Note that the DB Cluster cannot be deleted if deletion protection is enabled. To delete it, you must first set its <code>DeletionProtection</code> field to <code>False</code>.</p>",
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('DeleteDBCluster'), Version: v.literal('2014-10-31') })),
  getActionDeleteDBClusterEndpoint: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteDBClusterEndpoint',
      description: 'Deletes a custom endpoint and removes it from an Amazon Neptune DB cluster.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBClusterEndpointIdentifier: v.string(),
        Action: v.literal('DeleteDBClusterEndpoint'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionDeleteDBClusterEndpoint: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteDBClusterEndpoint',
      description: 'Deletes a custom endpoint and removes it from an Amazon Neptune DB cluster.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('DeleteDBClusterEndpoint'), Version: v.literal('2014-10-31') }),
    ),
  getActionDeleteDBClusterParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteDBClusterParameterGroup',
      description:
        "Deletes a specified DB cluster parameter group. The DB cluster parameter group to be deleted can't be associated with any DB clusters.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBClusterParameterGroupName: v.string(),
        Action: v.literal('DeleteDBClusterParameterGroup'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionDeleteDBClusterParameterGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteDBClusterParameterGroup',
      description:
        "Deletes a specified DB cluster parameter group. The DB cluster parameter group to be deleted can't be associated with any DB clusters.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('DeleteDBClusterParameterGroup'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  getActionDeleteDBClusterSnapshot: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteDBClusterSnapshot',
      description:
        '<p>Deletes a DB cluster snapshot. If the snapshot is being copied, the copy operation is terminated.</p> <note> <p>The DB cluster snapshot must be in the <code>available</code> state to be deleted.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBClusterSnapshotIdentifier: v.string(),
        Action: v.literal('DeleteDBClusterSnapshot'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionDeleteDBClusterSnapshot: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteDBClusterSnapshot',
      description:
        '<p>Deletes a DB cluster snapshot. If the snapshot is being copied, the copy operation is terminated.</p> <note> <p>The DB cluster snapshot must be in the <code>available</code> state to be deleted.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('DeleteDBClusterSnapshot'), Version: v.literal('2014-10-31') }),
    ),
  getActionDeleteDBInstance: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteDBInstance',
      description:
        "<p>The DeleteDBInstance action deletes a previously provisioned DB instance. When you delete a DB instance, all automated backups for that instance are deleted and can't be recovered. Manual DB snapshots of the DB instance to be deleted by <code>DeleteDBInstance</code> are not deleted.</p> <p> If you request a final DB snapshot the status of the Amazon Neptune DB instance is <code>deleting</code> until the DB snapshot is created. The API action <code>DescribeDBInstance</code> is used to monitor the status of this operation. The action can't be canceled or reverted once submitted.</p> <p>Note that when a DB instance is in a failure state and has a status of <code>failed</code>, <code>incompatible-restore</code>, or <code>incompatible-network</code>, you can only delete it when the <code>SkipFinalSnapshot</code> parameter is set to <code>true</code>.</p> <p>You can't delete a DB instance if it is the only instance in the DB cluster, or if it has deletion protection enabled.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBInstanceIdentifier: v.string(),
        SkipFinalSnapshot: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        FinalDBSnapshotIdentifier: v.optional(v.string()),
        Action: v.literal('DeleteDBInstance'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionDeleteDBInstance: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteDBInstance',
      description:
        "<p>The DeleteDBInstance action deletes a previously provisioned DB instance. When you delete a DB instance, all automated backups for that instance are deleted and can't be recovered. Manual DB snapshots of the DB instance to be deleted by <code>DeleteDBInstance</code> are not deleted.</p> <p> If you request a final DB snapshot the status of the Amazon Neptune DB instance is <code>deleting</code> until the DB snapshot is created. The API action <code>DescribeDBInstance</code> is used to monitor the status of this operation. The action can't be canceled or reverted once submitted.</p> <p>Note that when a DB instance is in a failure state and has a status of <code>failed</code>, <code>incompatible-restore</code>, or <code>incompatible-network</code>, you can only delete it when the <code>SkipFinalSnapshot</code> parameter is set to <code>true</code>.</p> <p>You can't delete a DB instance if it is the only instance in the DB cluster, or if it has deletion protection enabled.</p>",
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('DeleteDBInstance'), Version: v.literal('2014-10-31') })),
  getActionDeleteDBParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteDBParameterGroup',
      description:
        "Deletes a specified DBParameterGroup. The DBParameterGroup to be deleted can't be associated with any DB instances.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBParameterGroupName: v.string(),
        Action: v.literal('DeleteDBParameterGroup'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionDeleteDBParameterGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteDBParameterGroup',
      description:
        "Deletes a specified DBParameterGroup. The DBParameterGroup to be deleted can't be associated with any DB instances.",
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('DeleteDBParameterGroup'), Version: v.literal('2014-10-31') }),
    ),
  getActionDeleteDBSubnetGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteDBSubnetGroup',
      description:
        '<p>Deletes a DB subnet group.</p> <note> <p>The specified database subnet group must not be associated with any DB instances.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBSubnetGroupName: v.string(),
        Action: v.literal('DeleteDBSubnetGroup'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionDeleteDBSubnetGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteDBSubnetGroup',
      description:
        '<p>Deletes a DB subnet group.</p> <note> <p>The specified database subnet group must not be associated with any DB instances.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('DeleteDBSubnetGroup'), Version: v.literal('2014-10-31') }),
    ),
  getActionDeleteEventSubscription: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteEventSubscription',
      description: 'Deletes an event notification subscription.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        SubscriptionName: v.string(),
        Action: v.literal('DeleteEventSubscription'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionDeleteEventSubscription: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteEventSubscription',
      description: 'Deletes an event notification subscription.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('DeleteEventSubscription'), Version: v.literal('2014-10-31') }),
    ),
  getActionDeleteGlobalCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteGlobalCluster',
      description:
        'Deletes a global database. The primary and all secondary clusters must already be detached or deleted first.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        GlobalClusterIdentifier: v.pipe(
          v.string(),
          v.regex(/[A-Za-z][0-9A-Za-z-:._]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        Action: v.literal('DeleteGlobalCluster'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionDeleteGlobalCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteGlobalCluster',
      description:
        'Deletes a global database. The primary and all secondary clusters must already be detached or deleted first.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('DeleteGlobalCluster'), Version: v.literal('2014-10-31') }),
    ),
  getActionDescribeDBClusterEndpoints: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDBClusterEndpoints',
      description:
        '<p>Returns information about endpoints for an Amazon Neptune DB cluster.</p> <note> <p>This operation can also return information for Amazon RDS clusters and Amazon DocDB clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBClusterIdentifier: v.optional(v.string()),
        DBClusterEndpointIdentifier: v.optional(v.string()),
        Filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([FilterSchema, v.any()])),
          ),
        ),
        MaxRecords: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeDBClusterEndpoints'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionDescribeDBClusterEndpoints: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeDBClusterEndpoints',
      description:
        '<p>Returns information about endpoints for an Amazon Neptune DB cluster.</p> <note> <p>This operation can also return information for Amazon RDS clusters and Amazon DocDB clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeDBClusterEndpoints'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  getActionDescribeDBClusterParameterGroups: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDBClusterParameterGroups',
      description:
        ' Returns a list of <code>DBClusterParameterGroup</code> descriptions. If a <code>DBClusterParameterGroupName</code> parameter is specified, the list will contain only the description of the specified DB cluster parameter group.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBClusterParameterGroupName: v.optional(v.string()),
        Filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([FilterSchema, v.any()])),
          ),
        ),
        MaxRecords: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeDBClusterParameterGroups'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionDescribeDBClusterParameterGroups: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeDBClusterParameterGroups',
      description:
        ' Returns a list of <code>DBClusterParameterGroup</code> descriptions. If a <code>DBClusterParameterGroupName</code> parameter is specified, the list will contain only the description of the specified DB cluster parameter group.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeDBClusterParameterGroups'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  getActionDescribeDBClusterParameters: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDBClusterParameters',
      description:
        'Returns the detailed parameter list for a particular DB cluster parameter group.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBClusterParameterGroupName: v.string(),
        Source: v.optional(v.string()),
        Filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([FilterSchema, v.any()])),
          ),
        ),
        MaxRecords: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeDBClusterParameters'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionDescribeDBClusterParameters: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeDBClusterParameters',
      description:
        'Returns the detailed parameter list for a particular DB cluster parameter group.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeDBClusterParameters'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  getActionDescribeDBClusterSnapshotAttributes: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDBClusterSnapshotAttributes',
      description:
        '<p>Returns a list of DB cluster snapshot attribute names and values for a manual DB cluster snapshot.</p> <p>When sharing snapshots with other Amazon accounts, <code>DescribeDBClusterSnapshotAttributes</code> returns the <code>restore</code> attribute and a list of IDs for the Amazon accounts that are authorized to copy or restore the manual DB cluster snapshot. If <code>all</code> is included in the list of values for the <code>restore</code> attribute, then the manual DB cluster snapshot is public and can be copied or restored by all Amazon accounts.</p> <p>To add or remove access for an Amazon account to copy or restore a manual DB cluster snapshot, or to make the manual DB cluster snapshot public or private, use the <a>ModifyDBClusterSnapshotAttribute</a> API action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBClusterSnapshotIdentifier: v.string(),
        Action: v.literal('DescribeDBClusterSnapshotAttributes'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionDescribeDBClusterSnapshotAttributes: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeDBClusterSnapshotAttributes',
      description:
        '<p>Returns a list of DB cluster snapshot attribute names and values for a manual DB cluster snapshot.</p> <p>When sharing snapshots with other Amazon accounts, <code>DescribeDBClusterSnapshotAttributes</code> returns the <code>restore</code> attribute and a list of IDs for the Amazon accounts that are authorized to copy or restore the manual DB cluster snapshot. If <code>all</code> is included in the list of values for the <code>restore</code> attribute, then the manual DB cluster snapshot is public and can be copied or restored by all Amazon accounts.</p> <p>To add or remove access for an Amazon account to copy or restore a manual DB cluster snapshot, or to make the manual DB cluster snapshot public or private, use the <a>ModifyDBClusterSnapshotAttribute</a> API action.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('DescribeDBClusterSnapshotAttributes'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  getActionDescribeDBClusterSnapshots: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDBClusterSnapshots',
      description:
        'Returns information about DB cluster snapshots. This API action supports pagination.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBClusterIdentifier: v.optional(v.string()),
        DBClusterSnapshotIdentifier: v.optional(v.string()),
        SnapshotType: v.optional(v.string()),
        Filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([FilterSchema, v.any()])),
          ),
        ),
        MaxRecords: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        Marker: v.optional(v.string()),
        IncludeShared: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        IncludePublic: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('DescribeDBClusterSnapshots'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionDescribeDBClusterSnapshots: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeDBClusterSnapshots',
      description:
        'Returns information about DB cluster snapshots. This API action supports pagination.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeDBClusterSnapshots'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  getActionDescribeDBClusters: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDBClusters',
      description:
        '<p>Returns information about provisioned DB clusters, and supports pagination.</p> <note> <p>This operation can also return information for Amazon RDS clusters and Amazon DocDB clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBClusterIdentifier: v.optional(v.string()),
        Filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([FilterSchema, v.any()])),
          ),
        ),
        MaxRecords: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeDBClusters'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionDescribeDBClusters: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeDBClusters',
      description:
        '<p>Returns information about provisioned DB clusters, and supports pagination.</p> <note> <p>This operation can also return information for Amazon RDS clusters and Amazon DocDB clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeDBClusters'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  getActionDescribeDBEngineVersions: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDBEngineVersions',
      description: 'Returns a list of the available DB engines.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Engine: v.optional(v.string()),
        EngineVersion: v.optional(v.string()),
        DBParameterGroupFamily: v.optional(v.string()),
        Filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([FilterSchema, v.any()])),
          ),
        ),
        MaxRecords: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        Marker: v.optional(v.string()),
        DefaultOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ListSupportedCharacterSets: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ListSupportedTimezones: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('DescribeDBEngineVersions'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionDescribeDBEngineVersions: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeDBEngineVersions',
      description: 'Returns a list of the available DB engines.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeDBEngineVersions'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  getActionDescribeDBInstances: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDBInstances',
      description:
        '<p>Returns information about provisioned instances, and supports pagination.</p> <note> <p>This operation can also return information for Amazon RDS instances and Amazon DocDB instances.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBInstanceIdentifier: v.optional(v.string()),
        Filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([FilterSchema, v.any()])),
          ),
        ),
        MaxRecords: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeDBInstances'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionDescribeDBInstances: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeDBInstances',
      description:
        '<p>Returns information about provisioned instances, and supports pagination.</p> <note> <p>This operation can also return information for Amazon RDS instances and Amazon DocDB instances.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeDBInstances'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  getActionDescribeDBParameterGroups: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDBParameterGroups',
      description:
        'Returns a list of <code>DBParameterGroup</code> descriptions. If a <code>DBParameterGroupName</code> is specified, the list will contain only the description of the specified DB parameter group.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBParameterGroupName: v.optional(v.string()),
        Filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([FilterSchema, v.any()])),
          ),
        ),
        MaxRecords: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeDBParameterGroups'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionDescribeDBParameterGroups: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeDBParameterGroups',
      description:
        'Returns a list of <code>DBParameterGroup</code> descriptions. If a <code>DBParameterGroupName</code> is specified, the list will contain only the description of the specified DB parameter group.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeDBParameterGroups'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  getActionDescribeDBParameters: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDBParameters',
      description: 'Returns the detailed parameter list for a particular DB parameter group.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBParameterGroupName: v.string(),
        Source: v.optional(v.string()),
        Filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([FilterSchema, v.any()])),
          ),
        ),
        MaxRecords: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeDBParameters'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionDescribeDBParameters: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeDBParameters',
      description: 'Returns the detailed parameter list for a particular DB parameter group.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeDBParameters'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  getActionDescribeDBSubnetGroups: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDBSubnetGroups',
      description:
        '<p>Returns a list of DBSubnetGroup descriptions. If a DBSubnetGroupName is specified, the list will contain only the descriptions of the specified DBSubnetGroup.</p> <p>For an overview of CIDR ranges, go to the <a href="http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Wikipedia Tutorial</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBSubnetGroupName: v.optional(v.string()),
        Filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([FilterSchema, v.any()])),
          ),
        ),
        MaxRecords: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeDBSubnetGroups'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionDescribeDBSubnetGroups: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeDBSubnetGroups',
      description:
        '<p>Returns a list of DBSubnetGroup descriptions. If a DBSubnetGroupName is specified, the list will contain only the descriptions of the specified DBSubnetGroup.</p> <p>For an overview of CIDR ranges, go to the <a href="http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Wikipedia Tutorial</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeDBSubnetGroups'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  getActionDescribeEngineDefaultClusterParameters: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeEngineDefaultClusterParameters',
      description:
        'Returns the default engine and system parameter information for the cluster database engine.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBParameterGroupFamily: v.string(),
        Filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([FilterSchema, v.any()])),
          ),
        ),
        MaxRecords: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeEngineDefaultClusterParameters'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionDescribeEngineDefaultClusterParameters: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeEngineDefaultClusterParameters',
      description:
        'Returns the default engine and system parameter information for the cluster database engine.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('DescribeEngineDefaultClusterParameters'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  getActionDescribeEngineDefaultParameters: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeEngineDefaultParameters',
      description:
        'Returns the default engine and system parameter information for the specified database engine.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBParameterGroupFamily: v.string(),
        Filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([FilterSchema, v.any()])),
          ),
        ),
        MaxRecords: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeEngineDefaultParameters'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionDescribeEngineDefaultParameters: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeEngineDefaultParameters',
      description:
        'Returns the default engine and system parameter information for the specified database engine.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeEngineDefaultParameters'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  getActionDescribeEventCategories: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeEventCategories',
      description:
        'Displays a list of categories for all event source types, or, if specified, for a specified source type.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        SourceType: v.optional(v.string()),
        Filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([FilterSchema, v.any()])),
          ),
        ),
        Action: v.literal('DescribeEventCategories'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionDescribeEventCategories: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeEventCategories',
      description:
        'Displays a list of categories for all event source types, or, if specified, for a specified source type.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('DescribeEventCategories'), Version: v.literal('2014-10-31') }),
    ),
  getActionDescribeEventSubscriptions: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeEventSubscriptions',
      description:
        '<p>Lists all the subscription descriptions for a customer account. The description for a subscription includes SubscriptionName, SNSTopicARN, CustomerID, SourceType, SourceID, CreationTime, and Status.</p> <p>If you specify a SubscriptionName, lists the description for that subscription.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        SubscriptionName: v.optional(v.string()),
        Filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([FilterSchema, v.any()])),
          ),
        ),
        MaxRecords: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeEventSubscriptions'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionDescribeEventSubscriptions: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeEventSubscriptions',
      description:
        '<p>Lists all the subscription descriptions for a customer account. The description for a subscription includes SubscriptionName, SNSTopicARN, CustomerID, SourceType, SourceID, CreationTime, and Status.</p> <p>If you specify a SubscriptionName, lists the description for that subscription.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeEventSubscriptions'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  getActionDescribeEvents: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeEvents',
      description:
        'Returns events related to DB instances, DB security groups, DB snapshots, and DB parameter groups for the past 14 days. Events specific to a particular DB instance, DB security group, database snapshot, or DB parameter group can be obtained by providing the name as a parameter. By default, the past hour of events are returned.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        SourceIdentifier: v.optional(v.string()),
        SourceType: v.optional(
          v.picklist([
            'db-instance',
            'db-parameter-group',
            'db-security-group',
            'db-snapshot',
            'db-cluster',
            'db-cluster-snapshot',
          ]),
        ),
        StartTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        EndTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        Duration: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        EventCategories: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        Filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([FilterSchema, v.any()])),
          ),
        ),
        MaxRecords: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeEvents'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionDescribeEvents: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeEvents',
      description:
        'Returns events related to DB instances, DB security groups, DB snapshots, and DB parameter groups for the past 14 days. Events specific to a particular DB instance, DB security group, database snapshot, or DB parameter group can be obtained by providing the name as a parameter. By default, the past hour of events are returned.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeEvents'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  getActionDescribeGlobalClusters: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeGlobalClusters',
      description:
        'Returns information about Neptune global database clusters. This API supports pagination.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        GlobalClusterIdentifier: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z][0-9A-Za-z-:._]*/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
        ),
        MaxRecords: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeGlobalClusters'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionDescribeGlobalClusters: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeGlobalClusters',
      description:
        'Returns information about Neptune global database clusters. This API supports pagination.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeGlobalClusters'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  getActionDescribeOrderableDBInstanceOptions: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeOrderableDBInstanceOptions',
      description: 'Returns a list of orderable DB instance options for the specified engine.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Engine: v.string(),
        EngineVersion: v.optional(v.string()),
        DBInstanceClass: v.optional(v.string()),
        LicenseModel: v.optional(v.string()),
        Vpc: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([FilterSchema, v.any()])),
          ),
        ),
        MaxRecords: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeOrderableDBInstanceOptions'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionDescribeOrderableDBInstanceOptions: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeOrderableDBInstanceOptions',
      description: 'Returns a list of orderable DB instance options for the specified engine.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeOrderableDBInstanceOptions'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  getActionDescribePendingMaintenanceActions: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribePendingMaintenanceActions',
      description:
        'Returns a list of resources (for example, DB instances) that have at least one pending maintenance action.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceIdentifier: v.optional(v.string()),
        Filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([FilterSchema, v.any()])),
          ),
        ),
        Marker: v.optional(v.string()),
        MaxRecords: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        Action: v.literal('DescribePendingMaintenanceActions'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionDescribePendingMaintenanceActions: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribePendingMaintenanceActions',
      description:
        'Returns a list of resources (for example, DB instances) that have at least one pending maintenance action.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribePendingMaintenanceActions'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  getActionDescribeValidDBInstanceModifications: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeValidDBInstanceModifications',
      description:
        'You can call <a>DescribeValidDBInstanceModifications</a> to learn what modifications you can make to your DB instance. You can use this information when you call <a>ModifyDBInstance</a>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBInstanceIdentifier: v.string(),
        Action: v.literal('DescribeValidDBInstanceModifications'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionDescribeValidDBInstanceModifications: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeValidDBInstanceModifications',
      description:
        'You can call <a>DescribeValidDBInstanceModifications</a> to learn what modifications you can make to your DB instance. You can use this information when you call <a>ModifyDBInstance</a>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('DescribeValidDBInstanceModifications'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  getActionFailoverDBCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=FailoverDBCluster',
      description:
        '<p>Forces a failover for a DB cluster.</p> <p>A failover for a DB cluster promotes one of the Read Replicas (read-only instances) in the DB cluster to be the primary instance (the cluster writer).</p> <p>Amazon Neptune will automatically fail over to a Read Replica, if one exists, when the primary instance fails. You can force a failover when you want to simulate a failure of a primary instance for testing. Because each instance in a DB cluster has its own endpoint address, you will need to clean up and re-establish any existing connections that use those endpoint addresses when the failover is complete.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBClusterIdentifier: v.optional(v.string()),
        TargetDBInstanceIdentifier: v.optional(v.string()),
        Action: v.literal('FailoverDBCluster'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionFailoverDBCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=FailoverDBCluster',
      description:
        '<p>Forces a failover for a DB cluster.</p> <p>A failover for a DB cluster promotes one of the Read Replicas (read-only instances) in the DB cluster to be the primary instance (the cluster writer).</p> <p>Amazon Neptune will automatically fail over to a Read Replica, if one exists, when the primary instance fails. You can force a failover when you want to simulate a failure of a primary instance for testing. Because each instance in a DB cluster has its own endpoint address, you will need to clean up and re-establish any existing connections that use those endpoint addresses when the failover is complete.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('FailoverDBCluster'), Version: v.literal('2014-10-31') })),
  getActionFailoverGlobalCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=FailoverGlobalCluster',
      description:
        '<p>Initiates the failover process for a Neptune global database.</p> <p>A failover for a Neptune global database promotes one of secondary read-only DB clusters to be the primary DB cluster and demotes the primary DB cluster to being a secondary (read-only) DB cluster. In other words, the role of the current primary DB cluster and the selected target secondary DB cluster are switched. The selected secondary DB cluster assumes full read/write capabilities for the Neptune global database.</p> <note> <p>This action applies <b>only</b> to Neptune global databases. This action is only intended for use on healthy Neptune global databases with healthy Neptune DB clusters and no region-wide outages, to test disaster recovery scenarios or to reconfigure the global database topology.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        GlobalClusterIdentifier: v.pipe(
          v.string(),
          v.regex(/[A-Za-z][0-9A-Za-z-:._]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        TargetDbClusterIdentifier: v.string(),
        Action: v.literal('FailoverGlobalCluster'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionFailoverGlobalCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=FailoverGlobalCluster',
      description:
        '<p>Initiates the failover process for a Neptune global database.</p> <p>A failover for a Neptune global database promotes one of secondary read-only DB clusters to be the primary DB cluster and demotes the primary DB cluster to being a secondary (read-only) DB cluster. In other words, the role of the current primary DB cluster and the selected target secondary DB cluster are switched. The selected secondary DB cluster assumes full read/write capabilities for the Neptune global database.</p> <note> <p>This action applies <b>only</b> to Neptune global databases. This action is only intended for use on healthy Neptune global databases with healthy Neptune DB clusters and no region-wide outages, to test disaster recovery scenarios or to reconfigure the global database topology.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('FailoverGlobalCluster'), Version: v.literal('2014-10-31') }),
    ),
  getActionListTagsForResource: oc
    .route({
      method: 'GET',
      path: '/#Action=ListTagsForResource',
      description: 'Lists all tags on an Amazon Neptune resource.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceName: v.string(),
        Filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([FilterSchema, v.any()])),
          ),
        ),
        Action: v.literal('ListTagsForResource'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#Action=ListTagsForResource',
      description: 'Lists all tags on an Amazon Neptune resource.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('ListTagsForResource'), Version: v.literal('2014-10-31') }),
    ),
  getActionModifyDBCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyDBCluster',
      description:
        'Modify a setting for a DB cluster. You can change one or more database configuration parameters by specifying these parameters and the new values in the request.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBClusterIdentifier: v.string(),
        NewDBClusterIdentifier: v.optional(v.string()),
        ApplyImmediately: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        BackupRetentionPeriod: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        DBClusterParameterGroupName: v.optional(v.string()),
        VpcSecurityGroupIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        Port: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        MasterUserPassword: v.optional(v.string()),
        OptionGroupName: v.optional(v.string()),
        PreferredBackupWindow: v.optional(v.string()),
        PreferredMaintenanceWindow: v.optional(v.string()),
        EnableIAMDatabaseAuthentication: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
              '<p>The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs will be exported (or not exported) to CloudWatch Logs.</p>',
            ),
          ),
        ),
        EngineVersion: v.optional(v.string()),
        AllowMajorVersionUpgrade: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        DBInstanceParameterGroupName: v.optional(v.string()),
        DeletionProtection: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        CopyTagsToSnapshot: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ServerlessV2ScalingConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                MinCapacity: v.intersect([
                  DoubleOptionalSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The minimum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 8, 8.5, 9, and so on.',
                    ),
                  ),
                ]),
                MaxCapacity: v.intersect([
                  DoubleOptionalSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The maximum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 40, 40.5, 41, and so on.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>Contains the scaling configuration of a Neptune Serverless DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-using.html">Using Amazon Neptune Serverless</a> in the <i>Amazon Neptune User Guide</i>.</p>',
            ),
          ),
        ),
        Action: v.literal('ModifyDBCluster'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionModifyDBCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyDBCluster',
      description:
        'Modify a setting for a DB cluster. You can change one or more database configuration parameters by specifying these parameters and the new values in the request.',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('ModifyDBCluster'), Version: v.literal('2014-10-31') })),
  getActionModifyDBClusterEndpoint: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyDBClusterEndpoint',
      description: 'Modifies the properties of an endpoint in an Amazon Neptune DB cluster.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBClusterEndpointIdentifier: v.string(),
        EndpointType: v.optional(v.string()),
        StaticMembers: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StringSchema),
          ),
        ),
        ExcludedMembers: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StringSchema),
          ),
        ),
        Action: v.literal('ModifyDBClusterEndpoint'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionModifyDBClusterEndpoint: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyDBClusterEndpoint',
      description: 'Modifies the properties of an endpoint in an Amazon Neptune DB cluster.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('ModifyDBClusterEndpoint'), Version: v.literal('2014-10-31') }),
    ),
  getActionModifyDBClusterParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyDBClusterParameterGroup',
      description:
        '<p> Modifies the parameters of a DB cluster parameter group. To modify more than one parameter, submit a list of the following: <code>ParameterName</code>, <code>ParameterValue</code>, and <code>ApplyMethod</code>. A maximum of 20 parameters can be modified in a single request.</p> <note> <p>Changes to dynamic parameters are applied immediately. Changes to static parameters require a reboot without failover to the DB cluster associated with the parameter group before the change can take effect.</p> </note> <important> <p>After you create a DB cluster parameter group, you should wait at least 5 minutes before creating your first DB cluster that uses that DB cluster parameter group as the default parameter group. This allows Amazon Neptune to fully complete the create action before the parameter group is used as the default for a new DB cluster. This is especially important for parameters that are critical when creating the default database for a DB cluster, such as the character set for the default database defined by the <code>character_set_database</code> parameter. You can use the <i>Parameter Groups</i> option of the Amazon Neptune console or the <a>DescribeDBClusterParameters</a> command to verify that your DB cluster parameter group has been created or modified.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBClusterParameterGroupName: v.string(),
        Parameters: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([ParameterSchema, v.any()])),
        ),
        Action: v.literal('ModifyDBClusterParameterGroup'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionModifyDBClusterParameterGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyDBClusterParameterGroup',
      description:
        '<p> Modifies the parameters of a DB cluster parameter group. To modify more than one parameter, submit a list of the following: <code>ParameterName</code>, <code>ParameterValue</code>, and <code>ApplyMethod</code>. A maximum of 20 parameters can be modified in a single request.</p> <note> <p>Changes to dynamic parameters are applied immediately. Changes to static parameters require a reboot without failover to the DB cluster associated with the parameter group before the change can take effect.</p> </note> <important> <p>After you create a DB cluster parameter group, you should wait at least 5 minutes before creating your first DB cluster that uses that DB cluster parameter group as the default parameter group. This allows Amazon Neptune to fully complete the create action before the parameter group is used as the default for a new DB cluster. This is especially important for parameters that are critical when creating the default database for a DB cluster, such as the character set for the default database defined by the <code>character_set_database</code> parameter. You can use the <i>Parameter Groups</i> option of the Amazon Neptune console or the <a>DescribeDBClusterParameters</a> command to verify that your DB cluster parameter group has been created or modified.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('ModifyDBClusterParameterGroup'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  getActionModifyDBClusterSnapshotAttribute: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyDBClusterSnapshotAttribute',
      description:
        "<p>Adds an attribute and values to, or removes an attribute and values from, a manual DB cluster snapshot.</p> <p>To share a manual DB cluster snapshot with other Amazon accounts, specify <code>restore</code> as the <code>AttributeName</code> and use the <code>ValuesToAdd</code> parameter to add a list of IDs of the Amazon accounts that are authorized to restore the manual DB cluster snapshot. Use the value <code>all</code> to make the manual DB cluster snapshot public, which means that it can be copied or restored by all Amazon accounts. Do not add the <code>all</code> value for any manual DB cluster snapshots that contain private information that you don't want available to all Amazon accounts. If a manual DB cluster snapshot is encrypted, it can be shared, but only by specifying a list of authorized Amazon account IDs for the <code>ValuesToAdd</code> parameter. You can't use <code>all</code> as a value for that parameter in this case.</p> <p>To view which Amazon accounts have access to copy or restore a manual DB cluster snapshot, or whether a manual DB cluster snapshot public or private, use the <a>DescribeDBClusterSnapshotAttributes</a> API action.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBClusterSnapshotIdentifier: v.string(),
        AttributeName: v.string(),
        ValuesToAdd: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        ValuesToRemove: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        Action: v.literal('ModifyDBClusterSnapshotAttribute'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionModifyDBClusterSnapshotAttribute: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyDBClusterSnapshotAttribute',
      description:
        "<p>Adds an attribute and values to, or removes an attribute and values from, a manual DB cluster snapshot.</p> <p>To share a manual DB cluster snapshot with other Amazon accounts, specify <code>restore</code> as the <code>AttributeName</code> and use the <code>ValuesToAdd</code> parameter to add a list of IDs of the Amazon accounts that are authorized to restore the manual DB cluster snapshot. Use the value <code>all</code> to make the manual DB cluster snapshot public, which means that it can be copied or restored by all Amazon accounts. Do not add the <code>all</code> value for any manual DB cluster snapshots that contain private information that you don't want available to all Amazon accounts. If a manual DB cluster snapshot is encrypted, it can be shared, but only by specifying a list of authorized Amazon account IDs for the <code>ValuesToAdd</code> parameter. You can't use <code>all</code> as a value for that parameter in this case.</p> <p>To view which Amazon accounts have access to copy or restore a manual DB cluster snapshot, or whether a manual DB cluster snapshot public or private, use the <a>DescribeDBClusterSnapshotAttributes</a> API action.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('ModifyDBClusterSnapshotAttribute'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  getActionModifyDBInstance: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyDBInstance',
      description:
        'Modifies settings for a DB instance. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. To learn what modifications you can make to your DB instance, call <a>DescribeValidDBInstanceModifications</a> before you call <a>ModifyDBInstance</a>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBInstanceIdentifier: v.string(),
        AllocatedStorage: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        DBInstanceClass: v.optional(v.string()),
        DBSubnetGroupName: v.optional(v.string()),
        DBSecurityGroups: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        VpcSecurityGroupIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        ApplyImmediately: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        MasterUserPassword: v.optional(v.string()),
        DBParameterGroupName: v.optional(v.string()),
        BackupRetentionPeriod: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        PreferredBackupWindow: v.optional(v.string()),
        PreferredMaintenanceWindow: v.optional(v.string()),
        MultiAZ: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        EngineVersion: v.optional(v.string()),
        AllowMajorVersionUpgrade: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        AutoMinorVersionUpgrade: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        LicenseModel: v.optional(v.string()),
        Iops: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        OptionGroupName: v.optional(v.string()),
        NewDBInstanceIdentifier: v.optional(v.string()),
        StorageType: v.optional(v.string()),
        TdeCredentialArn: v.optional(v.string()),
        TdeCredentialPassword: v.optional(v.string()),
        CACertificateIdentifier: v.optional(v.string()),
        Domain: v.optional(v.string()),
        CopyTagsToSnapshot: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        MonitoringInterval: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        DBPortNumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        PubliclyAccessible: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        MonitoringRoleArn: v.optional(v.string()),
        DomainIAMRoleName: v.optional(v.string()),
        PromotionTier: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        EnableIAMDatabaseAuthentication: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        EnablePerformanceInsights: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        PerformanceInsightsKMSKeyId: v.optional(v.string()),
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
              '<p>The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs will be exported (or not exported) to CloudWatch Logs.</p>',
            ),
          ),
        ),
        DeletionProtection: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('ModifyDBInstance'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionModifyDBInstance: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyDBInstance',
      description:
        'Modifies settings for a DB instance. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. To learn what modifications you can make to your DB instance, call <a>DescribeValidDBInstanceModifications</a> before you call <a>ModifyDBInstance</a>.',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('ModifyDBInstance'), Version: v.literal('2014-10-31') })),
  getActionModifyDBParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyDBParameterGroup',
      description:
        '<p>Modifies the parameters of a DB parameter group. To modify more than one parameter, submit a list of the following: <code>ParameterName</code>, <code>ParameterValue</code>, and <code>ApplyMethod</code>. A maximum of 20 parameters can be modified in a single request.</p> <note> <p>Changes to dynamic parameters are applied immediately. Changes to static parameters require a reboot without failover to the DB instance associated with the parameter group before the change can take effect.</p> </note> <important> <p>After you modify a DB parameter group, you should wait at least 5 minutes before creating your first DB instance that uses that DB parameter group as the default parameter group. This allows Amazon Neptune to fully complete the modify action before the parameter group is used as the default for a new DB instance. This is especially important for parameters that are critical when creating the default database for a DB instance, such as the character set for the default database defined by the <code>character_set_database</code> parameter. You can use the <i>Parameter Groups</i> option of the Amazon Neptune console or the <i>DescribeDBParameters</i> command to verify that your DB parameter group has been created or modified.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBParameterGroupName: v.string(),
        Parameters: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([ParameterSchema, v.any()])),
        ),
        Action: v.literal('ModifyDBParameterGroup'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionModifyDBParameterGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyDBParameterGroup',
      description:
        '<p>Modifies the parameters of a DB parameter group. To modify more than one parameter, submit a list of the following: <code>ParameterName</code>, <code>ParameterValue</code>, and <code>ApplyMethod</code>. A maximum of 20 parameters can be modified in a single request.</p> <note> <p>Changes to dynamic parameters are applied immediately. Changes to static parameters require a reboot without failover to the DB instance associated with the parameter group before the change can take effect.</p> </note> <important> <p>After you modify a DB parameter group, you should wait at least 5 minutes before creating your first DB instance that uses that DB parameter group as the default parameter group. This allows Amazon Neptune to fully complete the modify action before the parameter group is used as the default for a new DB instance. This is especially important for parameters that are critical when creating the default database for a DB instance, such as the character set for the default database defined by the <code>character_set_database</code> parameter. You can use the <i>Parameter Groups</i> option of the Amazon Neptune console or the <i>DescribeDBParameters</i> command to verify that your DB parameter group has been created or modified.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('ModifyDBParameterGroup'), Version: v.literal('2014-10-31') }),
    ),
  getActionModifyDBSubnetGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyDBSubnetGroup',
      description:
        'Modifies an existing DB subnet group. DB subnet groups must contain at least one subnet in at least two AZs in the Amazon Region.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBSubnetGroupName: v.string(),
        DBSubnetGroupDescription: v.optional(v.string()),
        SubnetIds: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
        Action: v.literal('ModifyDBSubnetGroup'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionModifyDBSubnetGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyDBSubnetGroup',
      description:
        'Modifies an existing DB subnet group. DB subnet groups must contain at least one subnet in at least two AZs in the Amazon Region.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('ModifyDBSubnetGroup'), Version: v.literal('2014-10-31') }),
    ),
  getActionModifyEventSubscription: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyEventSubscription',
      description:
        "<p>Modifies an existing event notification subscription. Note that you can't modify the source identifiers using this call; to change source identifiers for a subscription, use the <a>AddSourceIdentifierToSubscription</a> and <a>RemoveSourceIdentifierFromSubscription</a> calls.</p> <p>You can see a list of the event categories for a given SourceType by using the <b>DescribeEventCategories</b> action.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        SubscriptionName: v.string(),
        SnsTopicArn: v.optional(v.string()),
        SourceType: v.optional(v.string()),
        EventCategories: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        Enabled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('ModifyEventSubscription'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionModifyEventSubscription: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyEventSubscription',
      description:
        "<p>Modifies an existing event notification subscription. Note that you can't modify the source identifiers using this call; to change source identifiers for a subscription, use the <a>AddSourceIdentifierToSubscription</a> and <a>RemoveSourceIdentifierFromSubscription</a> calls.</p> <p>You can see a list of the event categories for a given SourceType by using the <b>DescribeEventCategories</b> action.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('ModifyEventSubscription'), Version: v.literal('2014-10-31') }),
    ),
  getActionModifyGlobalCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyGlobalCluster',
      description:
        'Modify a setting for an Amazon Neptune global cluster. You can change one or more database configuration parameters by specifying these parameters and their new values in the request.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        GlobalClusterIdentifier: v.pipe(
          v.string(),
          v.regex(/[A-Za-z][0-9A-Za-z-:._]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        NewGlobalClusterIdentifier: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z][0-9A-Za-z-:._]*/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
        ),
        DeletionProtection: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        EngineVersion: v.optional(v.string()),
        AllowMajorVersionUpgrade: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('ModifyGlobalCluster'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionModifyGlobalCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyGlobalCluster',
      description:
        'Modify a setting for an Amazon Neptune global cluster. You can change one or more database configuration parameters by specifying these parameters and their new values in the request.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('ModifyGlobalCluster'), Version: v.literal('2014-10-31') }),
    ),
  getActionPromoteReadReplicaDBCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=PromoteReadReplicaDBCluster',
      description: 'Not supported.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBClusterIdentifier: v.string(),
        Action: v.literal('PromoteReadReplicaDBCluster'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionPromoteReadReplicaDBCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=PromoteReadReplicaDBCluster',
      description: 'Not supported.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('PromoteReadReplicaDBCluster'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  getActionRebootDBInstance: oc
    .route({
      method: 'GET',
      path: '/#Action=RebootDBInstance',
      description:
        '<p>You might need to reboot your DB instance, usually for maintenance reasons. For example, if you make certain modifications, or if you change the DB parameter group associated with the DB instance, you must reboot the instance for the changes to take effect.</p> <p>Rebooting a DB instance restarts the database engine service. Rebooting a DB instance results in a momentary outage, during which the DB instance status is set to rebooting.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBInstanceIdentifier: v.string(),
        ForceFailover: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('RebootDBInstance'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionRebootDBInstance: oc
    .route({
      method: 'POST',
      path: '/#Action=RebootDBInstance',
      description:
        '<p>You might need to reboot your DB instance, usually for maintenance reasons. For example, if you make certain modifications, or if you change the DB parameter group associated with the DB instance, you must reboot the instance for the changes to take effect.</p> <p>Rebooting a DB instance restarts the database engine service. Rebooting a DB instance results in a momentary outage, during which the DB instance status is set to rebooting.</p>',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('RebootDBInstance'), Version: v.literal('2014-10-31') })),
  getActionRemoveFromGlobalCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=RemoveFromGlobalCluster',
      description:
        'Detaches a Neptune DB cluster from a Neptune global database. A secondary cluster becomes a normal standalone cluster with read-write capability instead of being read-only, and no longer receives data from a the primary cluster.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        GlobalClusterIdentifier: v.pipe(
          v.string(),
          v.regex(/[A-Za-z][0-9A-Za-z-:._]*/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        DbClusterIdentifier: v.string(),
        Action: v.literal('RemoveFromGlobalCluster'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionRemoveFromGlobalCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=RemoveFromGlobalCluster',
      description:
        'Detaches a Neptune DB cluster from a Neptune global database. A secondary cluster becomes a normal standalone cluster with read-write capability instead of being read-only, and no longer receives data from a the primary cluster.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('RemoveFromGlobalCluster'), Version: v.literal('2014-10-31') }),
    ),
  getActionRemoveRoleFromDBCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=RemoveRoleFromDBCluster',
      description: 'Disassociates an Identity and Access Management (IAM) role from a DB cluster.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBClusterIdentifier: v.string(),
        RoleArn: v.string(),
        FeatureName: v.optional(v.string()),
        Action: v.literal('RemoveRoleFromDBCluster'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionRemoveRoleFromDBCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=RemoveRoleFromDBCluster',
      description: 'Disassociates an Identity and Access Management (IAM) role from a DB cluster.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('RemoveRoleFromDBCluster'), Version: v.literal('2014-10-31') }),
    ),
  getActionRemoveSourceIdentifierFromSubscription: oc
    .route({
      method: 'GET',
      path: '/#Action=RemoveSourceIdentifierFromSubscription',
      description: 'Removes a source identifier from an existing event notification subscription.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        SubscriptionName: v.string(),
        SourceIdentifier: v.string(),
        Action: v.literal('RemoveSourceIdentifierFromSubscription'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionRemoveSourceIdentifierFromSubscription: oc
    .route({
      method: 'POST',
      path: '/#Action=RemoveSourceIdentifierFromSubscription',
      description: 'Removes a source identifier from an existing event notification subscription.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('RemoveSourceIdentifierFromSubscription'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  getActionRemoveTagsFromResource: oc
    .route({
      method: 'GET',
      path: '/#Action=RemoveTagsFromResource',
      description: 'Removes metadata tags from an Amazon Neptune resource.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceName: v.string(),
        TagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StringSchema),
        ),
        Action: v.literal('RemoveTagsFromResource'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionRemoveTagsFromResource: oc
    .route({
      method: 'POST',
      path: '/#Action=RemoveTagsFromResource',
      description: 'Removes metadata tags from an Amazon Neptune resource.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('RemoveTagsFromResource'), Version: v.literal('2014-10-31') }),
    ),
  getActionResetDBClusterParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=ResetDBClusterParameterGroup',
      description:
        '<p> Modifies the parameters of a DB cluster parameter group to the default value. To reset specific parameters submit a list of the following: <code>ParameterName</code> and <code>ApplyMethod</code>. To reset the entire DB cluster parameter group, specify the <code>DBClusterParameterGroupName</code> and <code>ResetAllParameters</code> parameters.</p> <p> When resetting the entire group, dynamic parameters are updated immediately and static parameters are set to <code>pending-reboot</code> to take effect on the next DB instance restart or <a>RebootDBInstance</a> request. You must call <a>RebootDBInstance</a> for every DB instance in your DB cluster that you want the updated static parameter to apply to.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBClusterParameterGroupName: v.string(),
        ResetAllParameters: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Parameters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([ParameterSchema, v.any()])),
          ),
        ),
        Action: v.literal('ResetDBClusterParameterGroup'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionResetDBClusterParameterGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=ResetDBClusterParameterGroup',
      description:
        '<p> Modifies the parameters of a DB cluster parameter group to the default value. To reset specific parameters submit a list of the following: <code>ParameterName</code> and <code>ApplyMethod</code>. To reset the entire DB cluster parameter group, specify the <code>DBClusterParameterGroupName</code> and <code>ResetAllParameters</code> parameters.</p> <p> When resetting the entire group, dynamic parameters are updated immediately and static parameters are set to <code>pending-reboot</code> to take effect on the next DB instance restart or <a>RebootDBInstance</a> request. You must call <a>RebootDBInstance</a> for every DB instance in your DB cluster that you want the updated static parameter to apply to.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('ResetDBClusterParameterGroup'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  getActionResetDBParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=ResetDBParameterGroup',
      description:
        'Modifies the parameters of a DB parameter group to the engine/system default value. To reset specific parameters, provide a list of the following: <code>ParameterName</code> and <code>ApplyMethod</code>. To reset the entire DB parameter group, specify the <code>DBParameterGroup</code> name and <code>ResetAllParameters</code> parameters. When resetting the entire group, dynamic parameters are updated immediately and static parameters are set to <code>pending-reboot</code> to take effect on the next DB instance restart or <code>RebootDBInstance</code> request.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBParameterGroupName: v.string(),
        ResetAllParameters: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Parameters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([ParameterSchema, v.any()])),
          ),
        ),
        Action: v.literal('ResetDBParameterGroup'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionResetDBParameterGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=ResetDBParameterGroup',
      description:
        'Modifies the parameters of a DB parameter group to the engine/system default value. To reset specific parameters, provide a list of the following: <code>ParameterName</code> and <code>ApplyMethod</code>. To reset the entire DB parameter group, specify the <code>DBParameterGroup</code> name and <code>ResetAllParameters</code> parameters. When resetting the entire group, dynamic parameters are updated immediately and static parameters are set to <code>pending-reboot</code> to take effect on the next DB instance restart or <code>RebootDBInstance</code> request.',
      successDescription: 'Success',
    })
    .input(
      v.object({ Action: v.literal('ResetDBParameterGroup'), Version: v.literal('2014-10-31') }),
    ),
  getActionRestoreDBClusterFromSnapshot: oc
    .route({
      method: 'GET',
      path: '/#Action=RestoreDBClusterFromSnapshot',
      description:
        '<p>Creates a new DB cluster from a DB snapshot or DB cluster snapshot.</p> <p>If a DB snapshot is specified, the target DB cluster is created from the source DB snapshot with a default configuration and default security group.</p> <p>If a DB cluster snapshot is specified, the target DB cluster is created from the source DB cluster restore point with the same configuration as the original source DB cluster, except that the new DB cluster is created with the default security group.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AvailabilityZones: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        DBClusterIdentifier: v.string(),
        SnapshotIdentifier: v.string(),
        Engine: v.string(),
        EngineVersion: v.optional(v.string()),
        Port: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        DBSubnetGroupName: v.optional(v.string()),
        DatabaseName: v.optional(v.string()),
        OptionGroupName: v.optional(v.string()),
        VpcSecurityGroupIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([TagSchema, v.any()])),
          ),
        ),
        KmsKeyId: v.optional(v.string()),
        EnableIAMDatabaseAuthentication: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        EnableCloudwatchLogsExports: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StringSchema),
          ),
        ),
        DBClusterParameterGroupName: v.optional(v.string()),
        DeletionProtection: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        CopyTagsToSnapshot: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ServerlessV2ScalingConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                MinCapacity: v.intersect([
                  DoubleOptionalSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The minimum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 8, 8.5, 9, and so on.',
                    ),
                  ),
                ]),
                MaxCapacity: v.intersect([
                  DoubleOptionalSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The maximum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 40, 40.5, 41, and so on.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>Contains the scaling configuration of a Neptune Serverless DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-using.html">Using Amazon Neptune Serverless</a> in the <i>Amazon Neptune User Guide</i>.</p>',
            ),
          ),
        ),
        Action: v.literal('RestoreDBClusterFromSnapshot'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionRestoreDBClusterFromSnapshot: oc
    .route({
      method: 'POST',
      path: '/#Action=RestoreDBClusterFromSnapshot',
      description:
        '<p>Creates a new DB cluster from a DB snapshot or DB cluster snapshot.</p> <p>If a DB snapshot is specified, the target DB cluster is created from the source DB snapshot with a default configuration and default security group.</p> <p>If a DB cluster snapshot is specified, the target DB cluster is created from the source DB cluster restore point with the same configuration as the original source DB cluster, except that the new DB cluster is created with the default security group.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('RestoreDBClusterFromSnapshot'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  getActionRestoreDBClusterToPointInTime: oc
    .route({
      method: 'GET',
      path: '/#Action=RestoreDBClusterToPointInTime',
      description:
        '<p>Restores a DB cluster to an arbitrary point in time. Users can restore to any point in time before <code>LatestRestorableTime</code> for up to <code>BackupRetentionPeriod</code> days. The target DB cluster is created from the source DB cluster with the same configuration as the original DB cluster, except that the new DB cluster is created with the default DB security group.</p> <note> <p>This action only restores the DB cluster, not the DB instances for that DB cluster. You must invoke the <a>CreateDBInstance</a> action to create DB instances for the restored DB cluster, specifying the identifier of the restored DB cluster in <code>DBClusterIdentifier</code>. You can create DB instances only after the <code>RestoreDBClusterToPointInTime</code> action has completed and the DB cluster is available.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBClusterIdentifier: v.string(),
        RestoreType: v.optional(v.string()),
        SourceDBClusterIdentifier: v.string(),
        RestoreToTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        UseLatestRestorableTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Port: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        DBSubnetGroupName: v.optional(v.string()),
        OptionGroupName: v.optional(v.string()),
        VpcSecurityGroupIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([TagSchema, v.any()])),
          ),
        ),
        KmsKeyId: v.optional(v.string()),
        EnableIAMDatabaseAuthentication: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        EnableCloudwatchLogsExports: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(StringSchema),
          ),
        ),
        DBClusterParameterGroupName: v.optional(v.string()),
        DeletionProtection: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ServerlessV2ScalingConfiguration: v.optional(
          v.pipe(
            v.partial(
              v.object({
                MinCapacity: v.intersect([
                  DoubleOptionalSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The minimum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 8, 8.5, 9, and so on.',
                    ),
                  ),
                ]),
                MaxCapacity: v.intersect([
                  DoubleOptionalSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The maximum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 40, 40.5, 41, and so on.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>Contains the scaling configuration of a Neptune Serverless DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-using.html">Using Amazon Neptune Serverless</a> in the <i>Amazon Neptune User Guide</i>.</p>',
            ),
          ),
        ),
        Action: v.literal('RestoreDBClusterToPointInTime'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionRestoreDBClusterToPointInTime: oc
    .route({
      method: 'POST',
      path: '/#Action=RestoreDBClusterToPointInTime',
      description:
        '<p>Restores a DB cluster to an arbitrary point in time. Users can restore to any point in time before <code>LatestRestorableTime</code> for up to <code>BackupRetentionPeriod</code> days. The target DB cluster is created from the source DB cluster with the same configuration as the original DB cluster, except that the new DB cluster is created with the default DB security group.</p> <note> <p>This action only restores the DB cluster, not the DB instances for that DB cluster. You must invoke the <a>CreateDBInstance</a> action to create DB instances for the restored DB cluster, specifying the identifier of the restored DB cluster in <code>DBClusterIdentifier</code>. You can create DB instances only after the <code>RestoreDBClusterToPointInTime</code> action has completed and the DB cluster is available.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        Action: v.literal('RestoreDBClusterToPointInTime'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  getActionStartDBCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=StartDBCluster',
      description:
        'Starts an Amazon Neptune DB cluster that was stopped using the Amazon console, the Amazon CLI stop-db-cluster command, or the StopDBCluster API.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBClusterIdentifier: v.string(),
        Action: v.literal('StartDBCluster'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionStartDBCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=StartDBCluster',
      description:
        'Starts an Amazon Neptune DB cluster that was stopped using the Amazon console, the Amazon CLI stop-db-cluster command, or the StopDBCluster API.',
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('StartDBCluster'), Version: v.literal('2014-10-31') })),
  getActionStopDBCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=StopDBCluster',
      description:
        "<p>Stops an Amazon Neptune DB cluster. When you stop a DB cluster, Neptune retains the DB cluster's metadata, including its endpoints and DB parameter groups.</p> <p>Neptune also retains the transaction logs so you can do a point-in-time restore if necessary.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        DBClusterIdentifier: v.string(),
        Action: v.literal('StopDBCluster'),
        Version: v.literal('2014-10-31'),
      }),
    ),
  postActionStopDBCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=StopDBCluster',
      description:
        "<p>Stops an Amazon Neptune DB cluster. When you stop a DB cluster, Neptune retains the DB cluster's metadata, including its endpoints and DB parameter groups.</p> <p>Neptune also retains the transaction logs so you can do a point-in-time restore if necessary.</p>",
      successDescription: 'Success',
    })
    .input(v.object({ Action: v.literal('StopDBCluster'), Version: v.literal('2014-10-31') })),
}
