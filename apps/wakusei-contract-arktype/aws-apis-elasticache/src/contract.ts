import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AllowedNodeGroupIdSchema,
  ConfigureShardSchema,
  CustomerNodeEndpointSchema,
  FilterSchema,
  InputAuthenticationTypeSchema,
  LogDeliveryConfigurationRequestSchema,
  NodeGroupConfigurationSchema,
  ParameterNameValueSchema,
  PasswordListInputSchema,
  RegionalConfigurationSchema,
  ReshardingConfigurationSchema,
  ServiceUpdateStatusSchema,
  StringSchema,
  TStampSchema,
  TagSchema,
  UpdateActionStatusSchema,
  UserGroupIdSchema,
  UserIdSchema,
} from './components'

export const contract = {
  getActionAddTagsToResource: oc
    .route({
      method: 'GET',
      path: '/#Action=AddTagsToResource',
      description:
        '<p>A tag is a key-value pair where the key and value are case-sensitive. You can use tags to categorize and track all your ElastiCache resources, with the exception of global replication group. When you add or remove tags on replication groups, those actions will be replicated to all nodes in the replication group. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/IAM.ResourceLevelPermissions.html">Resource-level permissions</a>.</p> <p> For example, you can use cost-allocation tags to your ElastiCache resources, Amazon generates a cost allocation report as a comma-separated value (CSV) file with your usage and costs aggregated by your tags. You can apply tags that represent business categories (such as cost centers, application names, or owners) to organize your costs across multiple services.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Tagging.html">Using Cost Allocation Tags in Amazon ElastiCache</a> in the <i>ElastiCache User Guide</i>.</p>',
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
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionAddTagsToResource: oc
    .route({
      method: 'POST',
      path: '/#Action=AddTagsToResource',
      description:
        '<p>A tag is a key-value pair where the key and value are case-sensitive. You can use tags to categorize and track all your ElastiCache resources, with the exception of global replication group. When you add or remove tags on replication groups, those actions will be replicated to all nodes in the replication group. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/IAM.ResourceLevelPermissions.html">Resource-level permissions</a>.</p> <p> For example, you can use cost-allocation tags to your ElastiCache resources, Amazon generates a cost allocation report as a comma-separated value (CSV) file with your usage and costs aggregated by your tags. You can apply tags that represent business categories (such as cost centers, application names, or owners) to organize your costs across multiple services.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Tagging.html">Using Cost Allocation Tags in Amazon ElastiCache</a> in the <i>ElastiCache User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'AddTagsToResource'"), Version: type("'2015-02-02'") })),
  getActionAuthorizeCacheSecurityGroupIngress: oc
    .route({
      method: 'GET',
      path: '/#Action=AuthorizeCacheSecurityGroupIngress',
      description:
        '<p>Allows network ingress to a cache security group. Applications using ElastiCache must be running on Amazon EC2, and Amazon EC2 security groups are used as the authorization mechanism.</p> <note> <p>You cannot authorize ingress from an Amazon EC2 security group in one region to an ElastiCache cluster in another region.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      type({
        CacheSecurityGroupName: type('string'),
        EC2SecurityGroupName: type('string'),
        EC2SecurityGroupOwnerId: type('string'),
        Action: type("'AuthorizeCacheSecurityGroupIngress'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionAuthorizeCacheSecurityGroupIngress: oc
    .route({
      method: 'POST',
      path: '/#Action=AuthorizeCacheSecurityGroupIngress',
      description:
        '<p>Allows network ingress to a cache security group. Applications using ElastiCache must be running on Amazon EC2, and Amazon EC2 security groups are used as the authorization mechanism.</p> <note> <p>You cannot authorize ingress from an Amazon EC2 security group in one region to an ElastiCache cluster in another region.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      type({ Action: type("'AuthorizeCacheSecurityGroupIngress'"), Version: type("'2015-02-02'") }),
    ),
  getActionBatchApplyUpdateAction: oc
    .route({
      method: 'GET',
      path: '/#Action=BatchApplyUpdateAction',
      description:
        'Apply the service update. For more information on service updates and applying them, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/applying-updates.html">Applying Service Updates</a>.',
      successDescription: 'Success',
    })
    .input(
      type({
        'ReplicationGroupIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).array()).and(type('unknown[] <= 20')),
        ),
        'CacheClusterIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).array()).and(type('unknown[] <= 20')),
        ),
        ServiceUpdateName: type('string'),
        Action: type("'BatchApplyUpdateAction'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionBatchApplyUpdateAction: oc
    .route({
      method: 'POST',
      path: '/#Action=BatchApplyUpdateAction',
      description:
        'Apply the service update. For more information on service updates and applying them, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/applying-updates.html">Applying Service Updates</a>.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'BatchApplyUpdateAction'"), Version: type("'2015-02-02'") })),
  getActionBatchStopUpdateAction: oc
    .route({
      method: 'GET',
      path: '/#Action=BatchStopUpdateAction',
      description:
        'Stop the service update. For more information on service updates and stopping them, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/stopping-self-service-updates.html">Stopping Service Updates</a>.',
      successDescription: 'Success',
    })
    .input(
      type({
        'ReplicationGroupIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).array()).and(type('unknown[] <= 20')),
        ),
        'CacheClusterIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).array()).and(type('unknown[] <= 20')),
        ),
        ServiceUpdateName: type('string'),
        Action: type("'BatchStopUpdateAction'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionBatchStopUpdateAction: oc
    .route({
      method: 'POST',
      path: '/#Action=BatchStopUpdateAction',
      description:
        'Stop the service update. For more information on service updates and stopping them, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/stopping-self-service-updates.html">Stopping Service Updates</a>.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'BatchStopUpdateAction'"), Version: type("'2015-02-02'") })),
  getActionCompleteMigration: oc
    .route({
      method: 'GET',
      path: '/#Action=CompleteMigration',
      description: 'Complete the migration of data.',
      successDescription: 'Success',
    })
    .input(
      type({
        ReplicationGroupId: type('string'),
        'Force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: type("'CompleteMigration'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionCompleteMigration: oc
    .route({
      method: 'POST',
      path: '/#Action=CompleteMigration',
      description: 'Complete the migration of data.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'CompleteMigration'"), Version: type("'2015-02-02'") })),
  getActionCopySnapshot: oc
    .route({
      method: 'GET',
      path: '/#Action=CopySnapshot',
      description:
        '<p>Makes a copy of an existing snapshot.</p> <note> <p>This operation is valid for Redis only.</p> </note> <important> <p>Users or groups that have permissions to use the <code>CopySnapshot</code> operation can create their own Amazon S3 buckets and copy snapshots to it. To control access to your snapshots, use an IAM policy to control who has the ability to use the <code>CopySnapshot</code> operation. For more information about using IAM to control the use of ElastiCache operations, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/backups-exporting.html">Exporting Snapshots</a> and <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/IAM.html">Authentication &amp; Access Control</a>.</p> </important> <p>You could receive the following error messages.</p> <p class="title"> <b>Error Messages</b> </p> <ul> <li> <p> <b>Error Message:</b> The S3 bucket %s is outside of the region.</p> <p> <b>Solution:</b> Create an Amazon S3 bucket in the same region as your snapshot. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/backups-exporting.html#backups-exporting-create-s3-bucket">Step 1: Create an Amazon S3 Bucket</a> in the ElastiCache User Guide.</p> </li> <li> <p> <b>Error Message:</b> The S3 bucket %s does not exist.</p> <p> <b>Solution:</b> Create an Amazon S3 bucket in the same region as your snapshot. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/backups-exporting.html#backups-exporting-create-s3-bucket">Step 1: Create an Amazon S3 Bucket</a> in the ElastiCache User Guide.</p> </li> <li> <p> <b>Error Message:</b> The S3 bucket %s is not owned by the authenticated user.</p> <p> <b>Solution:</b> Create an Amazon S3 bucket in the same region as your snapshot. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/backups-exporting.html#backups-exporting-create-s3-bucket">Step 1: Create an Amazon S3 Bucket</a> in the ElastiCache User Guide.</p> </li> <li> <p> <b>Error Message:</b> The authenticated user does not have sufficient permissions to perform the desired activity.</p> <p> <b>Solution:</b> Contact your system administrator to get the needed permissions.</p> </li> <li> <p> <b>Error Message:</b> The S3 bucket %s already contains an object with key %s.</p> <p> <b>Solution:</b> Give the <code>TargetSnapshotName</code> a new and unique value. If exporting a snapshot, you could alternatively create a new Amazon S3 bucket and use this same value for <code>TargetSnapshotName</code>.</p> </li> <li> <p> <b>Error Message: </b> ElastiCache has not been granted READ permissions %s on the S3 Bucket.</p> <p> <b>Solution:</b> Add List and Read permissions on the bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/backups-exporting.html#backups-exporting-grant-access">Step 2: Grant ElastiCache Access to Your Amazon S3 Bucket</a> in the ElastiCache User Guide.</p> </li> <li> <p> <b>Error Message: </b> ElastiCache has not been granted WRITE permissions %s on the S3 Bucket.</p> <p> <b>Solution:</b> Add Upload/Delete permissions on the bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/backups-exporting.html#backups-exporting-grant-access">Step 2: Grant ElastiCache Access to Your Amazon S3 Bucket</a> in the ElastiCache User Guide.</p> </li> <li> <p> <b>Error Message: </b> ElastiCache has not been granted READ_ACP permissions %s on the S3 Bucket.</p> <p> <b>Solution:</b> Add View Permissions on the bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/backups-exporting.html#backups-exporting-grant-access">Step 2: Grant ElastiCache Access to Your Amazon S3 Bucket</a> in the ElastiCache User Guide.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      type({
        SourceSnapshotName: type('string'),
        TargetSnapshotName: type('string'),
        'TargetBucket?': type('string'),
        'KmsKeyId?': type('string'),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        Action: type("'CopySnapshot'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionCopySnapshot: oc
    .route({
      method: 'POST',
      path: '/#Action=CopySnapshot',
      description:
        '<p>Makes a copy of an existing snapshot.</p> <note> <p>This operation is valid for Redis only.</p> </note> <important> <p>Users or groups that have permissions to use the <code>CopySnapshot</code> operation can create their own Amazon S3 buckets and copy snapshots to it. To control access to your snapshots, use an IAM policy to control who has the ability to use the <code>CopySnapshot</code> operation. For more information about using IAM to control the use of ElastiCache operations, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/backups-exporting.html">Exporting Snapshots</a> and <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/IAM.html">Authentication &amp; Access Control</a>.</p> </important> <p>You could receive the following error messages.</p> <p class="title"> <b>Error Messages</b> </p> <ul> <li> <p> <b>Error Message:</b> The S3 bucket %s is outside of the region.</p> <p> <b>Solution:</b> Create an Amazon S3 bucket in the same region as your snapshot. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/backups-exporting.html#backups-exporting-create-s3-bucket">Step 1: Create an Amazon S3 Bucket</a> in the ElastiCache User Guide.</p> </li> <li> <p> <b>Error Message:</b> The S3 bucket %s does not exist.</p> <p> <b>Solution:</b> Create an Amazon S3 bucket in the same region as your snapshot. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/backups-exporting.html#backups-exporting-create-s3-bucket">Step 1: Create an Amazon S3 Bucket</a> in the ElastiCache User Guide.</p> </li> <li> <p> <b>Error Message:</b> The S3 bucket %s is not owned by the authenticated user.</p> <p> <b>Solution:</b> Create an Amazon S3 bucket in the same region as your snapshot. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/backups-exporting.html#backups-exporting-create-s3-bucket">Step 1: Create an Amazon S3 Bucket</a> in the ElastiCache User Guide.</p> </li> <li> <p> <b>Error Message:</b> The authenticated user does not have sufficient permissions to perform the desired activity.</p> <p> <b>Solution:</b> Contact your system administrator to get the needed permissions.</p> </li> <li> <p> <b>Error Message:</b> The S3 bucket %s already contains an object with key %s.</p> <p> <b>Solution:</b> Give the <code>TargetSnapshotName</code> a new and unique value. If exporting a snapshot, you could alternatively create a new Amazon S3 bucket and use this same value for <code>TargetSnapshotName</code>.</p> </li> <li> <p> <b>Error Message: </b> ElastiCache has not been granted READ permissions %s on the S3 Bucket.</p> <p> <b>Solution:</b> Add List and Read permissions on the bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/backups-exporting.html#backups-exporting-grant-access">Step 2: Grant ElastiCache Access to Your Amazon S3 Bucket</a> in the ElastiCache User Guide.</p> </li> <li> <p> <b>Error Message: </b> ElastiCache has not been granted WRITE permissions %s on the S3 Bucket.</p> <p> <b>Solution:</b> Add Upload/Delete permissions on the bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/backups-exporting.html#backups-exporting-grant-access">Step 2: Grant ElastiCache Access to Your Amazon S3 Bucket</a> in the ElastiCache User Guide.</p> </li> <li> <p> <b>Error Message: </b> ElastiCache has not been granted READ_ACP permissions %s on the S3 Bucket.</p> <p> <b>Solution:</b> Add View Permissions on the bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/backups-exporting.html#backups-exporting-grant-access">Step 2: Grant ElastiCache Access to Your Amazon S3 Bucket</a> in the ElastiCache User Guide.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'CopySnapshot'"), Version: type("'2015-02-02'") })),
  getActionCreateCacheCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateCacheCluster',
      description:
        '<p>Creates a cluster. All nodes in the cluster run the same protocol-compliant cache engine software, either Memcached or Redis.</p> <p>This operation is not supported for Redis (cluster mode enabled) clusters.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        CacheClusterId: type('string'),
        'ReplicationGroupId?': type('string'),
        'AZMode?': type("'single-az' | 'cross-az'"),
        'PreferredAvailabilityZone?': type('string'),
        'PreferredAvailabilityZones?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'NumCacheNodes?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'CacheNodeType?': type('string'),
        'Engine?': type('string'),
        'EngineVersion?': type('string'),
        'CacheParameterGroupName?': type('string'),
        'CacheSubnetGroupName?': type('string'),
        'CacheSecurityGroupNames?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'SecurityGroupIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        'SnapshotArns?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'SnapshotName?': type('string'),
        'PreferredMaintenanceWindow?': type('string'),
        'Port?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'NotificationTopicArn?': type('string'),
        'AutoMinorVersionUpgrade?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'SnapshotRetentionLimit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'SnapshotWindow?': type('string'),
        'AuthToken?': type('string'),
        'OutpostMode?': type("'single-outpost' | 'cross-outpost'"),
        'PreferredOutpostArn?': type('string'),
        'PreferredOutpostArns?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'LogDeliveryConfigurations?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(LogDeliveryConfigurationRequestSchema).and('unknown')).array(),
        ),
        'TransitEncryptionEnabled?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'NetworkType?': type("'ipv4' | 'ipv6' | 'dual_stack'"),
        'IpDiscovery?': type("'ipv4' | 'ipv6'"),
        Action: type("'CreateCacheCluster'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionCreateCacheCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateCacheCluster',
      description:
        '<p>Creates a cluster. All nodes in the cluster run the same protocol-compliant cache engine software, either Memcached or Redis.</p> <p>This operation is not supported for Redis (cluster mode enabled) clusters.</p>',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'CreateCacheCluster'"), Version: type("'2015-02-02'") })),
  getActionCreateCacheParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateCacheParameterGroup',
      description:
        '<p>Creates a new Amazon ElastiCache cache parameter group. An ElastiCache cache parameter group is a collection of parameters and their values that are applied to all of the nodes in any cluster or replication group using the CacheParameterGroup.</p> <p>A newly created CacheParameterGroup is an exact duplicate of the default parameter group for the CacheParameterGroupFamily. To customize the newly created CacheParameterGroup you can change the values of specific parameters. For more information, see:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/APIReference/API_ModifyCacheParameterGroup.html">ModifyCacheParameterGroup</a> in the ElastiCache API Reference.</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/ParameterGroups.html">Parameters and Parameter Groups</a> in the ElastiCache User Guide.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      type({
        CacheParameterGroupName: type('string'),
        CacheParameterGroupFamily: type('string'),
        Description: type('string'),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        Action: type("'CreateCacheParameterGroup'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionCreateCacheParameterGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateCacheParameterGroup',
      description:
        '<p>Creates a new Amazon ElastiCache cache parameter group. An ElastiCache cache parameter group is a collection of parameters and their values that are applied to all of the nodes in any cluster or replication group using the CacheParameterGroup.</p> <p>A newly created CacheParameterGroup is an exact duplicate of the default parameter group for the CacheParameterGroupFamily. To customize the newly created CacheParameterGroup you can change the values of specific parameters. For more information, see:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/APIReference/API_ModifyCacheParameterGroup.html">ModifyCacheParameterGroup</a> in the ElastiCache API Reference.</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/ParameterGroups.html">Parameters and Parameter Groups</a> in the ElastiCache User Guide.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'CreateCacheParameterGroup'"), Version: type("'2015-02-02'") })),
  getActionCreateCacheSecurityGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateCacheSecurityGroup',
      description:
        '<p>Creates a new cache security group. Use a cache security group to control access to one or more clusters.</p> <p>Cache security groups are only used when you are creating a cluster outside of an Amazon Virtual Private Cloud (Amazon VPC). If you are creating a cluster inside of a VPC, use a cache subnet group instead. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/APIReference/API_CreateCacheSubnetGroup.html">CreateCacheSubnetGroup</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        CacheSecurityGroupName: type('string'),
        Description: type('string'),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        Action: type("'CreateCacheSecurityGroup'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionCreateCacheSecurityGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateCacheSecurityGroup',
      description:
        '<p>Creates a new cache security group. Use a cache security group to control access to one or more clusters.</p> <p>Cache security groups are only used when you are creating a cluster outside of an Amazon Virtual Private Cloud (Amazon VPC). If you are creating a cluster inside of a VPC, use a cache subnet group instead. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/APIReference/API_CreateCacheSubnetGroup.html">CreateCacheSubnetGroup</a>.</p>',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'CreateCacheSecurityGroup'"), Version: type("'2015-02-02'") })),
  getActionCreateCacheSubnetGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateCacheSubnetGroup',
      description:
        '<p>Creates a new cache subnet group.</p> <p>Use this parameter only when you are creating a cluster in an Amazon Virtual Private Cloud (Amazon VPC).</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        CacheSubnetGroupName: type('string'),
        CacheSubnetGroupDescription: type('string'),
        SubnetIds: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        Action: type("'CreateCacheSubnetGroup'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionCreateCacheSubnetGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateCacheSubnetGroup',
      description:
        '<p>Creates a new cache subnet group.</p> <p>Use this parameter only when you are creating a cluster in an Amazon Virtual Private Cloud (Amazon VPC).</p>',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'CreateCacheSubnetGroup'"), Version: type("'2015-02-02'") })),
  getActionCreateGlobalReplicationGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateGlobalReplicationGroup',
      description:
        '<p>Global Datastore for Redis offers fully managed, fast, reliable and secure cross-region replication. Using Global Datastore for Redis, you can create cross-region read replica clusters for ElastiCache for Redis to enable low-latency reads and disaster recovery across regions. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Redis-Global-Datastore.html">Replication Across Regions Using Global Datastore</a>. </p> <ul> <li> <p>The <b>GlobalReplicationGroupIdSuffix</b> is the name of the Global datastore.</p> </li> <li> <p>The <b>PrimaryReplicationGroupId</b> represents the name of the primary cluster that accepts writes and will replicate updates to the secondary cluster.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      type({
        GlobalReplicationGroupIdSuffix: type('string'),
        'GlobalReplicationGroupDescription?': type('string'),
        PrimaryReplicationGroupId: type('string'),
        Action: type("'CreateGlobalReplicationGroup'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionCreateGlobalReplicationGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateGlobalReplicationGroup',
      description:
        '<p>Global Datastore for Redis offers fully managed, fast, reliable and secure cross-region replication. Using Global Datastore for Redis, you can create cross-region read replica clusters for ElastiCache for Redis to enable low-latency reads and disaster recovery across regions. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Redis-Global-Datastore.html">Replication Across Regions Using Global Datastore</a>. </p> <ul> <li> <p>The <b>GlobalReplicationGroupIdSuffix</b> is the name of the Global datastore.</p> </li> <li> <p>The <b>PrimaryReplicationGroupId</b> represents the name of the primary cluster that accepts writes and will replicate updates to the secondary cluster.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'CreateGlobalReplicationGroup'"), Version: type("'2015-02-02'") })),
  getActionCreateReplicationGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateReplicationGroup',
      description:
        '<p>Creates a Redis (cluster mode disabled) or a Redis (cluster mode enabled) replication group.</p> <p>This API can be used to create a standalone regional replication group or a secondary replication group associated with a Global datastore.</p> <p>A Redis (cluster mode disabled) replication group is a collection of clusters, where one of the clusters is a read/write primary and the others are read-only replicas. Writes to the primary are asynchronously propagated to the replicas.</p> <p>A Redis cluster-mode enabled cluster is comprised of from 1 to 90 shards (API/CLI: node groups). Each shard has a primary node and up to 5 read-only replica nodes. The configuration can range from 90 shards and 0 replicas to 15 shards and 5 replicas, which is the maximum number or replicas allowed. </p> <p>The node or shard limit can be increased to a maximum of 500 per cluster if the Redis engine version is 5.0.6 or higher. For example, you can choose to configure a 500 node cluster that ranges between 83 shards (one primary and 5 replicas per shard) and 500 shards (single primary and no replicas). Make sure there are enough available IP addresses to accommodate the increase. Common pitfalls include the subnets in the subnet group have too small a CIDR range or the subnets are shared and heavily used by other clusters. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/SubnetGroups.Creating.html">Creating a Subnet Group</a>. For versions below 5.0.6, the limit is 250 per cluster.</p> <p>To request a limit increase, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_service_limits.html">Amazon Service Limits</a> and choose the limit type <b>Nodes per cluster per instance type</b>. </p> <p>When a Redis (cluster mode disabled) replication group has been successfully created, you can add one or more read replicas to it, up to a total of 5 read replicas. If you need to increase or decrease the number of node groups (console: shards), you can avail yourself of ElastiCache for Redis\' scaling. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Scaling.html">Scaling ElastiCache for Redis Clusters</a> in the <i>ElastiCache User Guide</i>.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      type({
        ReplicationGroupId: type('string'),
        ReplicationGroupDescription: type('string'),
        'GlobalReplicationGroupId?': type('string'),
        'PrimaryClusterId?': type('string'),
        'AutomaticFailoverEnabled?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'MultiAZEnabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'NumCacheClusters?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'PreferredCacheClusterAZs?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'NumNodeGroups?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ReplicasPerNodeGroup?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'NodeGroupConfiguration?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(NodeGroupConfigurationSchema).and('unknown')).array(),
        ),
        'CacheNodeType?': type('string'),
        'Engine?': type('string'),
        'EngineVersion?': type('string'),
        'CacheParameterGroupName?': type('string'),
        'CacheSubnetGroupName?': type('string'),
        'CacheSecurityGroupNames?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'SecurityGroupIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        'SnapshotArns?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'SnapshotName?': type('string'),
        'PreferredMaintenanceWindow?': type('string'),
        'Port?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'NotificationTopicArn?': type('string'),
        'AutoMinorVersionUpgrade?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'SnapshotRetentionLimit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'SnapshotWindow?': type('string'),
        'AuthToken?': type('string'),
        'TransitEncryptionEnabled?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'AtRestEncryptionEnabled?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'KmsKeyId?': type('string'),
        'UserGroupIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(UserGroupIdSchema).array()).and(type('unknown[] >= 1')),
        ),
        'LogDeliveryConfigurations?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(LogDeliveryConfigurationRequestSchema).and('unknown')).array(),
        ),
        'DataTieringEnabled?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'NetworkType?': type("'ipv4' | 'ipv6' | 'dual_stack'"),
        'IpDiscovery?': type("'ipv4' | 'ipv6'"),
        'TransitEncryptionMode?': type("'preferred' | 'required'"),
        'ClusterMode?': type("'enabled' | 'disabled' | 'compatible'"),
        Action: type("'CreateReplicationGroup'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionCreateReplicationGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateReplicationGroup',
      description:
        '<p>Creates a Redis (cluster mode disabled) or a Redis (cluster mode enabled) replication group.</p> <p>This API can be used to create a standalone regional replication group or a secondary replication group associated with a Global datastore.</p> <p>A Redis (cluster mode disabled) replication group is a collection of clusters, where one of the clusters is a read/write primary and the others are read-only replicas. Writes to the primary are asynchronously propagated to the replicas.</p> <p>A Redis cluster-mode enabled cluster is comprised of from 1 to 90 shards (API/CLI: node groups). Each shard has a primary node and up to 5 read-only replica nodes. The configuration can range from 90 shards and 0 replicas to 15 shards and 5 replicas, which is the maximum number or replicas allowed. </p> <p>The node or shard limit can be increased to a maximum of 500 per cluster if the Redis engine version is 5.0.6 or higher. For example, you can choose to configure a 500 node cluster that ranges between 83 shards (one primary and 5 replicas per shard) and 500 shards (single primary and no replicas). Make sure there are enough available IP addresses to accommodate the increase. Common pitfalls include the subnets in the subnet group have too small a CIDR range or the subnets are shared and heavily used by other clusters. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/SubnetGroups.Creating.html">Creating a Subnet Group</a>. For versions below 5.0.6, the limit is 250 per cluster.</p> <p>To request a limit increase, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_service_limits.html">Amazon Service Limits</a> and choose the limit type <b>Nodes per cluster per instance type</b>. </p> <p>When a Redis (cluster mode disabled) replication group has been successfully created, you can add one or more read replicas to it, up to a total of 5 read replicas. If you need to increase or decrease the number of node groups (console: shards), you can avail yourself of ElastiCache for Redis\' scaling. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Scaling.html">Scaling ElastiCache for Redis Clusters</a> in the <i>ElastiCache User Guide</i>.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'CreateReplicationGroup'"), Version: type("'2015-02-02'") })),
  getActionCreateSnapshot: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateSnapshot',
      description:
        '<p>Creates a copy of an entire cluster or replication group at a specific moment in time.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      type({
        'ReplicationGroupId?': type('string'),
        'CacheClusterId?': type('string'),
        SnapshotName: type('string'),
        'KmsKeyId?': type('string'),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        Action: type("'CreateSnapshot'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionCreateSnapshot: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateSnapshot',
      description:
        '<p>Creates a copy of an entire cluster or replication group at a specific moment in time.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'CreateSnapshot'"), Version: type("'2015-02-02'") })),
  getActionCreateUser: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateUser',
      description:
        'For Redis engine version 6.0 onwards: Creates a Redis user. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a>.',
      successDescription: 'Success',
    })
    .input(
      type({
        UserId: type('string')
          .and(/[a-zA-Z][a-zA-Z0-9\-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        UserName: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        Engine: type('string').and(/[a-zA-Z]*/),
        'Passwords?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).array()).and(type('unknown[] >= 1')),
        ),
        AccessString: type('string').and(/.*\S.*/),
        'NoPasswordRequired?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        'AuthenticationMode?': type({
          'Type?': type(InputAuthenticationTypeSchema).and(
            type('unknown').describe(
              'Specifies the authentication type. Possible options are IAM authentication, password and no password.',
            ),
          ),
          'Passwords?': type(PasswordListInputSchema).and(
            type('unknown').describe(
              'Specifies the passwords to use for authentication if <code>Type</code> is set to <code>password</code>.',
            ),
          ),
        }).describe('Specifies the authentication mode to use.'),
        Action: type("'CreateUser'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionCreateUser: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateUser',
      description:
        'For Redis engine version 6.0 onwards: Creates a Redis user. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a>.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'CreateUser'"), Version: type("'2015-02-02'") })),
  getActionCreateUserGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateUserGroup',
      description:
        'For Redis engine version 6.0 onwards: Creates a Redis user group. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a> ',
      successDescription: 'Success',
    })
    .input(
      type({
        UserGroupId: type('string'),
        Engine: type('string').and(/[a-zA-Z]*/),
        'UserIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(UserIdSchema).array()).and(type('unknown[] >= 1')),
        ),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        Action: type("'CreateUserGroup'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionCreateUserGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateUserGroup',
      description:
        'For Redis engine version 6.0 onwards: Creates a Redis user group. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a> ',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'CreateUserGroup'"), Version: type("'2015-02-02'") })),
  getActionDecreaseNodeGroupsInGlobalReplicationGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=DecreaseNodeGroupsInGlobalReplicationGroup',
      description: 'Decreases the number of node groups in a Global datastore',
      successDescription: 'Success',
    })
    .input(
      type({
        GlobalReplicationGroupId: type('string'),
        NodeGroupCount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'GlobalNodeGroupsToRemove?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'GlobalNodeGroupsToRetain?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        ApplyImmediately: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: type("'DecreaseNodeGroupsInGlobalReplicationGroup'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionDecreaseNodeGroupsInGlobalReplicationGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=DecreaseNodeGroupsInGlobalReplicationGroup',
      description: 'Decreases the number of node groups in a Global datastore',
      successDescription: 'Success',
    })
    .input(
      type({
        Action: type("'DecreaseNodeGroupsInGlobalReplicationGroup'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  getActionDecreaseReplicaCount: oc
    .route({
      method: 'GET',
      path: '/#Action=DecreaseReplicaCount',
      description:
        'Dynamically decreases the number of replicas in a Redis (cluster mode disabled) replication group or the number of replica nodes in one or more node groups (shards) of a Redis (cluster mode enabled) replication group. This operation is performed with no cluster down time.',
      successDescription: 'Success',
    })
    .input(
      type({
        ReplicationGroupId: type('string'),
        'NewReplicaCount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ReplicaConfiguration?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ConfigureShardSchema).and('unknown')).array(),
        ),
        'ReplicasToRemove?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
        ),
        ApplyImmediately: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: type("'DecreaseReplicaCount'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionDecreaseReplicaCount: oc
    .route({
      method: 'POST',
      path: '/#Action=DecreaseReplicaCount',
      description:
        'Dynamically decreases the number of replicas in a Redis (cluster mode disabled) replication group or the number of replica nodes in one or more node groups (shards) of a Redis (cluster mode enabled) replication group. This operation is performed with no cluster down time.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'DecreaseReplicaCount'"), Version: type("'2015-02-02'") })),
  getActionDeleteCacheCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteCacheCluster',
      description:
        '<p>Deletes a previously provisioned cluster. <code>DeleteCacheCluster</code> deletes all associated cache nodes, node endpoints and the cluster itself. When you receive a successful response from this operation, Amazon ElastiCache immediately begins deleting the cluster; you cannot cancel or revert this operation.</p> <p>This operation is not valid for:</p> <ul> <li> <p>Redis (cluster mode enabled) clusters</p> </li> <li> <p>Redis (cluster mode disabled) clusters</p> </li> <li> <p>A cluster that is the last read replica of a replication group</p> </li> <li> <p>A cluster that is the primary node of a replication group</p> </li> <li> <p>A node group (shard) that has Multi-AZ mode enabled</p> </li> <li> <p>A cluster from a Redis (cluster mode enabled) replication group</p> </li> <li> <p>A cluster that is not in the <code>available</code> state</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      type({
        CacheClusterId: type('string'),
        'FinalSnapshotIdentifier?': type('string'),
        Action: type("'DeleteCacheCluster'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionDeleteCacheCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteCacheCluster',
      description:
        '<p>Deletes a previously provisioned cluster. <code>DeleteCacheCluster</code> deletes all associated cache nodes, node endpoints and the cluster itself. When you receive a successful response from this operation, Amazon ElastiCache immediately begins deleting the cluster; you cannot cancel or revert this operation.</p> <p>This operation is not valid for:</p> <ul> <li> <p>Redis (cluster mode enabled) clusters</p> </li> <li> <p>Redis (cluster mode disabled) clusters</p> </li> <li> <p>A cluster that is the last read replica of a replication group</p> </li> <li> <p>A cluster that is the primary node of a replication group</p> </li> <li> <p>A node group (shard) that has Multi-AZ mode enabled</p> </li> <li> <p>A cluster from a Redis (cluster mode enabled) replication group</p> </li> <li> <p>A cluster that is not in the <code>available</code> state</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'DeleteCacheCluster'"), Version: type("'2015-02-02'") })),
  getActionDeleteCacheParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteCacheParameterGroup',
      description:
        'Deletes the specified cache parameter group. You cannot delete a cache parameter group if it is associated with any cache clusters. You cannot delete the default cache parameter groups in your account.',
      successDescription: 'Success',
    })
    .input(
      type({
        CacheParameterGroupName: type('string'),
        Action: type("'DeleteCacheParameterGroup'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionDeleteCacheParameterGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteCacheParameterGroup',
      description:
        'Deletes the specified cache parameter group. You cannot delete a cache parameter group if it is associated with any cache clusters. You cannot delete the default cache parameter groups in your account.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'DeleteCacheParameterGroup'"), Version: type("'2015-02-02'") })),
  getActionDeleteCacheSecurityGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteCacheSecurityGroup',
      description:
        '<p>Deletes a cache security group.</p> <note> <p>You cannot delete a cache security group if it is associated with any clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      type({
        CacheSecurityGroupName: type('string'),
        Action: type("'DeleteCacheSecurityGroup'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionDeleteCacheSecurityGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteCacheSecurityGroup',
      description:
        '<p>Deletes a cache security group.</p> <note> <p>You cannot delete a cache security group if it is associated with any clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'DeleteCacheSecurityGroup'"), Version: type("'2015-02-02'") })),
  getActionDeleteCacheSubnetGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteCacheSubnetGroup',
      description:
        '<p>Deletes a cache subnet group.</p> <note> <p>You cannot delete a default cache subnet group or one that is associated with any clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      type({
        CacheSubnetGroupName: type('string'),
        Action: type("'DeleteCacheSubnetGroup'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionDeleteCacheSubnetGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteCacheSubnetGroup',
      description:
        '<p>Deletes a cache subnet group.</p> <note> <p>You cannot delete a default cache subnet group or one that is associated with any clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'DeleteCacheSubnetGroup'"), Version: type("'2015-02-02'") })),
  getActionDeleteGlobalReplicationGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteGlobalReplicationGroup',
      description:
        '<p>Deleting a Global datastore is a two-step process: </p> <ul> <li> <p>First, you must <a>DisassociateGlobalReplicationGroup</a> to remove the secondary clusters in the Global datastore.</p> </li> <li> <p>Once the Global datastore contains only the primary cluster, you can use the <code>DeleteGlobalReplicationGroup</code> API to delete the Global datastore while retainining the primary cluster using <code>RetainPrimaryReplicationGroup=true</code>.</p> </li> </ul> <p>Since the Global Datastore has only a primary cluster, you can delete the Global Datastore while retaining the primary by setting <code>RetainPrimaryReplicationGroup=true</code>. The primary cluster is never deleted when deleting a Global Datastore. It can only be deleted when it no longer is associated with any Global Datastore.</p> <p>When you receive a successful response from this operation, Amazon ElastiCache immediately begins deleting the selected resources; you cannot cancel or revert this operation.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        GlobalReplicationGroupId: type('string'),
        RetainPrimaryReplicationGroup: type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        Action: type("'DeleteGlobalReplicationGroup'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionDeleteGlobalReplicationGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteGlobalReplicationGroup',
      description:
        '<p>Deleting a Global datastore is a two-step process: </p> <ul> <li> <p>First, you must <a>DisassociateGlobalReplicationGroup</a> to remove the secondary clusters in the Global datastore.</p> </li> <li> <p>Once the Global datastore contains only the primary cluster, you can use the <code>DeleteGlobalReplicationGroup</code> API to delete the Global datastore while retainining the primary cluster using <code>RetainPrimaryReplicationGroup=true</code>.</p> </li> </ul> <p>Since the Global Datastore has only a primary cluster, you can delete the Global Datastore while retaining the primary by setting <code>RetainPrimaryReplicationGroup=true</code>. The primary cluster is never deleted when deleting a Global Datastore. It can only be deleted when it no longer is associated with any Global Datastore.</p> <p>When you receive a successful response from this operation, Amazon ElastiCache immediately begins deleting the selected resources; you cannot cancel or revert this operation.</p>',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'DeleteGlobalReplicationGroup'"), Version: type("'2015-02-02'") })),
  getActionDeleteReplicationGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteReplicationGroup',
      description:
        '<p>Deletes an existing replication group. By default, this operation deletes the entire replication group, including the primary/primaries and all of the read replicas. If the replication group has only one primary, you can optionally delete only the read replicas, while retaining the primary by setting <code>RetainPrimaryCluster=true</code>.</p> <p>When you receive a successful response from this operation, Amazon ElastiCache immediately begins deleting the selected resources; you cannot cancel or revert this operation.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      type({
        ReplicationGroupId: type('string'),
        'RetainPrimaryCluster?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'FinalSnapshotIdentifier?': type('string'),
        Action: type("'DeleteReplicationGroup'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionDeleteReplicationGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteReplicationGroup',
      description:
        '<p>Deletes an existing replication group. By default, this operation deletes the entire replication group, including the primary/primaries and all of the read replicas. If the replication group has only one primary, you can optionally delete only the read replicas, while retaining the primary by setting <code>RetainPrimaryCluster=true</code>.</p> <p>When you receive a successful response from this operation, Amazon ElastiCache immediately begins deleting the selected resources; you cannot cancel or revert this operation.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'DeleteReplicationGroup'"), Version: type("'2015-02-02'") })),
  getActionDeleteSnapshot: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteSnapshot',
      description:
        '<p>Deletes an existing snapshot. When you receive a successful response from this operation, ElastiCache immediately begins deleting the snapshot; you cannot cancel or revert this operation.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      type({
        SnapshotName: type('string'),
        Action: type("'DeleteSnapshot'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionDeleteSnapshot: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteSnapshot',
      description:
        '<p>Deletes an existing snapshot. When you receive a successful response from this operation, ElastiCache immediately begins deleting the snapshot; you cannot cancel or revert this operation.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'DeleteSnapshot'"), Version: type("'2015-02-02'") })),
  getActionDeleteUser: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteUser',
      description:
        'For Redis engine version 6.0 onwards: Deletes a user. The user will be removed from all user groups and in turn removed from all replication groups. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a>. ',
      successDescription: 'Success',
    })
    .input(
      type({
        UserId: type('string')
          .and(/[a-zA-Z][a-zA-Z0-9\-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        Action: type("'DeleteUser'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionDeleteUser: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteUser',
      description:
        'For Redis engine version 6.0 onwards: Deletes a user. The user will be removed from all user groups and in turn removed from all replication groups. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a>. ',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'DeleteUser'"), Version: type("'2015-02-02'") })),
  getActionDeleteUserGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteUserGroup',
      description:
        'For Redis engine version 6.0 onwards: Deletes a user group. The user group must first be disassociated from the replication group before it can be deleted. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a>. ',
      successDescription: 'Success',
    })
    .input(
      type({
        UserGroupId: type('string'),
        Action: type("'DeleteUserGroup'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionDeleteUserGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteUserGroup',
      description:
        'For Redis engine version 6.0 onwards: Deletes a user group. The user group must first be disassociated from the replication group before it can be deleted. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a>. ',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'DeleteUserGroup'"), Version: type("'2015-02-02'") })),
  getActionDescribeCacheClusters: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeCacheClusters',
      description:
        '<p>Returns information about all provisioned clusters if no cluster identifier is specified, or about a specific cache cluster if a cluster identifier is supplied.</p> <p>By default, abbreviated information about the clusters is returned. You can use the optional <i>ShowCacheNodeInfo</i> flag to retrieve detailed information about the cache nodes associated with the clusters. These details include the DNS address and port for the cache node endpoint.</p> <p>If the cluster is in the <i>creating</i> state, only cluster-level information is displayed until all of the nodes are successfully provisioned.</p> <p>If the cluster is in the <i>deleting</i> state, only cluster-level information is displayed.</p> <p>If cache nodes are currently being added to the cluster, node endpoint information and creation time for the additional nodes are not displayed until they are completely provisioned. When the cluster state is <i>available</i>, the cluster is ready for use.</p> <p>If cache nodes are currently being removed from the cluster, no endpoint information for the removed nodes is displayed.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        'CacheClusterId?': type('string'),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string'),
        'ShowCacheNodeInfo?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ShowCacheClustersNotInReplicationGroups?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        Action: type("'DescribeCacheClusters'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionDescribeCacheClusters: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeCacheClusters',
      description:
        '<p>Returns information about all provisioned clusters if no cluster identifier is specified, or about a specific cache cluster if a cluster identifier is supplied.</p> <p>By default, abbreviated information about the clusters is returned. You can use the optional <i>ShowCacheNodeInfo</i> flag to retrieve detailed information about the cache nodes associated with the clusters. These details include the DNS address and port for the cache node endpoint.</p> <p>If the cluster is in the <i>creating</i> state, only cluster-level information is displayed until all of the nodes are successfully provisioned.</p> <p>If the cluster is in the <i>deleting</i> state, only cluster-level information is displayed.</p> <p>If cache nodes are currently being added to the cluster, node endpoint information and creation time for the additional nodes are not displayed until they are completely provisioned. When the cluster state is <i>available</i>, the cluster is ready for use.</p> <p>If cache nodes are currently being removed from the cluster, no endpoint information for the removed nodes is displayed.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeCacheClusters'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  getActionDescribeCacheEngineVersions: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeCacheEngineVersions',
      description: 'Returns a list of the available cache engines and their versions.',
      successDescription: 'Success',
    })
    .input(
      type({
        'Engine?': type('string'),
        'EngineVersion?': type('string'),
        'CacheParameterGroupFamily?': type('string'),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string'),
        'DefaultOnly?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: type("'DescribeCacheEngineVersions'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionDescribeCacheEngineVersions: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeCacheEngineVersions',
      description: 'Returns a list of the available cache engines and their versions.',
      successDescription: 'Success',
    })
    .input(
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeCacheEngineVersions'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  getActionDescribeCacheParameterGroups: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeCacheParameterGroups',
      description:
        'Returns a list of cache parameter group descriptions. If a cache parameter group name is specified, the list contains only the descriptions for that group.',
      successDescription: 'Success',
    })
    .input(
      type({
        'CacheParameterGroupName?': type('string'),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string'),
        Action: type("'DescribeCacheParameterGroups'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionDescribeCacheParameterGroups: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeCacheParameterGroups',
      description:
        'Returns a list of cache parameter group descriptions. If a cache parameter group name is specified, the list contains only the descriptions for that group.',
      successDescription: 'Success',
    })
    .input(
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeCacheParameterGroups'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  getActionDescribeCacheParameters: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeCacheParameters',
      description: 'Returns the detailed parameter list for a particular cache parameter group.',
      successDescription: 'Success',
    })
    .input(
      type({
        CacheParameterGroupName: type('string'),
        'Source?': type('string'),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string'),
        Action: type("'DescribeCacheParameters'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionDescribeCacheParameters: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeCacheParameters',
      description: 'Returns the detailed parameter list for a particular cache parameter group.',
      successDescription: 'Success',
    })
    .input(
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeCacheParameters'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  getActionDescribeCacheSecurityGroups: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeCacheSecurityGroups',
      description:
        'Returns a list of cache security group descriptions. If a cache security group name is specified, the list contains only the description of that group. This applicable only when you have ElastiCache in Classic setup ',
      successDescription: 'Success',
    })
    .input(
      type({
        'CacheSecurityGroupName?': type('string'),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string'),
        Action: type("'DescribeCacheSecurityGroups'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionDescribeCacheSecurityGroups: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeCacheSecurityGroups',
      description:
        'Returns a list of cache security group descriptions. If a cache security group name is specified, the list contains only the description of that group. This applicable only when you have ElastiCache in Classic setup ',
      successDescription: 'Success',
    })
    .input(
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeCacheSecurityGroups'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  getActionDescribeCacheSubnetGroups: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeCacheSubnetGroups',
      description:
        'Returns a list of cache subnet group descriptions. If a subnet group name is specified, the list contains only the description of that group. This is applicable only when you have ElastiCache in VPC setup. All ElastiCache clusters now launch in VPC by default. ',
      successDescription: 'Success',
    })
    .input(
      type({
        'CacheSubnetGroupName?': type('string'),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string'),
        Action: type("'DescribeCacheSubnetGroups'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionDescribeCacheSubnetGroups: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeCacheSubnetGroups',
      description:
        'Returns a list of cache subnet group descriptions. If a subnet group name is specified, the list contains only the description of that group. This is applicable only when you have ElastiCache in VPC setup. All ElastiCache clusters now launch in VPC by default. ',
      successDescription: 'Success',
    })
    .input(
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeCacheSubnetGroups'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  getActionDescribeEngineDefaultParameters: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeEngineDefaultParameters',
      description:
        'Returns the default engine and system parameter information for the specified cache engine.',
      successDescription: 'Success',
    })
    .input(
      type({
        CacheParameterGroupFamily: type('string'),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string'),
        Action: type("'DescribeEngineDefaultParameters'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionDescribeEngineDefaultParameters: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeEngineDefaultParameters',
      description:
        'Returns the default engine and system parameter information for the specified cache engine.',
      successDescription: 'Success',
    })
    .input(
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeEngineDefaultParameters'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  getActionDescribeEvents: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeEvents',
      description:
        "<p>Returns events related to clusters, cache security groups, and cache parameter groups. You can obtain events specific to a particular cluster, cache security group, or cache parameter group by providing the name as a parameter.</p> <p>By default, only the events occurring within the last hour are returned; however, you can retrieve up to 14 days' worth of events if necessary.</p>",
      successDescription: 'Success',
    })
    .input(
      type({
        'SourceIdentifier?': type('string'),
        'SourceType?': type(
          "'cache-cluster' | 'cache-parameter-group' | 'cache-security-group' | 'cache-subnet-group' | 'replication-group' | 'user' | 'user-group'",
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
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string'),
        Action: type("'DescribeEvents'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionDescribeEvents: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeEvents',
      description:
        "<p>Returns events related to clusters, cache security groups, and cache parameter groups. You can obtain events specific to a particular cluster, cache security group, or cache parameter group by providing the name as a parameter.</p> <p>By default, only the events occurring within the last hour are returned; however, you can retrieve up to 14 days' worth of events if necessary.</p>",
      successDescription: 'Success',
    })
    .input(
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeEvents'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  getActionDescribeGlobalReplicationGroups: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeGlobalReplicationGroups',
      description:
        'Returns information about a particular global replication group. If no identifier is specified, returns information about all Global datastores. ',
      successDescription: 'Success',
    })
    .input(
      type({
        'GlobalReplicationGroupId?': type('string'),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string'),
        'ShowMemberInfo?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: type("'DescribeGlobalReplicationGroups'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionDescribeGlobalReplicationGroups: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeGlobalReplicationGroups',
      description:
        'Returns information about a particular global replication group. If no identifier is specified, returns information about all Global datastores. ',
      successDescription: 'Success',
    })
    .input(
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeGlobalReplicationGroups'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  getActionDescribeReplicationGroups: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeReplicationGroups',
      description:
        '<p>Returns information about a particular replication group. If no identifier is specified, <code>DescribeReplicationGroups</code> returns information about all replication groups.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      type({
        'ReplicationGroupId?': type('string'),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string'),
        Action: type("'DescribeReplicationGroups'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionDescribeReplicationGroups: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeReplicationGroups',
      description:
        '<p>Returns information about a particular replication group. If no identifier is specified, <code>DescribeReplicationGroups</code> returns information about all replication groups.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeReplicationGroups'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  getActionDescribeReservedCacheNodes: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeReservedCacheNodes',
      description:
        'Returns information about reserved cache nodes for this account, or about a specified reserved cache node.',
      successDescription: 'Success',
    })
    .input(
      type({
        'ReservedCacheNodeId?': type('string'),
        'ReservedCacheNodesOfferingId?': type('string'),
        'CacheNodeType?': type('string'),
        'Duration?': type('string'),
        'ProductDescription?': type('string'),
        'OfferingType?': type('string'),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string'),
        Action: type("'DescribeReservedCacheNodes'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionDescribeReservedCacheNodes: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeReservedCacheNodes',
      description:
        'Returns information about reserved cache nodes for this account, or about a specified reserved cache node.',
      successDescription: 'Success',
    })
    .input(
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeReservedCacheNodes'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  getActionDescribeReservedCacheNodesOfferings: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeReservedCacheNodesOfferings',
      description: 'Lists available reserved cache node offerings.',
      successDescription: 'Success',
    })
    .input(
      type({
        'ReservedCacheNodesOfferingId?': type('string'),
        'CacheNodeType?': type('string'),
        'Duration?': type('string'),
        'ProductDescription?': type('string'),
        'OfferingType?': type('string'),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string'),
        Action: type("'DescribeReservedCacheNodesOfferings'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionDescribeReservedCacheNodesOfferings: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeReservedCacheNodesOfferings',
      description: 'Lists available reserved cache node offerings.',
      successDescription: 'Success',
    })
    .input(
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeReservedCacheNodesOfferings'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  getActionDescribeServiceUpdates: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeServiceUpdates',
      description: 'Returns details of the service updates',
      successDescription: 'Success',
    })
    .input(
      type({
        'ServiceUpdateName?': type('string'),
        'ServiceUpdateStatus?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ServiceUpdateStatusSchema).array()).and(type('unknown[] <= 3')),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string'),
        Action: type("'DescribeServiceUpdates'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionDescribeServiceUpdates: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeServiceUpdates',
      description: 'Returns details of the service updates',
      successDescription: 'Success',
    })
    .input(
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeServiceUpdates'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  getActionDescribeSnapshots: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeSnapshots',
      description:
        '<p>Returns information about cluster or replication group snapshots. By default, <code>DescribeSnapshots</code> lists all of your snapshots; it can optionally describe a single snapshot, or just the snapshots associated with a particular cache cluster.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      type({
        'ReplicationGroupId?': type('string'),
        'CacheClusterId?': type('string'),
        'SnapshotName?': type('string'),
        'SnapshotSource?': type('string'),
        'Marker?': type('string'),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ShowNodeGroupConfig?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        Action: type("'DescribeSnapshots'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionDescribeSnapshots: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeSnapshots',
      description:
        '<p>Returns information about cluster or replication group snapshots. By default, <code>DescribeSnapshots</code> lists all of your snapshots; it can optionally describe a single snapshot, or just the snapshots associated with a particular cache cluster.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeSnapshots'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  getActionDescribeUpdateActions: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeUpdateActions',
      description: 'Returns details of the update actions ',
      successDescription: 'Success',
    })
    .input(
      type({
        'ServiceUpdateName?': type('string'),
        'ReplicationGroupIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).array()).and(type('unknown[] <= 20')),
        ),
        'CacheClusterIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).array()).and(type('unknown[] <= 20')),
        ),
        'Engine?': type('string'),
        'ServiceUpdateStatus?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ServiceUpdateStatusSchema).array()).and(type('unknown[] <= 3')),
        ),
        'ServiceUpdateTimeRange?': type({
          'StartTime?': type(TStampSchema).and(
            type('unknown').describe('The start time of the time range filter'),
          ),
          'EndTime?': type(TStampSchema).and(
            type('unknown').describe('The end time of the time range filter'),
          ),
        }).describe(
          'Filters update actions from the service updates that are in available status during the time range.',
        ),
        'UpdateActionStatus?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(UpdateActionStatusSchema).array()).and(type('unknown[] <= 9')),
        ),
        'ShowNodeLevelUpdateStatus?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string'),
        Action: type("'DescribeUpdateActions'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionDescribeUpdateActions: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeUpdateActions',
      description: 'Returns details of the update actions ',
      successDescription: 'Success',
    })
    .input(
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeUpdateActions'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  getActionDescribeUserGroups: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeUserGroups',
      description: 'Returns a list of user groups.',
      successDescription: 'Success',
    })
    .input(
      type({
        'UserGroupId?': type('string'),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string'),
        Action: type("'DescribeUserGroups'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionDescribeUserGroups: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeUserGroups',
      description: 'Returns a list of user groups.',
      successDescription: 'Success',
    })
    .input(
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeUserGroups'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  getActionDescribeUsers: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeUsers',
      description: 'Returns a list of users.',
      successDescription: 'Success',
    })
    .input(
      type({
        'Engine?': type('string').and(/[a-zA-Z]*/),
        'UserId?': type('string')
          .and(/[a-zA-Z][a-zA-Z0-9\-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        'Filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(FilterSchema).array(),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string'),
        Action: type("'DescribeUsers'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionDescribeUsers: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeUsers',
      description: 'Returns a list of users.',
      successDescription: 'Success',
    })
    .input(
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeUsers'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  getActionDisassociateGlobalReplicationGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=DisassociateGlobalReplicationGroup',
      description:
        'Remove a secondary cluster from the Global datastore using the Global datastore name. The secondary cluster will no longer receive updates from the primary cluster, but will remain as a standalone cluster in that Amazon region.',
      successDescription: 'Success',
    })
    .input(
      type({
        GlobalReplicationGroupId: type('string'),
        ReplicationGroupId: type('string'),
        ReplicationGroupRegion: type('string'),
        Action: type("'DisassociateGlobalReplicationGroup'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionDisassociateGlobalReplicationGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=DisassociateGlobalReplicationGroup',
      description:
        'Remove a secondary cluster from the Global datastore using the Global datastore name. The secondary cluster will no longer receive updates from the primary cluster, but will remain as a standalone cluster in that Amazon region.',
      successDescription: 'Success',
    })
    .input(
      type({ Action: type("'DisassociateGlobalReplicationGroup'"), Version: type("'2015-02-02'") }),
    ),
  getActionFailoverGlobalReplicationGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=FailoverGlobalReplicationGroup',
      description:
        'Used to failover the primary region to a secondary region. The secondary region will become primary, and all other clusters will become secondary.',
      successDescription: 'Success',
    })
    .input(
      type({
        GlobalReplicationGroupId: type('string'),
        PrimaryRegion: type('string'),
        PrimaryReplicationGroupId: type('string'),
        Action: type("'FailoverGlobalReplicationGroup'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionFailoverGlobalReplicationGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=FailoverGlobalReplicationGroup',
      description:
        'Used to failover the primary region to a secondary region. The secondary region will become primary, and all other clusters will become secondary.',
      successDescription: 'Success',
    })
    .input(
      type({ Action: type("'FailoverGlobalReplicationGroup'"), Version: type("'2015-02-02'") }),
    ),
  getActionIncreaseNodeGroupsInGlobalReplicationGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=IncreaseNodeGroupsInGlobalReplicationGroup',
      description: 'Increase the number of node groups in the Global datastore',
      successDescription: 'Success',
    })
    .input(
      type({
        GlobalReplicationGroupId: type('string'),
        NodeGroupCount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'RegionalConfigurations?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(RegionalConfigurationSchema).and('unknown')).array(),
        ),
        ApplyImmediately: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: type("'IncreaseNodeGroupsInGlobalReplicationGroup'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionIncreaseNodeGroupsInGlobalReplicationGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=IncreaseNodeGroupsInGlobalReplicationGroup',
      description: 'Increase the number of node groups in the Global datastore',
      successDescription: 'Success',
    })
    .input(
      type({
        Action: type("'IncreaseNodeGroupsInGlobalReplicationGroup'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  getActionIncreaseReplicaCount: oc
    .route({
      method: 'GET',
      path: '/#Action=IncreaseReplicaCount',
      description:
        'Dynamically increases the number of replicas in a Redis (cluster mode disabled) replication group or the number of replica nodes in one or more node groups (shards) of a Redis (cluster mode enabled) replication group. This operation is performed with no cluster down time.',
      successDescription: 'Success',
    })
    .input(
      type({
        ReplicationGroupId: type('string'),
        'NewReplicaCount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ReplicaConfiguration?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ConfigureShardSchema).and('unknown')).array(),
        ),
        ApplyImmediately: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: type("'IncreaseReplicaCount'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionIncreaseReplicaCount: oc
    .route({
      method: 'POST',
      path: '/#Action=IncreaseReplicaCount',
      description:
        'Dynamically increases the number of replicas in a Redis (cluster mode disabled) replication group or the number of replica nodes in one or more node groups (shards) of a Redis (cluster mode enabled) replication group. This operation is performed with no cluster down time.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'IncreaseReplicaCount'"), Version: type("'2015-02-02'") })),
  getActionListAllowedNodeTypeModifications: oc
    .route({
      method: 'GET',
      path: '/#Action=ListAllowedNodeTypeModifications',
      description:
        "<p>Lists all available node types that you can scale your Redis cluster's or replication group's current node type.</p> <p>When you use the <code>ModifyCacheCluster</code> or <code>ModifyReplicationGroup</code> operations to scale your cluster or replication group, the value of the <code>CacheNodeType</code> parameter must be one of the node types returned by this operation.</p>",
      successDescription: 'Success',
    })
    .input(
      type({
        'CacheClusterId?': type('string'),
        'ReplicationGroupId?': type('string'),
        Action: type("'ListAllowedNodeTypeModifications'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionListAllowedNodeTypeModifications: oc
    .route({
      method: 'POST',
      path: '/#Action=ListAllowedNodeTypeModifications',
      description:
        "<p>Lists all available node types that you can scale your Redis cluster's or replication group's current node type.</p> <p>When you use the <code>ModifyCacheCluster</code> or <code>ModifyReplicationGroup</code> operations to scale your cluster or replication group, the value of the <code>CacheNodeType</code> parameter must be one of the node types returned by this operation.</p>",
      successDescription: 'Success',
    })
    .input(
      type({ Action: type("'ListAllowedNodeTypeModifications'"), Version: type("'2015-02-02'") }),
    ),
  getActionListTagsForResource: oc
    .route({
      method: 'GET',
      path: '/#Action=ListTagsForResource',
      description:
        '<p>Lists all tags currently on a named resource.</p> <p> A tag is a key-value pair where the key and value are case-sensitive. You can use tags to categorize and track all your ElastiCache resources, with the exception of global replication group. When you add or remove tags on replication groups, those actions will be replicated to all nodes in the replication group. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/IAM.ResourceLevelPermissions.html">Resource-level permissions</a>.</p> <p>If the cluster is not in the <i>available</i> state, <code>ListTagsForResource</code> returns an error.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        ResourceName: type('string'),
        Action: type("'ListTagsForResource'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#Action=ListTagsForResource',
      description:
        '<p>Lists all tags currently on a named resource.</p> <p> A tag is a key-value pair where the key and value are case-sensitive. You can use tags to categorize and track all your ElastiCache resources, with the exception of global replication group. When you add or remove tags on replication groups, those actions will be replicated to all nodes in the replication group. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/IAM.ResourceLevelPermissions.html">Resource-level permissions</a>.</p> <p>If the cluster is not in the <i>available</i> state, <code>ListTagsForResource</code> returns an error.</p>',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'ListTagsForResource'"), Version: type("'2015-02-02'") })),
  getActionModifyCacheCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyCacheCluster',
      description:
        'Modifies the settings for a cluster. You can use this operation to change one or more cluster configuration parameters by specifying the parameters and the new values.',
      successDescription: 'Success',
    })
    .input(
      type({
        CacheClusterId: type('string'),
        'NumCacheNodes?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'CacheNodeIdsToRemove?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'AZMode?': type("'single-az' | 'cross-az'"),
        'NewAvailabilityZones?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'CacheSecurityGroupNames?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'SecurityGroupIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'PreferredMaintenanceWindow?': type('string'),
        'NotificationTopicArn?': type('string'),
        'CacheParameterGroupName?': type('string'),
        'NotificationTopicStatus?': type('string'),
        'ApplyImmediately?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'EngineVersion?': type('string'),
        'AutoMinorVersionUpgrade?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'SnapshotRetentionLimit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'SnapshotWindow?': type('string'),
        'CacheNodeType?': type('string'),
        'AuthToken?': type('string'),
        'AuthTokenUpdateStrategy?': type("'SET' | 'ROTATE' | 'DELETE'"),
        'LogDeliveryConfigurations?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(LogDeliveryConfigurationRequestSchema).and('unknown')).array(),
        ),
        'IpDiscovery?': type("'ipv4' | 'ipv6'"),
        Action: type("'ModifyCacheCluster'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionModifyCacheCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyCacheCluster',
      description:
        'Modifies the settings for a cluster. You can use this operation to change one or more cluster configuration parameters by specifying the parameters and the new values.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'ModifyCacheCluster'"), Version: type("'2015-02-02'") })),
  getActionModifyCacheParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyCacheParameterGroup',
      description:
        'Modifies the parameters of a cache parameter group. You can modify up to 20 parameters in a single request by submitting a list parameter name and value pairs.',
      successDescription: 'Success',
    })
    .input(
      type({
        CacheParameterGroupName: type('string'),
        ParameterNameValues: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ParameterNameValueSchema).and('unknown')).array(),
        ),
        Action: type("'ModifyCacheParameterGroup'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionModifyCacheParameterGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyCacheParameterGroup',
      description:
        'Modifies the parameters of a cache parameter group. You can modify up to 20 parameters in a single request by submitting a list parameter name and value pairs.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'ModifyCacheParameterGroup'"), Version: type("'2015-02-02'") })),
  getActionModifyCacheSubnetGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyCacheSubnetGroup',
      description: 'Modifies an existing cache subnet group.',
      successDescription: 'Success',
    })
    .input(
      type({
        CacheSubnetGroupName: type('string'),
        'CacheSubnetGroupDescription?': type('string'),
        'SubnetIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        Action: type("'ModifyCacheSubnetGroup'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionModifyCacheSubnetGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyCacheSubnetGroup',
      description: 'Modifies an existing cache subnet group.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'ModifyCacheSubnetGroup'"), Version: type("'2015-02-02'") })),
  getActionModifyGlobalReplicationGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyGlobalReplicationGroup',
      description: 'Modifies the settings for a Global datastore.',
      successDescription: 'Success',
    })
    .input(
      type({
        GlobalReplicationGroupId: type('string'),
        ApplyImmediately: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'CacheNodeType?': type('string'),
        'EngineVersion?': type('string'),
        'CacheParameterGroupName?': type('string'),
        'GlobalReplicationGroupDescription?': type('string'),
        'AutomaticFailoverEnabled?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        Action: type("'ModifyGlobalReplicationGroup'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionModifyGlobalReplicationGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyGlobalReplicationGroup',
      description: 'Modifies the settings for a Global datastore.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'ModifyGlobalReplicationGroup'"), Version: type("'2015-02-02'") })),
  getActionModifyReplicationGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyReplicationGroup',
      description:
        '<p>Modifies the settings for a replication group.</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/scaling-redis-cluster-mode-enabled.html">Scaling for Amazon ElastiCache for Redis (cluster mode enabled)</a> in the ElastiCache User Guide</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/APIReference/API_ModifyReplicationGroupShardConfiguration.html">ModifyReplicationGroupShardConfiguration</a> in the ElastiCache API Reference</p> </li> </ul> <note> <p>This operation is valid for Redis only.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      type({
        ReplicationGroupId: type('string'),
        'ReplicationGroupDescription?': type('string'),
        'PrimaryClusterId?': type('string'),
        'SnapshottingClusterId?': type('string'),
        'AutomaticFailoverEnabled?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'MultiAZEnabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'NodeGroupId?': type('string'),
        'CacheSecurityGroupNames?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'SecurityGroupIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'PreferredMaintenanceWindow?': type('string'),
        'NotificationTopicArn?': type('string'),
        'CacheParameterGroupName?': type('string'),
        'NotificationTopicStatus?': type('string'),
        'ApplyImmediately?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'EngineVersion?': type('string'),
        'AutoMinorVersionUpgrade?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'SnapshotRetentionLimit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'SnapshotWindow?': type('string'),
        'CacheNodeType?': type('string'),
        'AuthToken?': type('string'),
        'AuthTokenUpdateStrategy?': type("'SET' | 'ROTATE' | 'DELETE'"),
        'UserGroupIdsToAdd?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(UserGroupIdSchema).array(),
        ),
        'UserGroupIdsToRemove?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(UserGroupIdSchema).array(),
        ),
        'RemoveUserGroups?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'LogDeliveryConfigurations?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(LogDeliveryConfigurationRequestSchema).and('unknown')).array(),
        ),
        'IpDiscovery?': type("'ipv4' | 'ipv6'"),
        'TransitEncryptionEnabled?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'TransitEncryptionMode?': type("'preferred' | 'required'"),
        'ClusterMode?': type("'enabled' | 'disabled' | 'compatible'"),
        Action: type("'ModifyReplicationGroup'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionModifyReplicationGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyReplicationGroup',
      description:
        '<p>Modifies the settings for a replication group.</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/scaling-redis-cluster-mode-enabled.html">Scaling for Amazon ElastiCache for Redis (cluster mode enabled)</a> in the ElastiCache User Guide</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/APIReference/API_ModifyReplicationGroupShardConfiguration.html">ModifyReplicationGroupShardConfiguration</a> in the ElastiCache API Reference</p> </li> </ul> <note> <p>This operation is valid for Redis only.</p> </note>',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'ModifyReplicationGroup'"), Version: type("'2015-02-02'") })),
  getActionModifyReplicationGroupShardConfiguration: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyReplicationGroupShardConfiguration',
      description:
        "Modifies a replication group's shards (node groups) by allowing you to add shards, remove shards, or rebalance the keyspaces among existing shards.",
      successDescription: 'Success',
    })
    .input(
      type({
        ReplicationGroupId: type('string'),
        NodeGroupCount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        ApplyImmediately: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ReshardingConfiguration?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ReshardingConfigurationSchema).and('unknown')).array(),
        ),
        'NodeGroupsToRemove?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(AllowedNodeGroupIdSchema).and('unknown')).array(),
        ),
        'NodeGroupsToRetain?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(AllowedNodeGroupIdSchema).and('unknown')).array(),
        ),
        Action: type("'ModifyReplicationGroupShardConfiguration'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionModifyReplicationGroupShardConfiguration: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyReplicationGroupShardConfiguration',
      description:
        "Modifies a replication group's shards (node groups) by allowing you to add shards, remove shards, or rebalance the keyspaces among existing shards.",
      successDescription: 'Success',
    })
    .input(
      type({
        Action: type("'ModifyReplicationGroupShardConfiguration'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  getActionModifyUser: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyUser',
      description: 'Changes user password(s) and/or access string.',
      successDescription: 'Success',
    })
    .input(
      type({
        UserId: type('string')
          .and(/[a-zA-Z][a-zA-Z0-9\-]*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        'AccessString?': type('string').and(/.*\S.*/),
        'AppendAccessString?': type('string').and(/.*\S.*/),
        'Passwords?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).array()).and(type('unknown[] >= 1')),
        ),
        'NoPasswordRequired?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'AuthenticationMode?': type({
          'Type?': type(InputAuthenticationTypeSchema).and(
            type('unknown').describe(
              'Specifies the authentication type. Possible options are IAM authentication, password and no password.',
            ),
          ),
          'Passwords?': type(PasswordListInputSchema).and(
            type('unknown').describe(
              'Specifies the passwords to use for authentication if <code>Type</code> is set to <code>password</code>.',
            ),
          ),
        }).describe('Specifies the authentication mode to use.'),
        Action: type("'ModifyUser'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionModifyUser: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyUser',
      description: 'Changes user password(s) and/or access string.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'ModifyUser'"), Version: type("'2015-02-02'") })),
  getActionModifyUserGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyUserGroup',
      description: 'Changes the list of users that belong to the user group.',
      successDescription: 'Success',
    })
    .input(
      type({
        UserGroupId: type('string'),
        'UserIdsToAdd?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(UserIdSchema).array()).and(type('unknown[] >= 1')),
        ),
        'UserIdsToRemove?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(UserIdSchema).array()).and(type('unknown[] >= 1')),
        ),
        Action: type("'ModifyUserGroup'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionModifyUserGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyUserGroup',
      description: 'Changes the list of users that belong to the user group.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'ModifyUserGroup'"), Version: type("'2015-02-02'") })),
  getActionPurchaseReservedCacheNodesOffering: oc
    .route({
      method: 'GET',
      path: '/#Action=PurchaseReservedCacheNodesOffering',
      description:
        'Allows you to purchase a reserved cache node offering. Reserved nodes are not eligible for cancellation and are non-refundable. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/reserved-nodes.html">Managing Costs with Reserved Nodes</a> for Redis or <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/mem-ug/reserved-nodes.html">Managing Costs with Reserved Nodes</a> for Memcached.',
      successDescription: 'Success',
    })
    .input(
      type({
        ReservedCacheNodesOfferingId: type('string'),
        'ReservedCacheNodeId?': type('string'),
        'CacheNodeCount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        Action: type("'PurchaseReservedCacheNodesOffering'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionPurchaseReservedCacheNodesOffering: oc
    .route({
      method: 'POST',
      path: '/#Action=PurchaseReservedCacheNodesOffering',
      description:
        'Allows you to purchase a reserved cache node offering. Reserved nodes are not eligible for cancellation and are non-refundable. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/reserved-nodes.html">Managing Costs with Reserved Nodes</a> for Redis or <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/mem-ug/reserved-nodes.html">Managing Costs with Reserved Nodes</a> for Memcached.',
      successDescription: 'Success',
    })
    .input(
      type({ Action: type("'PurchaseReservedCacheNodesOffering'"), Version: type("'2015-02-02'") }),
    ),
  getActionRebalanceSlotsInGlobalReplicationGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=RebalanceSlotsInGlobalReplicationGroup',
      description:
        'Redistribute slots to ensure uniform distribution across existing shards in the cluster.',
      successDescription: 'Success',
    })
    .input(
      type({
        GlobalReplicationGroupId: type('string'),
        ApplyImmediately: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: type("'RebalanceSlotsInGlobalReplicationGroup'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionRebalanceSlotsInGlobalReplicationGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=RebalanceSlotsInGlobalReplicationGroup',
      description:
        'Redistribute slots to ensure uniform distribution across existing shards in the cluster.',
      successDescription: 'Success',
    })
    .input(
      type({
        Action: type("'RebalanceSlotsInGlobalReplicationGroup'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  getActionRebootCacheCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=RebootCacheCluster',
      description:
        '<p>Reboots some, or all, of the cache nodes within a provisioned cluster. This operation applies any modified cache parameter groups to the cluster. The reboot operation takes place as soon as possible, and results in a momentary outage to the cluster. During the reboot, the cluster status is set to REBOOTING.</p> <p>The reboot causes the contents of the cache (for each cache node being rebooted) to be lost.</p> <p>When the reboot is complete, a cluster event is created.</p> <p>Rebooting a cluster is currently supported on Memcached and Redis (cluster mode disabled) clusters. Rebooting is not supported on Redis (cluster mode enabled) clusters.</p> <p>If you make changes to parameters that require a Redis (cluster mode enabled) cluster reboot for the changes to be applied, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/nodes.rebooting.html">Rebooting a Cluster</a> for an alternate process.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        CacheClusterId: type('string'),
        CacheNodeIdsToReboot: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        Action: type("'RebootCacheCluster'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionRebootCacheCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=RebootCacheCluster',
      description:
        '<p>Reboots some, or all, of the cache nodes within a provisioned cluster. This operation applies any modified cache parameter groups to the cluster. The reboot operation takes place as soon as possible, and results in a momentary outage to the cluster. During the reboot, the cluster status is set to REBOOTING.</p> <p>The reboot causes the contents of the cache (for each cache node being rebooted) to be lost.</p> <p>When the reboot is complete, a cluster event is created.</p> <p>Rebooting a cluster is currently supported on Memcached and Redis (cluster mode disabled) clusters. Rebooting is not supported on Redis (cluster mode enabled) clusters.</p> <p>If you make changes to parameters that require a Redis (cluster mode enabled) cluster reboot for the changes to be applied, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/nodes.rebooting.html">Rebooting a Cluster</a> for an alternate process.</p>',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'RebootCacheCluster'"), Version: type("'2015-02-02'") })),
  getActionRemoveTagsFromResource: oc
    .route({
      method: 'GET',
      path: '/#Action=RemoveTagsFromResource',
      description:
        'Removes the tags identified by the <code>TagKeys</code> list from the named resource. A tag is a key-value pair where the key and value are case-sensitive. You can use tags to categorize and track all your ElastiCache resources, with the exception of global replication group. When you add or remove tags on replication groups, those actions will be replicated to all nodes in the replication group. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/IAM.ResourceLevelPermissions.html">Resource-level permissions</a>.',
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
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionRemoveTagsFromResource: oc
    .route({
      method: 'POST',
      path: '/#Action=RemoveTagsFromResource',
      description:
        'Removes the tags identified by the <code>TagKeys</code> list from the named resource. A tag is a key-value pair where the key and value are case-sensitive. You can use tags to categorize and track all your ElastiCache resources, with the exception of global replication group. When you add or remove tags on replication groups, those actions will be replicated to all nodes in the replication group. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/IAM.ResourceLevelPermissions.html">Resource-level permissions</a>.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'RemoveTagsFromResource'"), Version: type("'2015-02-02'") })),
  getActionResetCacheParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=ResetCacheParameterGroup',
      description:
        'Modifies the parameters of a cache parameter group to the engine or system default value. You can reset specific parameters by submitting a list of parameter names. To reset the entire cache parameter group, specify the <code>ResetAllParameters</code> and <code>CacheParameterGroupName</code> parameters.',
      successDescription: 'Success',
    })
    .input(
      type({
        CacheParameterGroupName: type('string'),
        'ResetAllParameters?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'ParameterNameValues?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ParameterNameValueSchema).and('unknown')).array(),
        ),
        Action: type("'ResetCacheParameterGroup'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionResetCacheParameterGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=ResetCacheParameterGroup',
      description:
        'Modifies the parameters of a cache parameter group to the engine or system default value. You can reset specific parameters by submitting a list of parameter names. To reset the entire cache parameter group, specify the <code>ResetAllParameters</code> and <code>CacheParameterGroupName</code> parameters.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'ResetCacheParameterGroup'"), Version: type("'2015-02-02'") })),
  getActionRevokeCacheSecurityGroupIngress: oc
    .route({
      method: 'GET',
      path: '/#Action=RevokeCacheSecurityGroupIngress',
      description:
        'Revokes ingress from a cache security group. Use this operation to disallow access from an Amazon EC2 security group that had been previously authorized.',
      successDescription: 'Success',
    })
    .input(
      type({
        CacheSecurityGroupName: type('string'),
        EC2SecurityGroupName: type('string'),
        EC2SecurityGroupOwnerId: type('string'),
        Action: type("'RevokeCacheSecurityGroupIngress'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionRevokeCacheSecurityGroupIngress: oc
    .route({
      method: 'POST',
      path: '/#Action=RevokeCacheSecurityGroupIngress',
      description:
        'Revokes ingress from a cache security group. Use this operation to disallow access from an Amazon EC2 security group that had been previously authorized.',
      successDescription: 'Success',
    })
    .input(
      type({ Action: type("'RevokeCacheSecurityGroupIngress'"), Version: type("'2015-02-02'") }),
    ),
  getActionStartMigration: oc
    .route({
      method: 'GET',
      path: '/#Action=StartMigration',
      description: 'Start the migration of data.',
      successDescription: 'Success',
    })
    .input(
      type({
        ReplicationGroupId: type('string'),
        CustomerNodeEndpointList: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(CustomerNodeEndpointSchema).array(),
        ),
        Action: type("'StartMigration'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionStartMigration: oc
    .route({
      method: 'POST',
      path: '/#Action=StartMigration',
      description: 'Start the migration of data.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'StartMigration'"), Version: type("'2015-02-02'") })),
  getActionTestFailover: oc
    .route({
      method: 'GET',
      path: '/#Action=TestFailover',
      description:
        '<p>Represents the input of a <code>TestFailover</code> operation which test automatic failover on a specified node group (called shard in the console) in a replication group (called cluster in the console).</p> <p>This API is designed for testing the behavior of your application in case of ElastiCache failover. It is not designed to be an operational tool for initiating a failover to overcome a problem you may have with the cluster. Moreover, in certain conditions such as large-scale operational events, Amazon may block this API. </p> <p class="title"> <b>Note the following</b> </p> <ul> <li> <p>A customer can use this operation to test automatic failover on up to 5 shards (called node groups in the ElastiCache API and Amazon CLI) in any rolling 24-hour period.</p> </li> <li> <p>If calling this operation on shards in different clusters (called replication groups in the API and CLI), the calls can be made concurrently.</p> <p> </p> </li> <li> <p>If calling this operation multiple times on different shards in the same Redis (cluster mode enabled) replication group, the first node replacement must complete before a subsequent call can be made.</p> </li> <li> <p>To determine whether the node replacement is complete you can check Events using the Amazon ElastiCache console, the Amazon CLI, or the ElastiCache API. Look for the following automatic failover related events, listed here in order of occurrance:</p> <ol> <li> <p>Replication group message: <code>Test Failover API called for node group &lt;node-group-id&gt;</code> </p> </li> <li> <p>Cache cluster message: <code>Failover from primary node &lt;primary-node-id&gt; to replica node &lt;node-id&gt; completed</code> </p> </li> <li> <p>Replication group message: <code>Failover from primary node &lt;primary-node-id&gt; to replica node &lt;node-id&gt; completed</code> </p> </li> <li> <p>Cache cluster message: <code>Recovering cache nodes &lt;node-id&gt;</code> </p> </li> <li> <p>Cache cluster message: <code>Finished recovery for cache nodes &lt;node-id&gt;</code> </p> </li> </ol> <p>For more information see:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/ECEvents.Viewing.html">Viewing ElastiCache Events</a> in the <i>ElastiCache User Guide</i> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/APIReference/API_DescribeEvents.html">DescribeEvents</a> in the ElastiCache API Reference</p> </li> </ul> </li> </ul> <p>Also see, <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/AutoFailover.html#auto-failover-test">Testing Multi-AZ </a> in the <i>ElastiCache User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        ReplicationGroupId: type('string'),
        NodeGroupId: type('string')
          .and(/\d+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters')),
        Action: type("'TestFailover'"),
        Version: type("'2015-02-02'"),
      }),
    ),
  postActionTestFailover: oc
    .route({
      method: 'POST',
      path: '/#Action=TestFailover',
      description:
        '<p>Represents the input of a <code>TestFailover</code> operation which test automatic failover on a specified node group (called shard in the console) in a replication group (called cluster in the console).</p> <p>This API is designed for testing the behavior of your application in case of ElastiCache failover. It is not designed to be an operational tool for initiating a failover to overcome a problem you may have with the cluster. Moreover, in certain conditions such as large-scale operational events, Amazon may block this API. </p> <p class="title"> <b>Note the following</b> </p> <ul> <li> <p>A customer can use this operation to test automatic failover on up to 5 shards (called node groups in the ElastiCache API and Amazon CLI) in any rolling 24-hour period.</p> </li> <li> <p>If calling this operation on shards in different clusters (called replication groups in the API and CLI), the calls can be made concurrently.</p> <p> </p> </li> <li> <p>If calling this operation multiple times on different shards in the same Redis (cluster mode enabled) replication group, the first node replacement must complete before a subsequent call can be made.</p> </li> <li> <p>To determine whether the node replacement is complete you can check Events using the Amazon ElastiCache console, the Amazon CLI, or the ElastiCache API. Look for the following automatic failover related events, listed here in order of occurrance:</p> <ol> <li> <p>Replication group message: <code>Test Failover API called for node group &lt;node-group-id&gt;</code> </p> </li> <li> <p>Cache cluster message: <code>Failover from primary node &lt;primary-node-id&gt; to replica node &lt;node-id&gt; completed</code> </p> </li> <li> <p>Replication group message: <code>Failover from primary node &lt;primary-node-id&gt; to replica node &lt;node-id&gt; completed</code> </p> </li> <li> <p>Cache cluster message: <code>Recovering cache nodes &lt;node-id&gt;</code> </p> </li> <li> <p>Cache cluster message: <code>Finished recovery for cache nodes &lt;node-id&gt;</code> </p> </li> </ol> <p>For more information see:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/ECEvents.Viewing.html">Viewing ElastiCache Events</a> in the <i>ElastiCache User Guide</i> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/APIReference/API_DescribeEvents.html">DescribeEvents</a> in the ElastiCache API Reference</p> </li> </ul> </li> </ul> <p>Also see, <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/AutoFailover.html#auto-failover-test">Testing Multi-AZ </a> in the <i>ElastiCache User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'TestFailover'"), Version: type("'2015-02-02'") })),
}
