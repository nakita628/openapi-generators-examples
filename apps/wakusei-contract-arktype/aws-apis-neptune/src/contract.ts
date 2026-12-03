import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        DBClusterIdentifier: type('string'),
        RoleArn: type('string'),
        'FeatureName?': type('string'),
        Action: type("'AddRoleToDBCluster'"),
        Version: type("'2014-10-31'"),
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
    .input(type({ Action: type("'AddRoleToDBCluster'"), Version: type("'2014-10-31'") })),
  getActionAddSourceIdentifierToSubscription: oc
    .route({
      method: 'GET',
      path: '/#Action=AddSourceIdentifierToSubscription',
      description: 'Adds a source identifier to an existing event notification subscription.',
      successDescription: 'Success',
    })
    .input(
      type({
        SubscriptionName: type('string'),
        SourceIdentifier: type('string'),
        Action: type("'AddSourceIdentifierToSubscription'"),
        Version: type("'2014-10-31'"),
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
      type({ Action: type("'AddSourceIdentifierToSubscription'"), Version: type("'2014-10-31'") }),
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
      type({
        ResourceName: type('string'),
        Tags: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        Action: type("'AddTagsToResource'"),
        Version: type("'2014-10-31'"),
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
    .input(type({ Action: type("'AddTagsToResource'"), Version: type("'2014-10-31'") })),
  getActionApplyPendingMaintenanceAction: oc
    .route({
      method: 'GET',
      path: '/#Action=ApplyPendingMaintenanceAction',
      description:
        'Applies a pending maintenance action to a resource (for example, to a DB instance).',
      successDescription: 'Success',
    })
    .input(
      type({
        ResourceIdentifier: type('string'),
        ApplyAction: type('string'),
        OptInType: type('string'),
        Action: type("'ApplyPendingMaintenanceAction'"),
        Version: type("'2014-10-31'"),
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
      type({ Action: type("'ApplyPendingMaintenanceAction'"), Version: type("'2014-10-31'") }),
    ),
  getActionCopyDBClusterParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CopyDBClusterParameterGroup',
      description: 'Copies the specified DB cluster parameter group.',
      successDescription: 'Success',
    })
    .input(
      type({
        SourceDBClusterParameterGroupIdentifier: type('string'),
        TargetDBClusterParameterGroupIdentifier: type('string'),
        TargetDBClusterParameterGroupDescription: type('string'),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        Action: type("'CopyDBClusterParameterGroup'"),
        Version: type("'2014-10-31'"),
      }),
    ),
  postActionCopyDBClusterParameterGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=CopyDBClusterParameterGroup',
      description: 'Copies the specified DB cluster parameter group.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'CopyDBClusterParameterGroup'"), Version: type("'2014-10-31'") })),
  getActionCopyDBClusterSnapshot: oc
    .route({
      method: 'GET',
      path: '/#Action=CopyDBClusterSnapshot',
      description:
        '<p>Copies a snapshot of a DB cluster.</p> <p>To copy a DB cluster snapshot from a shared manual DB cluster snapshot, <code>SourceDBClusterSnapshotIdentifier</code> must be the Amazon Resource Name (ARN) of the shared DB cluster snapshot.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        SourceDBClusterSnapshotIdentifier: type('string'),
        TargetDBClusterSnapshotIdentifier: type('string'),
        'KmsKeyId?': type('string'),
        'PreSignedUrl?': type('string'),
        'CopyTags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        Action: type("'CopyDBClusterSnapshot'"),
        Version: type("'2014-10-31'"),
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
    .input(type({ Action: type("'CopyDBClusterSnapshot'"), Version: type("'2014-10-31'") })),
  getActionCopyDBParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CopyDBParameterGroup',
      description: 'Copies the specified DB parameter group.',
      successDescription: 'Success',
    })
    .input(
      type({
        SourceDBParameterGroupIdentifier: type('string'),
        TargetDBParameterGroupIdentifier: type('string'),
        TargetDBParameterGroupDescription: type('string'),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        Action: type("'CopyDBParameterGroup'"),
        Version: type("'2014-10-31'"),
      }),
    ),
  postActionCopyDBParameterGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=CopyDBParameterGroup',
      description: 'Copies the specified DB parameter group.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'CopyDBParameterGroup'"), Version: type("'2014-10-31'") })),
  getActionCreateDBCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateDBCluster',
      description:
        '<p>Creates a new Amazon Neptune DB cluster.</p> <p>You can use the <code>ReplicationSourceIdentifier</code> parameter to create the DB cluster as a Read Replica of another DB cluster or Amazon Neptune DB instance.</p> <p>Note that when you create a new cluster using <code>CreateDBCluster</code> directly, deletion protection is disabled by default (when you create a new production cluster in the console, deletion protection is enabled by default). You can only delete a DB cluster if its <code>DeletionProtection</code> field is set to <code>false</code>.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        'AvailabilityZones?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'BackupRetentionPeriod?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'CharacterSetName?': type('string'),
        'CopyTagsToSnapshot?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'DatabaseName?': type('string'),
        DBClusterIdentifier: type('string'),
        'DBClusterParameterGroupName?': type('string'),
        'VpcSecurityGroupIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'DBSubnetGroupName?': type('string'),
        Engine: type('string'),
        'EngineVersion?': type('string'),
        'Port?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'MasterUsername?': type('string'),
        'MasterUserPassword?': type('string'),
        'OptionGroupName?': type('string'),
        'PreferredBackupWindow?': type('string'),
        'PreferredMaintenanceWindow?': type('string'),
        'ReplicationSourceIdentifier?': type('string'),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        'StorageEncrypted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'KmsKeyId?': type('string'),
        'PreSignedUrl?': type('string'),
        'EnableIAMDatabaseAuthentication?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'EnableCloudwatchLogsExports?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
        ),
        'DeletionProtection?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'ServerlessV2ScalingConfiguration?': type({
          'MinCapacity?': type(DoubleOptionalSchema).and(
            type('unknown').describe(
              'The minimum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 8, 8.5, 9, and so on.',
            ),
          ),
          'MaxCapacity?': type(DoubleOptionalSchema).and(
            type('unknown').describe(
              'The maximum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 40, 40.5, 41, and so on.',
            ),
          ),
        }).describe(
          '<p>Contains the scaling configuration of a Neptune Serverless DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-using.html">Using Amazon Neptune Serverless</a> in the <i>Amazon Neptune User Guide</i>.</p>',
        ),
        'GlobalClusterIdentifier?': type('string')
          .and(/[A-Za-z][0-9A-Za-z-:._]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        Action: type("'CreateDBCluster'"),
        Version: type("'2014-10-31'"),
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
    .input(type({ Action: type("'CreateDBCluster'"), Version: type("'2014-10-31'") })),
  getActionCreateDBClusterEndpoint: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateDBClusterEndpoint',
      description:
        'Creates a new custom endpoint and associates it with an Amazon Neptune DB cluster.',
      successDescription: 'Success',
    })
    .input(
      type({
        DBClusterIdentifier: type('string'),
        DBClusterEndpointIdentifier: type('string'),
        EndpointType: type('string'),
        'StaticMembers?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
        ),
        'ExcludedMembers?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
        ),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        Action: type("'CreateDBClusterEndpoint'"),
        Version: type("'2014-10-31'"),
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
    .input(type({ Action: type("'CreateDBClusterEndpoint'"), Version: type("'2014-10-31'") })),
  getActionCreateDBClusterParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateDBClusterParameterGroup',
      description:
        '<p>Creates a new DB cluster parameter group.</p> <p>Parameters in a DB cluster parameter group apply to all of the instances in a DB cluster.</p> <p> A DB cluster parameter group is initially created with the default parameters for the database engine used by instances in the DB cluster. To provide custom values for any of the parameters, you must modify the group after creating it using <a>ModifyDBClusterParameterGroup</a>. Once you\'ve created a DB cluster parameter group, you need to associate it with your DB cluster using <a>ModifyDBCluster</a>. When you associate a new DB cluster parameter group with a running DB cluster, you need to reboot the DB instances in the DB cluster without failover for the new DB cluster parameter group and associated settings to take effect.</p> <important> <p>After you create a DB cluster parameter group, you should wait at least 5 minutes before creating your first DB cluster that uses that DB cluster parameter group as the default parameter group. This allows Amazon Neptune to fully complete the create action before the DB cluster parameter group is used as the default for a new DB cluster. This is especially important for parameters that are critical when creating the default database for a DB cluster, such as the character set for the default database defined by the <code>character_set_database</code> parameter. You can use the <i>Parameter Groups</i> option of the <a href="https://console.aws.amazon.com/rds/">Amazon Neptune console</a> or the <a>DescribeDBClusterParameters</a> command to verify that your DB cluster parameter group has been created or modified.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      type({
        DBClusterParameterGroupName: type('string'),
        DBParameterGroupFamily: type('string'),
        Description: type('string'),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        Action: type("'CreateDBClusterParameterGroup'"),
        Version: type("'2014-10-31'"),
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
      type({ Action: type("'CreateDBClusterParameterGroup'"), Version: type("'2014-10-31'") }),
    ),
  getActionCreateDBClusterSnapshot: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateDBClusterSnapshot',
      description: 'Creates a snapshot of a DB cluster.',
      successDescription: 'Success',
    })
    .input(
      type({
        DBClusterSnapshotIdentifier: type('string'),
        DBClusterIdentifier: type('string'),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        Action: type("'CreateDBClusterSnapshot'"),
        Version: type("'2014-10-31'"),
      }),
    ),
  postActionCreateDBClusterSnapshot: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateDBClusterSnapshot',
      description: 'Creates a snapshot of a DB cluster.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'CreateDBClusterSnapshot'"), Version: type("'2014-10-31'") })),
  getActionCreateDBInstance: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateDBInstance',
      description: 'Creates a new DB instance.',
      successDescription: 'Success',
    })
    .input(
      type({
        'DBName?': type('string'),
        DBInstanceIdentifier: type('string'),
        'AllocatedStorage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        DBInstanceClass: type('string'),
        Engine: type('string'),
        'MasterUsername?': type('string'),
        'MasterUserPassword?': type('string'),
        'DBSecurityGroups?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'VpcSecurityGroupIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'AvailabilityZone?': type('string'),
        'DBSubnetGroupName?': type('string'),
        'PreferredMaintenanceWindow?': type('string'),
        'DBParameterGroupName?': type('string'),
        'BackupRetentionPeriod?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'PreferredBackupWindow?': type('string'),
        'Port?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'MultiAZ?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'EngineVersion?': type('string'),
        'AutoMinorVersionUpgrade?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'LicenseModel?': type('string'),
        'Iops?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'OptionGroupName?': type('string'),
        'CharacterSetName?': type('string'),
        'PubliclyAccessible?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        DBClusterIdentifier: type('string'),
        'StorageType?': type('string'),
        'TdeCredentialArn?': type('string'),
        'TdeCredentialPassword?': type('string'),
        'StorageEncrypted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'KmsKeyId?': type('string'),
        'Domain?': type('string'),
        'CopyTagsToSnapshot?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'MonitoringInterval?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'MonitoringRoleArn?': type('string'),
        'DomainIAMRoleName?': type('string'),
        'PromotionTier?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Timezone?': type('string'),
        'EnableIAMDatabaseAuthentication?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'EnablePerformanceInsights?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'PerformanceInsightsKMSKeyId?': type('string'),
        'EnableCloudwatchLogsExports?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
        ),
        'DeletionProtection?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        Action: type("'CreateDBInstance'"),
        Version: type("'2014-10-31'"),
      }),
    ),
  postActionCreateDBInstance: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateDBInstance',
      description: 'Creates a new DB instance.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'CreateDBInstance'"), Version: type("'2014-10-31'") })),
  getActionCreateDBParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateDBParameterGroup',
      description:
        "<p>Creates a new DB parameter group.</p> <p>A DB parameter group is initially created with the default parameters for the database engine used by the DB instance. To provide custom values for any of the parameters, you must modify the group after creating it using <i>ModifyDBParameterGroup</i>. Once you've created a DB parameter group, you need to associate it with your DB instance using <i>ModifyDBInstance</i>. When you associate a new DB parameter group with a running DB instance, you need to reboot the DB instance without failover for the new DB parameter group and associated settings to take effect.</p> <important> <p>After you create a DB parameter group, you should wait at least 5 minutes before creating your first DB instance that uses that DB parameter group as the default parameter group. This allows Amazon Neptune to fully complete the create action before the parameter group is used as the default for a new DB instance. This is especially important for parameters that are critical when creating the default database for a DB instance, such as the character set for the default database defined by the <code>character_set_database</code> parameter. You can use the <i>Parameter Groups</i> option of the Amazon Neptune console or the <i>DescribeDBParameters</i> command to verify that your DB parameter group has been created or modified.</p> </important>",
      successDescription: 'Success',
    })
    .input(
      type({
        DBParameterGroupName: type('string'),
        DBParameterGroupFamily: type('string'),
        Description: type('string'),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        Action: type("'CreateDBParameterGroup'"),
        Version: type("'2014-10-31'"),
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
    .input(type({ Action: type("'CreateDBParameterGroup'"), Version: type("'2014-10-31'") })),
  getActionCreateDBSubnetGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateDBSubnetGroup',
      description:
        'Creates a new DB subnet group. DB subnet groups must contain at least one subnet in at least two AZs in the Amazon Region.',
      successDescription: 'Success',
    })
    .input(
      type({
        DBSubnetGroupName: type('string'),
        DBSubnetGroupDescription: type('string'),
        SubnetIds: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        Action: type("'CreateDBSubnetGroup'"),
        Version: type("'2014-10-31'"),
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
    .input(type({ Action: type("'CreateDBSubnetGroup'"), Version: type("'2014-10-31'") })),
  getActionCreateEventSubscription: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateEventSubscription',
      description:
        '<p>Creates an event notification subscription. This action requires a topic ARN (Amazon Resource Name) created by either the Neptune console, the SNS console, or the SNS API. To obtain an ARN with SNS, you must create a topic in Amazon SNS and subscribe to the topic. The ARN is displayed in the SNS console.</p> <p>You can specify the type of source (SourceType) you want to be notified of, provide a list of Neptune sources (SourceIds) that triggers the events, and provide a list of event categories (EventCategories) for events you want to be notified of. For example, you can specify SourceType = db-instance, SourceIds = mydbinstance1, mydbinstance2 and EventCategories = Availability, Backup.</p> <p>If you specify both the SourceType and SourceIds, such as SourceType = db-instance and SourceIdentifier = myDBInstance1, you are notified of all the db-instance events for the specified source. If you specify a SourceType but do not specify a SourceIdentifier, you receive notice of the events for that source type for all your Neptune sources. If you do not specify either the SourceType nor the SourceIdentifier, you are notified of events generated from all Neptune sources belonging to your customer account.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        SubscriptionName: type('string'),
        SnsTopicArn: type('string'),
        'SourceType?': type('string'),
        'EventCategories?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'SourceIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'Enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        Action: type("'CreateEventSubscription'"),
        Version: type("'2014-10-31'"),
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
    .input(type({ Action: type("'CreateEventSubscription'"), Version: type("'2014-10-31'") })),
  getActionCreateGlobalCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateGlobalCluster',
      description:
        '<p>Creates a Neptune global database spread across multiple Amazon Regions. The global database contains a single primary cluster with read-write capability, and read-only secondary clusters that receive data from the primary cluster through high-speed replication performed by the Neptune storage subsystem.</p> <p>You can create a global database that is initially empty, and then add a primary cluster and secondary clusters to it, or you can specify an existing Neptune cluster during the create operation to become the primary cluster of the global database.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        GlobalClusterIdentifier: type('string')
          .and(/[A-Za-z][0-9A-Za-z-:._]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'SourceDBClusterIdentifier?': type('string'),
        'Engine?': type('string'),
        'EngineVersion?': type('string'),
        'DeletionProtection?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'StorageEncrypted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: type("'CreateGlobalCluster'"),
        Version: type("'2014-10-31'"),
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
    .input(type({ Action: type("'CreateGlobalCluster'"), Version: type("'2014-10-31'") })),
  getActionDeleteDBCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteDBCluster',
      description:
        "<p>The DeleteDBCluster action deletes a previously provisioned DB cluster. When you delete a DB cluster, all automated backups for that DB cluster are deleted and can't be recovered. Manual DB cluster snapshots of the specified DB cluster are not deleted.</p> <p>Note that the DB Cluster cannot be deleted if deletion protection is enabled. To delete it, you must first set its <code>DeletionProtection</code> field to <code>False</code>.</p>",
      successDescription: 'Success',
    })
    .input(
      type({
        DBClusterIdentifier: type('string'),
        'SkipFinalSnapshot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'FinalDBSnapshotIdentifier?': type('string'),
        Action: type("'DeleteDBCluster'"),
        Version: type("'2014-10-31'"),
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
    .input(type({ Action: type("'DeleteDBCluster'"), Version: type("'2014-10-31'") })),
  getActionDeleteDBClusterEndpoint: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteDBClusterEndpoint',
      description: 'Deletes a custom endpoint and removes it from an Amazon Neptune DB cluster.',
      successDescription: 'Success',
    })
    .input(
      type({
        DBClusterEndpointIdentifier: type('string'),
        Action: type("'DeleteDBClusterEndpoint'"),
        Version: type("'2014-10-31'"),
      }),
    ),
  postActionDeleteDBClusterEndpoint: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteDBClusterEndpoint',
      description: 'Deletes a custom endpoint and removes it from an Amazon Neptune DB cluster.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'DeleteDBClusterEndpoint'"), Version: type("'2014-10-31'") })),
  getActionDeleteDBClusterParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteDBClusterParameterGroup',
      description:
        "Deletes a specified DB cluster parameter group. The DB cluster parameter group to be deleted can't be associated with any DB clusters.",
      successDescription: 'Success',
    })
    .input(
      type({
        DBClusterParameterGroupName: type('string'),
        Action: type("'DeleteDBClusterParameterGroup'"),
        Version: type("'2014-10-31'"),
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
      type({ Action: type("'DeleteDBClusterParameterGroup'"), Version: type("'2014-10-31'") }),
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
      type({
        DBClusterSnapshotIdentifier: type('string'),
        Action: type("'DeleteDBClusterSnapshot'"),
        Version: type("'2014-10-31'"),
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
    .input(type({ Action: type("'DeleteDBClusterSnapshot'"), Version: type("'2014-10-31'") })),
  getActionDeleteDBInstance: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteDBInstance',
      description:
        "<p>The DeleteDBInstance action deletes a previously provisioned DB instance. When you delete a DB instance, all automated backups for that instance are deleted and can't be recovered. Manual DB snapshots of the DB instance to be deleted by <code>DeleteDBInstance</code> are not deleted.</p> <p> If you request a final DB snapshot the status of the Amazon Neptune DB instance is <code>deleting</code> until the DB snapshot is created. The API action <code>DescribeDBInstance</code> is used to monitor the status of this operation. The action can't be canceled or reverted once submitted.</p> <p>Note that when a DB instance is in a failure state and has a status of <code>failed</code>, <code>incompatible-restore</code>, or <code>incompatible-network</code>, you can only delete it when the <code>SkipFinalSnapshot</code> parameter is set to <code>true</code>.</p> <p>You can't delete a DB instance if it is the only instance in the DB cluster, or if it has deletion protection enabled.</p>",
      successDescription: 'Success',
    })
    .input(
      type({
        DBInstanceIdentifier: type('string'),
        'SkipFinalSnapshot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'FinalDBSnapshotIdentifier?': type('string'),
        Action: type("'DeleteDBInstance'"),
        Version: type("'2014-10-31'"),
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
    .input(type({ Action: type("'DeleteDBInstance'"), Version: type("'2014-10-31'") })),
  getActionDeleteDBParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteDBParameterGroup',
      description:
        "Deletes a specified DBParameterGroup. The DBParameterGroup to be deleted can't be associated with any DB instances.",
      successDescription: 'Success',
    })
    .input(
      type({
        DBParameterGroupName: type('string'),
        Action: type("'DeleteDBParameterGroup'"),
        Version: type("'2014-10-31'"),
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
    .input(type({ Action: type("'DeleteDBParameterGroup'"), Version: type("'2014-10-31'") })),
  getActionDeleteDBSubnetGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteDBSubnetGroup',
      description:
        '<p>Deletes a DB subnet group.</p> <note> <p>The specified database subnet group must not be associated with any DB instances.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      type({
        DBSubnetGroupName: type('string'),
        Action: type("'DeleteDBSubnetGroup'"),
        Version: type("'2014-10-31'"),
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
    .input(type({ Action: type("'DeleteDBSubnetGroup'"), Version: type("'2014-10-31'") })),
  getActionDeleteEventSubscription: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteEventSubscription',
      description: 'Deletes an event notification subscription.',
      successDescription: 'Success',
    })
    .input(
      type({
        SubscriptionName: type('string'),
        Action: type("'DeleteEventSubscription'"),
        Version: type("'2014-10-31'"),
      }),
    ),
  postActionDeleteEventSubscription: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteEventSubscription',
      description: 'Deletes an event notification subscription.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'DeleteEventSubscription'"), Version: type("'2014-10-31'") })),
  getActionDeleteGlobalCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteGlobalCluster',
      description:
        'Deletes a global database. The primary and all secondary clusters must already be detached or deleted first.',
      successDescription: 'Success',
    })
    .input(
      type({
        GlobalClusterIdentifier: type('string')
          .and(/[A-Za-z][0-9A-Za-z-:._]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        Action: type("'DeleteGlobalCluster'"),
        Version: type("'2014-10-31'"),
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
    .input(type({ Action: type("'DeleteGlobalCluster'"), Version: type("'2014-10-31'") })),
  getActionDescribeDBClusterEndpoints: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDBClusterEndpoints',
      description:
        '<p>Returns information about endpoints for an Amazon Neptune DB cluster.</p> <note> <p>This operation can also return information for Amazon RDS clusters and Amazon DocDB clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      type({
        'DBClusterIdentifier?': type('string'),
        'DBClusterEndpointIdentifier?': type('string'),
        'Filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(FilterSchema).and('unknown')).array(),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string'),
        Action: type("'DescribeDBClusterEndpoints'"),
        Version: type("'2014-10-31'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeDBClusterEndpoints'"),
        Version: type("'2014-10-31'"),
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
      type({
        'DBClusterParameterGroupName?': type('string'),
        'Filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(FilterSchema).and('unknown')).array(),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string'),
        Action: type("'DescribeDBClusterParameterGroups'"),
        Version: type("'2014-10-31'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeDBClusterParameterGroups'"),
        Version: type("'2014-10-31'"),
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
      type({
        DBClusterParameterGroupName: type('string'),
        'Source?': type('string'),
        'Filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(FilterSchema).and('unknown')).array(),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string'),
        Action: type("'DescribeDBClusterParameters'"),
        Version: type("'2014-10-31'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeDBClusterParameters'"),
        Version: type("'2014-10-31'"),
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
      type({
        DBClusterSnapshotIdentifier: type('string'),
        Action: type("'DescribeDBClusterSnapshotAttributes'"),
        Version: type("'2014-10-31'"),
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
      type({
        Action: type("'DescribeDBClusterSnapshotAttributes'"),
        Version: type("'2014-10-31'"),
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
      type({
        'DBClusterIdentifier?': type('string'),
        'DBClusterSnapshotIdentifier?': type('string'),
        'SnapshotType?': type('string'),
        'Filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(FilterSchema).and('unknown')).array(),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string'),
        'IncludeShared?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'IncludePublic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: type("'DescribeDBClusterSnapshots'"),
        Version: type("'2014-10-31'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeDBClusterSnapshots'"),
        Version: type("'2014-10-31'"),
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
      type({
        'DBClusterIdentifier?': type('string'),
        'Filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(FilterSchema).and('unknown')).array(),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string'),
        Action: type("'DescribeDBClusters'"),
        Version: type("'2014-10-31'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeDBClusters'"),
        Version: type("'2014-10-31'"),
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
      type({
        'Engine?': type('string'),
        'EngineVersion?': type('string'),
        'DBParameterGroupFamily?': type('string'),
        'Filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(FilterSchema).and('unknown')).array(),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string'),
        'DefaultOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ListSupportedCharacterSets?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'ListSupportedTimezones?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        Action: type("'DescribeDBEngineVersions'"),
        Version: type("'2014-10-31'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeDBEngineVersions'"),
        Version: type("'2014-10-31'"),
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
      type({
        'DBInstanceIdentifier?': type('string'),
        'Filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(FilterSchema).and('unknown')).array(),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string'),
        Action: type("'DescribeDBInstances'"),
        Version: type("'2014-10-31'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeDBInstances'"),
        Version: type("'2014-10-31'"),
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
      type({
        'DBParameterGroupName?': type('string'),
        'Filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(FilterSchema).and('unknown')).array(),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string'),
        Action: type("'DescribeDBParameterGroups'"),
        Version: type("'2014-10-31'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeDBParameterGroups'"),
        Version: type("'2014-10-31'"),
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
      type({
        DBParameterGroupName: type('string'),
        'Source?': type('string'),
        'Filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(FilterSchema).and('unknown')).array(),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string'),
        Action: type("'DescribeDBParameters'"),
        Version: type("'2014-10-31'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeDBParameters'"),
        Version: type("'2014-10-31'"),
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
      type({
        'DBSubnetGroupName?': type('string'),
        'Filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(FilterSchema).and('unknown')).array(),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string'),
        Action: type("'DescribeDBSubnetGroups'"),
        Version: type("'2014-10-31'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeDBSubnetGroups'"),
        Version: type("'2014-10-31'"),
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
      type({
        DBParameterGroupFamily: type('string'),
        'Filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(FilterSchema).and('unknown')).array(),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string'),
        Action: type("'DescribeEngineDefaultClusterParameters'"),
        Version: type("'2014-10-31'"),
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
      type({
        Action: type("'DescribeEngineDefaultClusterParameters'"),
        Version: type("'2014-10-31'"),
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
      type({
        DBParameterGroupFamily: type('string'),
        'Filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(FilterSchema).and('unknown')).array(),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string'),
        Action: type("'DescribeEngineDefaultParameters'"),
        Version: type("'2014-10-31'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeEngineDefaultParameters'"),
        Version: type("'2014-10-31'"),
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
      type({
        'SourceType?': type('string'),
        'Filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(FilterSchema).and('unknown')).array(),
        ),
        Action: type("'DescribeEventCategories'"),
        Version: type("'2014-10-31'"),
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
    .input(type({ Action: type("'DescribeEventCategories'"), Version: type("'2014-10-31'") })),
  getActionDescribeEventSubscriptions: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeEventSubscriptions',
      description:
        '<p>Lists all the subscription descriptions for a customer account. The description for a subscription includes SubscriptionName, SNSTopicARN, CustomerID, SourceType, SourceID, CreationTime, and Status.</p> <p>If you specify a SubscriptionName, lists the description for that subscription.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        'SubscriptionName?': type('string'),
        'Filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(FilterSchema).and('unknown')).array(),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string'),
        Action: type("'DescribeEventSubscriptions'"),
        Version: type("'2014-10-31'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeEventSubscriptions'"),
        Version: type("'2014-10-31'"),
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
      type({
        'SourceIdentifier?': type('string'),
        'SourceType?': type(
          "'db-instance' | 'db-parameter-group' | 'db-security-group' | 'db-snapshot' | 'db-cluster' | 'db-cluster-snapshot'",
        ),
        'StartTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'EndTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'Duration?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'EventCategories?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'Filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(FilterSchema).and('unknown')).array(),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string'),
        Action: type("'DescribeEvents'"),
        Version: type("'2014-10-31'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeEvents'"),
        Version: type("'2014-10-31'"),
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
      type({
        'GlobalClusterIdentifier?': type('string')
          .and(/[A-Za-z][0-9A-Za-z-:._]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string'),
        Action: type("'DescribeGlobalClusters'"),
        Version: type("'2014-10-31'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeGlobalClusters'"),
        Version: type("'2014-10-31'"),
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
      type({
        Engine: type('string'),
        'EngineVersion?': type('string'),
        'DBInstanceClass?': type('string'),
        'LicenseModel?': type('string'),
        'Vpc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'Filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(FilterSchema).and('unknown')).array(),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string'),
        Action: type("'DescribeOrderableDBInstanceOptions'"),
        Version: type("'2014-10-31'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeOrderableDBInstanceOptions'"),
        Version: type("'2014-10-31'"),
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
      type({
        'ResourceIdentifier?': type('string'),
        'Filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(FilterSchema).and('unknown')).array(),
        ),
        'Marker?': type('string'),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        Action: type("'DescribePendingMaintenanceActions'"),
        Version: type("'2014-10-31'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribePendingMaintenanceActions'"),
        Version: type("'2014-10-31'"),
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
      type({
        DBInstanceIdentifier: type('string'),
        Action: type("'DescribeValidDBInstanceModifications'"),
        Version: type("'2014-10-31'"),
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
      type({
        Action: type("'DescribeValidDBInstanceModifications'"),
        Version: type("'2014-10-31'"),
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
      type({
        'DBClusterIdentifier?': type('string'),
        'TargetDBInstanceIdentifier?': type('string'),
        Action: type("'FailoverDBCluster'"),
        Version: type("'2014-10-31'"),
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
    .input(type({ Action: type("'FailoverDBCluster'"), Version: type("'2014-10-31'") })),
  getActionFailoverGlobalCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=FailoverGlobalCluster',
      description:
        '<p>Initiates the failover process for a Neptune global database.</p> <p>A failover for a Neptune global database promotes one of secondary read-only DB clusters to be the primary DB cluster and demotes the primary DB cluster to being a secondary (read-only) DB cluster. In other words, the role of the current primary DB cluster and the selected target secondary DB cluster are switched. The selected secondary DB cluster assumes full read/write capabilities for the Neptune global database.</p> <note> <p>This action applies <b>only</b> to Neptune global databases. This action is only intended for use on healthy Neptune global databases with healthy Neptune DB clusters and no region-wide outages, to test disaster recovery scenarios or to reconfigure the global database topology.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      type({
        GlobalClusterIdentifier: type('string')
          .and(/[A-Za-z][0-9A-Za-z-:._]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        TargetDbClusterIdentifier: type('string'),
        Action: type("'FailoverGlobalCluster'"),
        Version: type("'2014-10-31'"),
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
    .input(type({ Action: type("'FailoverGlobalCluster'"), Version: type("'2014-10-31'") })),
  getActionListTagsForResource: oc
    .route({
      method: 'GET',
      path: '/#Action=ListTagsForResource',
      description: 'Lists all tags on an Amazon Neptune resource.',
      successDescription: 'Success',
    })
    .input(
      type({
        ResourceName: type('string'),
        'Filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(FilterSchema).and('unknown')).array(),
        ),
        Action: type("'ListTagsForResource'"),
        Version: type("'2014-10-31'"),
      }),
    ),
  postActionListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#Action=ListTagsForResource',
      description: 'Lists all tags on an Amazon Neptune resource.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'ListTagsForResource'"), Version: type("'2014-10-31'") })),
  getActionModifyDBCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyDBCluster',
      description:
        'Modify a setting for a DB cluster. You can change one or more database configuration parameters by specifying these parameters and the new values in the request.',
      successDescription: 'Success',
    })
    .input(
      type({
        DBClusterIdentifier: type('string'),
        'NewDBClusterIdentifier?': type('string'),
        'ApplyImmediately?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'BackupRetentionPeriod?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'DBClusterParameterGroupName?': type('string'),
        'VpcSecurityGroupIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'Port?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'MasterUserPassword?': type('string'),
        'OptionGroupName?': type('string'),
        'PreferredBackupWindow?': type('string'),
        'PreferredMaintenanceWindow?': type('string'),
        'EnableIAMDatabaseAuthentication?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'CloudwatchLogsExportConfiguration?': type({
          'EnableLogTypes?': type(LogTypeListSchema).and(
            type('unknown').describe('The list of log types to enable.'),
          ),
          'DisableLogTypes?': type(LogTypeListSchema).and(
            type('unknown').describe('The list of log types to disable.'),
          ),
        }).describe(
          '<p>The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs will be exported (or not exported) to CloudWatch Logs.</p>',
        ),
        'EngineVersion?': type('string'),
        'AllowMajorVersionUpgrade?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'DBInstanceParameterGroupName?': type('string'),
        'DeletionProtection?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'CopyTagsToSnapshot?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'ServerlessV2ScalingConfiguration?': type({
          'MinCapacity?': type(DoubleOptionalSchema).and(
            type('unknown').describe(
              'The minimum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 8, 8.5, 9, and so on.',
            ),
          ),
          'MaxCapacity?': type(DoubleOptionalSchema).and(
            type('unknown').describe(
              'The maximum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 40, 40.5, 41, and so on.',
            ),
          ),
        }).describe(
          '<p>Contains the scaling configuration of a Neptune Serverless DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-using.html">Using Amazon Neptune Serverless</a> in the <i>Amazon Neptune User Guide</i>.</p>',
        ),
        Action: type("'ModifyDBCluster'"),
        Version: type("'2014-10-31'"),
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
    .input(type({ Action: type("'ModifyDBCluster'"), Version: type("'2014-10-31'") })),
  getActionModifyDBClusterEndpoint: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyDBClusterEndpoint',
      description: 'Modifies the properties of an endpoint in an Amazon Neptune DB cluster.',
      successDescription: 'Success',
    })
    .input(
      type({
        DBClusterEndpointIdentifier: type('string'),
        'EndpointType?': type('string'),
        'StaticMembers?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
        ),
        'ExcludedMembers?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
        ),
        Action: type("'ModifyDBClusterEndpoint'"),
        Version: type("'2014-10-31'"),
      }),
    ),
  postActionModifyDBClusterEndpoint: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyDBClusterEndpoint',
      description: 'Modifies the properties of an endpoint in an Amazon Neptune DB cluster.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'ModifyDBClusterEndpoint'"), Version: type("'2014-10-31'") })),
  getActionModifyDBClusterParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyDBClusterParameterGroup',
      description:
        '<p> Modifies the parameters of a DB cluster parameter group. To modify more than one parameter, submit a list of the following: <code>ParameterName</code>, <code>ParameterValue</code>, and <code>ApplyMethod</code>. A maximum of 20 parameters can be modified in a single request.</p> <note> <p>Changes to dynamic parameters are applied immediately. Changes to static parameters require a reboot without failover to the DB cluster associated with the parameter group before the change can take effect.</p> </note> <important> <p>After you create a DB cluster parameter group, you should wait at least 5 minutes before creating your first DB cluster that uses that DB cluster parameter group as the default parameter group. This allows Amazon Neptune to fully complete the create action before the parameter group is used as the default for a new DB cluster. This is especially important for parameters that are critical when creating the default database for a DB cluster, such as the character set for the default database defined by the <code>character_set_database</code> parameter. You can use the <i>Parameter Groups</i> option of the Amazon Neptune console or the <a>DescribeDBClusterParameters</a> command to verify that your DB cluster parameter group has been created or modified.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      type({
        DBClusterParameterGroupName: type('string'),
        Parameters: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ParameterSchema).and('unknown')).array(),
        ),
        Action: type("'ModifyDBClusterParameterGroup'"),
        Version: type("'2014-10-31'"),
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
      type({ Action: type("'ModifyDBClusterParameterGroup'"), Version: type("'2014-10-31'") }),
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
      type({
        DBClusterSnapshotIdentifier: type('string'),
        AttributeName: type('string'),
        'ValuesToAdd?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'ValuesToRemove?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        Action: type("'ModifyDBClusterSnapshotAttribute'"),
        Version: type("'2014-10-31'"),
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
      type({ Action: type("'ModifyDBClusterSnapshotAttribute'"), Version: type("'2014-10-31'") }),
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
      type({
        DBInstanceIdentifier: type('string'),
        'AllocatedStorage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'DBInstanceClass?': type('string'),
        'DBSubnetGroupName?': type('string'),
        'DBSecurityGroups?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'VpcSecurityGroupIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'ApplyImmediately?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'MasterUserPassword?': type('string'),
        'DBParameterGroupName?': type('string'),
        'BackupRetentionPeriod?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'PreferredBackupWindow?': type('string'),
        'PreferredMaintenanceWindow?': type('string'),
        'MultiAZ?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'EngineVersion?': type('string'),
        'AllowMajorVersionUpgrade?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'AutoMinorVersionUpgrade?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'LicenseModel?': type('string'),
        'Iops?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'OptionGroupName?': type('string'),
        'NewDBInstanceIdentifier?': type('string'),
        'StorageType?': type('string'),
        'TdeCredentialArn?': type('string'),
        'TdeCredentialPassword?': type('string'),
        'CACertificateIdentifier?': type('string'),
        'Domain?': type('string'),
        'CopyTagsToSnapshot?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'MonitoringInterval?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'DBPortNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'PubliclyAccessible?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'MonitoringRoleArn?': type('string'),
        'DomainIAMRoleName?': type('string'),
        'PromotionTier?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'EnableIAMDatabaseAuthentication?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'EnablePerformanceInsights?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'PerformanceInsightsKMSKeyId?': type('string'),
        'CloudwatchLogsExportConfiguration?': type({
          'EnableLogTypes?': type(LogTypeListSchema).and(
            type('unknown').describe('The list of log types to enable.'),
          ),
          'DisableLogTypes?': type(LogTypeListSchema).and(
            type('unknown').describe('The list of log types to disable.'),
          ),
        }).describe(
          '<p>The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs will be exported (or not exported) to CloudWatch Logs.</p>',
        ),
        'DeletionProtection?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        Action: type("'ModifyDBInstance'"),
        Version: type("'2014-10-31'"),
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
    .input(type({ Action: type("'ModifyDBInstance'"), Version: type("'2014-10-31'") })),
  getActionModifyDBParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyDBParameterGroup',
      description:
        '<p>Modifies the parameters of a DB parameter group. To modify more than one parameter, submit a list of the following: <code>ParameterName</code>, <code>ParameterValue</code>, and <code>ApplyMethod</code>. A maximum of 20 parameters can be modified in a single request.</p> <note> <p>Changes to dynamic parameters are applied immediately. Changes to static parameters require a reboot without failover to the DB instance associated with the parameter group before the change can take effect.</p> </note> <important> <p>After you modify a DB parameter group, you should wait at least 5 minutes before creating your first DB instance that uses that DB parameter group as the default parameter group. This allows Amazon Neptune to fully complete the modify action before the parameter group is used as the default for a new DB instance. This is especially important for parameters that are critical when creating the default database for a DB instance, such as the character set for the default database defined by the <code>character_set_database</code> parameter. You can use the <i>Parameter Groups</i> option of the Amazon Neptune console or the <i>DescribeDBParameters</i> command to verify that your DB parameter group has been created or modified.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      type({
        DBParameterGroupName: type('string'),
        Parameters: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ParameterSchema).and('unknown')).array(),
        ),
        Action: type("'ModifyDBParameterGroup'"),
        Version: type("'2014-10-31'"),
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
    .input(type({ Action: type("'ModifyDBParameterGroup'"), Version: type("'2014-10-31'") })),
  getActionModifyDBSubnetGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyDBSubnetGroup',
      description:
        'Modifies an existing DB subnet group. DB subnet groups must contain at least one subnet in at least two AZs in the Amazon Region.',
      successDescription: 'Success',
    })
    .input(
      type({
        DBSubnetGroupName: type('string'),
        'DBSubnetGroupDescription?': type('string'),
        SubnetIds: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        Action: type("'ModifyDBSubnetGroup'"),
        Version: type("'2014-10-31'"),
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
    .input(type({ Action: type("'ModifyDBSubnetGroup'"), Version: type("'2014-10-31'") })),
  getActionModifyEventSubscription: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyEventSubscription',
      description:
        "<p>Modifies an existing event notification subscription. Note that you can't modify the source identifiers using this call; to change source identifiers for a subscription, use the <a>AddSourceIdentifierToSubscription</a> and <a>RemoveSourceIdentifierFromSubscription</a> calls.</p> <p>You can see a list of the event categories for a given SourceType by using the <b>DescribeEventCategories</b> action.</p>",
      successDescription: 'Success',
    })
    .input(
      type({
        SubscriptionName: type('string'),
        'SnsTopicArn?': type('string'),
        'SourceType?': type('string'),
        'EventCategories?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'Enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: type("'ModifyEventSubscription'"),
        Version: type("'2014-10-31'"),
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
    .input(type({ Action: type("'ModifyEventSubscription'"), Version: type("'2014-10-31'") })),
  getActionModifyGlobalCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyGlobalCluster',
      description:
        'Modify a setting for an Amazon Neptune global cluster. You can change one or more database configuration parameters by specifying these parameters and their new values in the request.',
      successDescription: 'Success',
    })
    .input(
      type({
        GlobalClusterIdentifier: type('string')
          .and(/[A-Za-z][0-9A-Za-z-:._]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'NewGlobalClusterIdentifier?': type('string')
          .and(/[A-Za-z][0-9A-Za-z-:._]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'DeletionProtection?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'EngineVersion?': type('string'),
        'AllowMajorVersionUpgrade?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        Action: type("'ModifyGlobalCluster'"),
        Version: type("'2014-10-31'"),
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
    .input(type({ Action: type("'ModifyGlobalCluster'"), Version: type("'2014-10-31'") })),
  getActionPromoteReadReplicaDBCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=PromoteReadReplicaDBCluster',
      description: 'Not supported.',
      successDescription: 'Success',
    })
    .input(
      type({
        DBClusterIdentifier: type('string'),
        Action: type("'PromoteReadReplicaDBCluster'"),
        Version: type("'2014-10-31'"),
      }),
    ),
  postActionPromoteReadReplicaDBCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=PromoteReadReplicaDBCluster',
      description: 'Not supported.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'PromoteReadReplicaDBCluster'"), Version: type("'2014-10-31'") })),
  getActionRebootDBInstance: oc
    .route({
      method: 'GET',
      path: '/#Action=RebootDBInstance',
      description:
        '<p>You might need to reboot your DB instance, usually for maintenance reasons. For example, if you make certain modifications, or if you change the DB parameter group associated with the DB instance, you must reboot the instance for the changes to take effect.</p> <p>Rebooting a DB instance restarts the database engine service. Rebooting a DB instance results in a momentary outage, during which the DB instance status is set to rebooting.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        DBInstanceIdentifier: type('string'),
        'ForceFailover?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: type("'RebootDBInstance'"),
        Version: type("'2014-10-31'"),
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
    .input(type({ Action: type("'RebootDBInstance'"), Version: type("'2014-10-31'") })),
  getActionRemoveFromGlobalCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=RemoveFromGlobalCluster',
      description:
        'Detaches a Neptune DB cluster from a Neptune global database. A secondary cluster becomes a normal standalone cluster with read-write capability instead of being read-only, and no longer receives data from a the primary cluster.',
      successDescription: 'Success',
    })
    .input(
      type({
        GlobalClusterIdentifier: type('string')
          .and(/[A-Za-z][0-9A-Za-z-:._]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        DbClusterIdentifier: type('string'),
        Action: type("'RemoveFromGlobalCluster'"),
        Version: type("'2014-10-31'"),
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
    .input(type({ Action: type("'RemoveFromGlobalCluster'"), Version: type("'2014-10-31'") })),
  getActionRemoveRoleFromDBCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=RemoveRoleFromDBCluster',
      description: 'Disassociates an Identity and Access Management (IAM) role from a DB cluster.',
      successDescription: 'Success',
    })
    .input(
      type({
        DBClusterIdentifier: type('string'),
        RoleArn: type('string'),
        'FeatureName?': type('string'),
        Action: type("'RemoveRoleFromDBCluster'"),
        Version: type("'2014-10-31'"),
      }),
    ),
  postActionRemoveRoleFromDBCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=RemoveRoleFromDBCluster',
      description: 'Disassociates an Identity and Access Management (IAM) role from a DB cluster.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'RemoveRoleFromDBCluster'"), Version: type("'2014-10-31'") })),
  getActionRemoveSourceIdentifierFromSubscription: oc
    .route({
      method: 'GET',
      path: '/#Action=RemoveSourceIdentifierFromSubscription',
      description: 'Removes a source identifier from an existing event notification subscription.',
      successDescription: 'Success',
    })
    .input(
      type({
        SubscriptionName: type('string'),
        SourceIdentifier: type('string'),
        Action: type("'RemoveSourceIdentifierFromSubscription'"),
        Version: type("'2014-10-31'"),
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
      type({
        Action: type("'RemoveSourceIdentifierFromSubscription'"),
        Version: type("'2014-10-31'"),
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
      type({
        ResourceName: type('string'),
        TagKeys: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
        ),
        Action: type("'RemoveTagsFromResource'"),
        Version: type("'2014-10-31'"),
      }),
    ),
  postActionRemoveTagsFromResource: oc
    .route({
      method: 'POST',
      path: '/#Action=RemoveTagsFromResource',
      description: 'Removes metadata tags from an Amazon Neptune resource.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'RemoveTagsFromResource'"), Version: type("'2014-10-31'") })),
  getActionResetDBClusterParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=ResetDBClusterParameterGroup',
      description:
        '<p> Modifies the parameters of a DB cluster parameter group to the default value. To reset specific parameters submit a list of the following: <code>ParameterName</code> and <code>ApplyMethod</code>. To reset the entire DB cluster parameter group, specify the <code>DBClusterParameterGroupName</code> and <code>ResetAllParameters</code> parameters.</p> <p> When resetting the entire group, dynamic parameters are updated immediately and static parameters are set to <code>pending-reboot</code> to take effect on the next DB instance restart or <a>RebootDBInstance</a> request. You must call <a>RebootDBInstance</a> for every DB instance in your DB cluster that you want the updated static parameter to apply to.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        DBClusterParameterGroupName: type('string'),
        'ResetAllParameters?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'Parameters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ParameterSchema).and('unknown')).array(),
        ),
        Action: type("'ResetDBClusterParameterGroup'"),
        Version: type("'2014-10-31'"),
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
    .input(type({ Action: type("'ResetDBClusterParameterGroup'"), Version: type("'2014-10-31'") })),
  getActionResetDBParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=ResetDBParameterGroup',
      description:
        'Modifies the parameters of a DB parameter group to the engine/system default value. To reset specific parameters, provide a list of the following: <code>ParameterName</code> and <code>ApplyMethod</code>. To reset the entire DB parameter group, specify the <code>DBParameterGroup</code> name and <code>ResetAllParameters</code> parameters. When resetting the entire group, dynamic parameters are updated immediately and static parameters are set to <code>pending-reboot</code> to take effect on the next DB instance restart or <code>RebootDBInstance</code> request.',
      successDescription: 'Success',
    })
    .input(
      type({
        DBParameterGroupName: type('string'),
        'ResetAllParameters?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'Parameters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ParameterSchema).and('unknown')).array(),
        ),
        Action: type("'ResetDBParameterGroup'"),
        Version: type("'2014-10-31'"),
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
    .input(type({ Action: type("'ResetDBParameterGroup'"), Version: type("'2014-10-31'") })),
  getActionRestoreDBClusterFromSnapshot: oc
    .route({
      method: 'GET',
      path: '/#Action=RestoreDBClusterFromSnapshot',
      description:
        '<p>Creates a new DB cluster from a DB snapshot or DB cluster snapshot.</p> <p>If a DB snapshot is specified, the target DB cluster is created from the source DB snapshot with a default configuration and default security group.</p> <p>If a DB cluster snapshot is specified, the target DB cluster is created from the source DB cluster restore point with the same configuration as the original source DB cluster, except that the new DB cluster is created with the default security group.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        'AvailabilityZones?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        DBClusterIdentifier: type('string'),
        SnapshotIdentifier: type('string'),
        Engine: type('string'),
        'EngineVersion?': type('string'),
        'Port?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'DBSubnetGroupName?': type('string'),
        'DatabaseName?': type('string'),
        'OptionGroupName?': type('string'),
        'VpcSecurityGroupIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        'KmsKeyId?': type('string'),
        'EnableIAMDatabaseAuthentication?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'EnableCloudwatchLogsExports?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
        ),
        'DBClusterParameterGroupName?': type('string'),
        'DeletionProtection?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'CopyTagsToSnapshot?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'ServerlessV2ScalingConfiguration?': type({
          'MinCapacity?': type(DoubleOptionalSchema).and(
            type('unknown').describe(
              'The minimum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 8, 8.5, 9, and so on.',
            ),
          ),
          'MaxCapacity?': type(DoubleOptionalSchema).and(
            type('unknown').describe(
              'The maximum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 40, 40.5, 41, and so on.',
            ),
          ),
        }).describe(
          '<p>Contains the scaling configuration of a Neptune Serverless DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-using.html">Using Amazon Neptune Serverless</a> in the <i>Amazon Neptune User Guide</i>.</p>',
        ),
        Action: type("'RestoreDBClusterFromSnapshot'"),
        Version: type("'2014-10-31'"),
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
    .input(type({ Action: type("'RestoreDBClusterFromSnapshot'"), Version: type("'2014-10-31'") })),
  getActionRestoreDBClusterToPointInTime: oc
    .route({
      method: 'GET',
      path: '/#Action=RestoreDBClusterToPointInTime',
      description:
        '<p>Restores a DB cluster to an arbitrary point in time. Users can restore to any point in time before <code>LatestRestorableTime</code> for up to <code>BackupRetentionPeriod</code> days. The target DB cluster is created from the source DB cluster with the same configuration as the original DB cluster, except that the new DB cluster is created with the default DB security group.</p> <note> <p>This action only restores the DB cluster, not the DB instances for that DB cluster. You must invoke the <a>CreateDBInstance</a> action to create DB instances for the restored DB cluster, specifying the identifier of the restored DB cluster in <code>DBClusterIdentifier</code>. You can create DB instances only after the <code>RestoreDBClusterToPointInTime</code> action has completed and the DB cluster is available.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      type({
        DBClusterIdentifier: type('string'),
        'RestoreType?': type('string'),
        SourceDBClusterIdentifier: type('string'),
        'RestoreToTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'UseLatestRestorableTime?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'Port?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'DBSubnetGroupName?': type('string'),
        'OptionGroupName?': type('string'),
        'VpcSecurityGroupIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        'KmsKeyId?': type('string'),
        'EnableIAMDatabaseAuthentication?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'EnableCloudwatchLogsExports?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
        ),
        'DBClusterParameterGroupName?': type('string'),
        'DeletionProtection?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'ServerlessV2ScalingConfiguration?': type({
          'MinCapacity?': type(DoubleOptionalSchema).and(
            type('unknown').describe(
              'The minimum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 8, 8.5, 9, and so on.',
            ),
          ),
          'MaxCapacity?': type(DoubleOptionalSchema).and(
            type('unknown').describe(
              'The maximum number of Neptune capacity units (NCUs) for a DB instance in a Neptune Serverless cluster. You can specify NCU values in half-step increments, such as 40, 40.5, 41, and so on.',
            ),
          ),
        }).describe(
          '<p>Contains the scaling configuration of a Neptune Serverless DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/neptune/latest/userguide/neptune-serverless-using.html">Using Amazon Neptune Serverless</a> in the <i>Amazon Neptune User Guide</i>.</p>',
        ),
        Action: type("'RestoreDBClusterToPointInTime'"),
        Version: type("'2014-10-31'"),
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
      type({ Action: type("'RestoreDBClusterToPointInTime'"), Version: type("'2014-10-31'") }),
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
      type({
        DBClusterIdentifier: type('string'),
        Action: type("'StartDBCluster'"),
        Version: type("'2014-10-31'"),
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
    .input(type({ Action: type("'StartDBCluster'"), Version: type("'2014-10-31'") })),
  getActionStopDBCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=StopDBCluster',
      description:
        "<p>Stops an Amazon Neptune DB cluster. When you stop a DB cluster, Neptune retains the DB cluster's metadata, including its endpoints and DB parameter groups.</p> <p>Neptune also retains the transaction logs so you can do a point-in-time restore if necessary.</p>",
      successDescription: 'Success',
    })
    .input(
      type({
        DBClusterIdentifier: type('string'),
        Action: type("'StopDBCluster'"),
        Version: type("'2014-10-31'"),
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
    .input(type({ Action: type("'StopDBCluster'"), Version: type("'2014-10-31'") })),
}
