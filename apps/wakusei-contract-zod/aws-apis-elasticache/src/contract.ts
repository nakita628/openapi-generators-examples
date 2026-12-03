import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        ResourceName: z.string(),
        Tags: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSchema, z.any())),
        ),
        Action: z.literal('AddTagsToResource'),
        Version: z.literal('2015-02-02'),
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
    .input(z.object({ Action: z.literal('AddTagsToResource'), Version: z.literal('2015-02-02') })),
  getActionAuthorizeCacheSecurityGroupIngress: oc
    .route({
      method: 'GET',
      path: '/#Action=AuthorizeCacheSecurityGroupIngress',
      description:
        '<p>Allows network ingress to a cache security group. Applications using ElastiCache must be running on Amazon EC2, and Amazon EC2 security groups are used as the authorization mechanism.</p> <note> <p>You cannot authorize ingress from an Amazon EC2 security group in one region to an ElastiCache cluster in another region.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        CacheSecurityGroupName: z.string(),
        EC2SecurityGroupName: z.string(),
        EC2SecurityGroupOwnerId: z.string(),
        Action: z.literal('AuthorizeCacheSecurityGroupIngress'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        Action: z.literal('AuthorizeCacheSecurityGroupIngress'),
        Version: z.literal('2015-02-02'),
      }),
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
      z.object({
        ReplicationGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema).max(20),
          )
          .exactOptional(),
        CacheClusterIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema).max(20),
          )
          .exactOptional(),
        ServiceUpdateName: z.string(),
        Action: z.literal('BatchApplyUpdateAction'),
        Version: z.literal('2015-02-02'),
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
    .input(
      z.object({ Action: z.literal('BatchApplyUpdateAction'), Version: z.literal('2015-02-02') }),
    ),
  getActionBatchStopUpdateAction: oc
    .route({
      method: 'GET',
      path: '/#Action=BatchStopUpdateAction',
      description:
        'Stop the service update. For more information on service updates and stopping them, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/stopping-self-service-updates.html">Stopping Service Updates</a>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ReplicationGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema).max(20),
          )
          .exactOptional(),
        CacheClusterIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema).max(20),
          )
          .exactOptional(),
        ServiceUpdateName: z.string(),
        Action: z.literal('BatchStopUpdateAction'),
        Version: z.literal('2015-02-02'),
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
    .input(
      z.object({ Action: z.literal('BatchStopUpdateAction'), Version: z.literal('2015-02-02') }),
    ),
  getActionCompleteMigration: oc
    .route({
      method: 'GET',
      path: '/#Action=CompleteMigration',
      description: 'Complete the migration of data.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ReplicationGroupId: z.string(),
        Force: z.stringbool().exactOptional(),
        Action: z.literal('CompleteMigration'),
        Version: z.literal('2015-02-02'),
      }),
    ),
  postActionCompleteMigration: oc
    .route({
      method: 'POST',
      path: '/#Action=CompleteMigration',
      description: 'Complete the migration of data.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('CompleteMigration'), Version: z.literal('2015-02-02') })),
  getActionCopySnapshot: oc
    .route({
      method: 'GET',
      path: '/#Action=CopySnapshot',
      description:
        '<p>Makes a copy of an existing snapshot.</p> <note> <p>This operation is valid for Redis only.</p> </note> <important> <p>Users or groups that have permissions to use the <code>CopySnapshot</code> operation can create their own Amazon S3 buckets and copy snapshots to it. To control access to your snapshots, use an IAM policy to control who has the ability to use the <code>CopySnapshot</code> operation. For more information about using IAM to control the use of ElastiCache operations, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/backups-exporting.html">Exporting Snapshots</a> and <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/IAM.html">Authentication &amp; Access Control</a>.</p> </important> <p>You could receive the following error messages.</p> <p class="title"> <b>Error Messages</b> </p> <ul> <li> <p> <b>Error Message:</b> The S3 bucket %s is outside of the region.</p> <p> <b>Solution:</b> Create an Amazon S3 bucket in the same region as your snapshot. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/backups-exporting.html#backups-exporting-create-s3-bucket">Step 1: Create an Amazon S3 Bucket</a> in the ElastiCache User Guide.</p> </li> <li> <p> <b>Error Message:</b> The S3 bucket %s does not exist.</p> <p> <b>Solution:</b> Create an Amazon S3 bucket in the same region as your snapshot. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/backups-exporting.html#backups-exporting-create-s3-bucket">Step 1: Create an Amazon S3 Bucket</a> in the ElastiCache User Guide.</p> </li> <li> <p> <b>Error Message:</b> The S3 bucket %s is not owned by the authenticated user.</p> <p> <b>Solution:</b> Create an Amazon S3 bucket in the same region as your snapshot. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/backups-exporting.html#backups-exporting-create-s3-bucket">Step 1: Create an Amazon S3 Bucket</a> in the ElastiCache User Guide.</p> </li> <li> <p> <b>Error Message:</b> The authenticated user does not have sufficient permissions to perform the desired activity.</p> <p> <b>Solution:</b> Contact your system administrator to get the needed permissions.</p> </li> <li> <p> <b>Error Message:</b> The S3 bucket %s already contains an object with key %s.</p> <p> <b>Solution:</b> Give the <code>TargetSnapshotName</code> a new and unique value. If exporting a snapshot, you could alternatively create a new Amazon S3 bucket and use this same value for <code>TargetSnapshotName</code>.</p> </li> <li> <p> <b>Error Message: </b> ElastiCache has not been granted READ permissions %s on the S3 Bucket.</p> <p> <b>Solution:</b> Add List and Read permissions on the bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/backups-exporting.html#backups-exporting-grant-access">Step 2: Grant ElastiCache Access to Your Amazon S3 Bucket</a> in the ElastiCache User Guide.</p> </li> <li> <p> <b>Error Message: </b> ElastiCache has not been granted WRITE permissions %s on the S3 Bucket.</p> <p> <b>Solution:</b> Add Upload/Delete permissions on the bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/backups-exporting.html#backups-exporting-grant-access">Step 2: Grant ElastiCache Access to Your Amazon S3 Bucket</a> in the ElastiCache User Guide.</p> </li> <li> <p> <b>Error Message: </b> ElastiCache has not been granted READ_ACP permissions %s on the S3 Bucket.</p> <p> <b>Solution:</b> Add View Permissions on the bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/backups-exporting.html#backups-exporting-grant-access">Step 2: Grant ElastiCache Access to Your Amazon S3 Bucket</a> in the ElastiCache User Guide.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SourceSnapshotName: z.string(),
        TargetSnapshotName: z.string(),
        TargetBucket: z.string().exactOptional(),
        KmsKeyId: z.string().exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('CopySnapshot'),
        Version: z.literal('2015-02-02'),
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
    .input(z.object({ Action: z.literal('CopySnapshot'), Version: z.literal('2015-02-02') })),
  getActionCreateCacheCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateCacheCluster',
      description:
        '<p>Creates a cluster. All nodes in the cluster run the same protocol-compliant cache engine software, either Memcached or Redis.</p> <p>This operation is not supported for Redis (cluster mode enabled) clusters.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        CacheClusterId: z.string(),
        ReplicationGroupId: z.string().exactOptional(),
        AZMode: z.enum(['single-az', 'cross-az']).exactOptional(),
        PreferredAvailabilityZone: z.string().exactOptional(),
        PreferredAvailabilityZones: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        NumCacheNodes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        CacheNodeType: z.string().exactOptional(),
        Engine: z.string().exactOptional(),
        EngineVersion: z.string().exactOptional(),
        CacheParameterGroupName: z.string().exactOptional(),
        CacheSubnetGroupName: z.string().exactOptional(),
        CacheSecurityGroupNames: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        SecurityGroupIds: z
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
        SnapshotArns: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        SnapshotName: z.string().exactOptional(),
        PreferredMaintenanceWindow: z.string().exactOptional(),
        Port: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        NotificationTopicArn: z.string().exactOptional(),
        AutoMinorVersionUpgrade: z.stringbool().exactOptional(),
        SnapshotRetentionLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        SnapshotWindow: z.string().exactOptional(),
        AuthToken: z.string().exactOptional(),
        OutpostMode: z.enum(['single-outpost', 'cross-outpost']).exactOptional(),
        PreferredOutpostArn: z.string().exactOptional(),
        PreferredOutpostArns: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        LogDeliveryConfigurations: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(LogDeliveryConfigurationRequestSchema, z.any())),
          )
          .exactOptional(),
        TransitEncryptionEnabled: z.stringbool().exactOptional(),
        NetworkType: z.enum(['ipv4', 'ipv6', 'dual_stack']).exactOptional(),
        IpDiscovery: z.enum(['ipv4', 'ipv6']).exactOptional(),
        Action: z.literal('CreateCacheCluster'),
        Version: z.literal('2015-02-02'),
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
    .input(z.object({ Action: z.literal('CreateCacheCluster'), Version: z.literal('2015-02-02') })),
  getActionCreateCacheParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateCacheParameterGroup',
      description:
        '<p>Creates a new Amazon ElastiCache cache parameter group. An ElastiCache cache parameter group is a collection of parameters and their values that are applied to all of the nodes in any cluster or replication group using the CacheParameterGroup.</p> <p>A newly created CacheParameterGroup is an exact duplicate of the default parameter group for the CacheParameterGroupFamily. To customize the newly created CacheParameterGroup you can change the values of specific parameters. For more information, see:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/APIReference/API_ModifyCacheParameterGroup.html">ModifyCacheParameterGroup</a> in the ElastiCache API Reference.</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/ParameterGroups.html">Parameters and Parameter Groups</a> in the ElastiCache User Guide.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        CacheParameterGroupName: z.string(),
        CacheParameterGroupFamily: z.string(),
        Description: z.string(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('CreateCacheParameterGroup'),
        Version: z.literal('2015-02-02'),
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
    .input(
      z.object({
        Action: z.literal('CreateCacheParameterGroup'),
        Version: z.literal('2015-02-02'),
      }),
    ),
  getActionCreateCacheSecurityGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateCacheSecurityGroup',
      description:
        '<p>Creates a new cache security group. Use a cache security group to control access to one or more clusters.</p> <p>Cache security groups are only used when you are creating a cluster outside of an Amazon Virtual Private Cloud (Amazon VPC). If you are creating a cluster inside of a VPC, use a cache subnet group instead. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/APIReference/API_CreateCacheSubnetGroup.html">CreateCacheSubnetGroup</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        CacheSecurityGroupName: z.string(),
        Description: z.string(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('CreateCacheSecurityGroup'),
        Version: z.literal('2015-02-02'),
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
    .input(
      z.object({ Action: z.literal('CreateCacheSecurityGroup'), Version: z.literal('2015-02-02') }),
    ),
  getActionCreateCacheSubnetGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateCacheSubnetGroup',
      description:
        '<p>Creates a new cache subnet group.</p> <p>Use this parameter only when you are creating a cluster in an Amazon Virtual Private Cloud (Amazon VPC).</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        CacheSubnetGroupName: z.string(),
        CacheSubnetGroupDescription: z.string(),
        SubnetIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        ),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('CreateCacheSubnetGroup'),
        Version: z.literal('2015-02-02'),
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
    .input(
      z.object({ Action: z.literal('CreateCacheSubnetGroup'), Version: z.literal('2015-02-02') }),
    ),
  getActionCreateGlobalReplicationGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateGlobalReplicationGroup',
      description:
        '<p>Global Datastore for Redis offers fully managed, fast, reliable and secure cross-region replication. Using Global Datastore for Redis, you can create cross-region read replica clusters for ElastiCache for Redis to enable low-latency reads and disaster recovery across regions. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Redis-Global-Datastore.html">Replication Across Regions Using Global Datastore</a>. </p> <ul> <li> <p>The <b>GlobalReplicationGroupIdSuffix</b> is the name of the Global datastore.</p> </li> <li> <p>The <b>PrimaryReplicationGroupId</b> represents the name of the primary cluster that accepts writes and will replicate updates to the secondary cluster.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        GlobalReplicationGroupIdSuffix: z.string(),
        GlobalReplicationGroupDescription: z.string().exactOptional(),
        PrimaryReplicationGroupId: z.string(),
        Action: z.literal('CreateGlobalReplicationGroup'),
        Version: z.literal('2015-02-02'),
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
    .input(
      z.object({
        Action: z.literal('CreateGlobalReplicationGroup'),
        Version: z.literal('2015-02-02'),
      }),
    ),
  getActionCreateReplicationGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateReplicationGroup',
      description:
        '<p>Creates a Redis (cluster mode disabled) or a Redis (cluster mode enabled) replication group.</p> <p>This API can be used to create a standalone regional replication group or a secondary replication group associated with a Global datastore.</p> <p>A Redis (cluster mode disabled) replication group is a collection of clusters, where one of the clusters is a read/write primary and the others are read-only replicas. Writes to the primary are asynchronously propagated to the replicas.</p> <p>A Redis cluster-mode enabled cluster is comprised of from 1 to 90 shards (API/CLI: node groups). Each shard has a primary node and up to 5 read-only replica nodes. The configuration can range from 90 shards and 0 replicas to 15 shards and 5 replicas, which is the maximum number or replicas allowed. </p> <p>The node or shard limit can be increased to a maximum of 500 per cluster if the Redis engine version is 5.0.6 or higher. For example, you can choose to configure a 500 node cluster that ranges between 83 shards (one primary and 5 replicas per shard) and 500 shards (single primary and no replicas). Make sure there are enough available IP addresses to accommodate the increase. Common pitfalls include the subnets in the subnet group have too small a CIDR range or the subnets are shared and heavily used by other clusters. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/SubnetGroups.Creating.html">Creating a Subnet Group</a>. For versions below 5.0.6, the limit is 250 per cluster.</p> <p>To request a limit increase, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_service_limits.html">Amazon Service Limits</a> and choose the limit type <b>Nodes per cluster per instance type</b>. </p> <p>When a Redis (cluster mode disabled) replication group has been successfully created, you can add one or more read replicas to it, up to a total of 5 read replicas. If you need to increase or decrease the number of node groups (console: shards), you can avail yourself of ElastiCache for Redis\' scaling. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Scaling.html">Scaling ElastiCache for Redis Clusters</a> in the <i>ElastiCache User Guide</i>.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ReplicationGroupId: z.string(),
        ReplicationGroupDescription: z.string(),
        GlobalReplicationGroupId: z.string().exactOptional(),
        PrimaryClusterId: z.string().exactOptional(),
        AutomaticFailoverEnabled: z.stringbool().exactOptional(),
        MultiAZEnabled: z.stringbool().exactOptional(),
        NumCacheClusters: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        PreferredCacheClusterAZs: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        NumNodeGroups: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ReplicasPerNodeGroup: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        NodeGroupConfiguration: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(NodeGroupConfigurationSchema, z.any())),
          )
          .exactOptional(),
        CacheNodeType: z.string().exactOptional(),
        Engine: z.string().exactOptional(),
        EngineVersion: z.string().exactOptional(),
        CacheParameterGroupName: z.string().exactOptional(),
        CacheSubnetGroupName: z.string().exactOptional(),
        CacheSecurityGroupNames: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        SecurityGroupIds: z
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
        SnapshotArns: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        SnapshotName: z.string().exactOptional(),
        PreferredMaintenanceWindow: z.string().exactOptional(),
        Port: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        NotificationTopicArn: z.string().exactOptional(),
        AutoMinorVersionUpgrade: z.stringbool().exactOptional(),
        SnapshotRetentionLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        SnapshotWindow: z.string().exactOptional(),
        AuthToken: z.string().exactOptional(),
        TransitEncryptionEnabled: z.stringbool().exactOptional(),
        AtRestEncryptionEnabled: z.stringbool().exactOptional(),
        KmsKeyId: z.string().exactOptional(),
        UserGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(UserGroupIdSchema).min(1),
          )
          .exactOptional(),
        LogDeliveryConfigurations: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(LogDeliveryConfigurationRequestSchema, z.any())),
          )
          .exactOptional(),
        DataTieringEnabled: z.stringbool().exactOptional(),
        NetworkType: z.enum(['ipv4', 'ipv6', 'dual_stack']).exactOptional(),
        IpDiscovery: z.enum(['ipv4', 'ipv6']).exactOptional(),
        TransitEncryptionMode: z.enum(['preferred', 'required']).exactOptional(),
        ClusterMode: z.enum(['enabled', 'disabled', 'compatible']).exactOptional(),
        Action: z.literal('CreateReplicationGroup'),
        Version: z.literal('2015-02-02'),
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
    .input(
      z.object({ Action: z.literal('CreateReplicationGroup'), Version: z.literal('2015-02-02') }),
    ),
  getActionCreateSnapshot: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateSnapshot',
      description:
        '<p>Creates a copy of an entire cluster or replication group at a specific moment in time.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ReplicationGroupId: z.string().exactOptional(),
        CacheClusterId: z.string().exactOptional(),
        SnapshotName: z.string(),
        KmsKeyId: z.string().exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('CreateSnapshot'),
        Version: z.literal('2015-02-02'),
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
    .input(z.object({ Action: z.literal('CreateSnapshot'), Version: z.literal('2015-02-02') })),
  getActionCreateUser: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateUser',
      description:
        'For Redis engine version 6.0 onwards: Creates a Redis user. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        UserId: z
          .string()
          .regex(/[a-zA-Z][a-zA-Z0-9\-]*/)
          .min(1),
        UserName: z.string().min(1),
        Engine: z.string().regex(/[a-zA-Z]*/),
        Passwords: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema).min(1),
          )
          .exactOptional(),
        AccessString: z.string().regex(/.*\S.*/),
        NoPasswordRequired: z.stringbool().exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .exactOptional(),
        AuthenticationMode: z
          .object({
            Type: z
              .intersection(
                InputAuthenticationTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the authentication type. Possible options are IAM authentication, password and no password.',
                  }),
              )
              .exactOptional(),
            Passwords: z
              .intersection(
                PasswordListInputSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the passwords to use for authentication if <code>Type</code> is set to <code>password</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies the authentication mode to use.' })
          .exactOptional(),
        Action: z.literal('CreateUser'),
        Version: z.literal('2015-02-02'),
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
    .input(z.object({ Action: z.literal('CreateUser'), Version: z.literal('2015-02-02') })),
  getActionCreateUserGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateUserGroup',
      description:
        'For Redis engine version 6.0 onwards: Creates a Redis user group. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a> ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        UserGroupId: z.string(),
        Engine: z.string().regex(/[a-zA-Z]*/),
        UserIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(UserIdSchema).min(1),
          )
          .exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('CreateUserGroup'),
        Version: z.literal('2015-02-02'),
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
    .input(z.object({ Action: z.literal('CreateUserGroup'), Version: z.literal('2015-02-02') })),
  getActionDecreaseNodeGroupsInGlobalReplicationGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=DecreaseNodeGroupsInGlobalReplicationGroup',
      description: 'Decreases the number of node groups in a Global datastore',
      successDescription: 'Success',
    })
    .input(
      z.object({
        GlobalReplicationGroupId: z.string(),
        NodeGroupCount: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        GlobalNodeGroupsToRemove: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        GlobalNodeGroupsToRetain: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        ApplyImmediately: z.stringbool(),
        Action: z.literal('DecreaseNodeGroupsInGlobalReplicationGroup'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        Action: z.literal('DecreaseNodeGroupsInGlobalReplicationGroup'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        ReplicationGroupId: z.string(),
        NewReplicaCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ReplicaConfiguration: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(ConfigureShardSchema, z.any())),
          )
          .exactOptional(),
        ReplicasToRemove: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        ApplyImmediately: z.stringbool(),
        Action: z.literal('DecreaseReplicaCount'),
        Version: z.literal('2015-02-02'),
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
    .input(
      z.object({ Action: z.literal('DecreaseReplicaCount'), Version: z.literal('2015-02-02') }),
    ),
  getActionDeleteCacheCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteCacheCluster',
      description:
        '<p>Deletes a previously provisioned cluster. <code>DeleteCacheCluster</code> deletes all associated cache nodes, node endpoints and the cluster itself. When you receive a successful response from this operation, Amazon ElastiCache immediately begins deleting the cluster; you cannot cancel or revert this operation.</p> <p>This operation is not valid for:</p> <ul> <li> <p>Redis (cluster mode enabled) clusters</p> </li> <li> <p>Redis (cluster mode disabled) clusters</p> </li> <li> <p>A cluster that is the last read replica of a replication group</p> </li> <li> <p>A cluster that is the primary node of a replication group</p> </li> <li> <p>A node group (shard) that has Multi-AZ mode enabled</p> </li> <li> <p>A cluster from a Redis (cluster mode enabled) replication group</p> </li> <li> <p>A cluster that is not in the <code>available</code> state</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        CacheClusterId: z.string(),
        FinalSnapshotIdentifier: z.string().exactOptional(),
        Action: z.literal('DeleteCacheCluster'),
        Version: z.literal('2015-02-02'),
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
    .input(z.object({ Action: z.literal('DeleteCacheCluster'), Version: z.literal('2015-02-02') })),
  getActionDeleteCacheParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteCacheParameterGroup',
      description:
        'Deletes the specified cache parameter group. You cannot delete a cache parameter group if it is associated with any cache clusters. You cannot delete the default cache parameter groups in your account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        CacheParameterGroupName: z.string(),
        Action: z.literal('DeleteCacheParameterGroup'),
        Version: z.literal('2015-02-02'),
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
    .input(
      z.object({
        Action: z.literal('DeleteCacheParameterGroup'),
        Version: z.literal('2015-02-02'),
      }),
    ),
  getActionDeleteCacheSecurityGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteCacheSecurityGroup',
      description:
        '<p>Deletes a cache security group.</p> <note> <p>You cannot delete a cache security group if it is associated with any clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        CacheSecurityGroupName: z.string(),
        Action: z.literal('DeleteCacheSecurityGroup'),
        Version: z.literal('2015-02-02'),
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
    .input(
      z.object({ Action: z.literal('DeleteCacheSecurityGroup'), Version: z.literal('2015-02-02') }),
    ),
  getActionDeleteCacheSubnetGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteCacheSubnetGroup',
      description:
        '<p>Deletes a cache subnet group.</p> <note> <p>You cannot delete a default cache subnet group or one that is associated with any clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        CacheSubnetGroupName: z.string(),
        Action: z.literal('DeleteCacheSubnetGroup'),
        Version: z.literal('2015-02-02'),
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
    .input(
      z.object({ Action: z.literal('DeleteCacheSubnetGroup'), Version: z.literal('2015-02-02') }),
    ),
  getActionDeleteGlobalReplicationGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteGlobalReplicationGroup',
      description:
        '<p>Deleting a Global datastore is a two-step process: </p> <ul> <li> <p>First, you must <a>DisassociateGlobalReplicationGroup</a> to remove the secondary clusters in the Global datastore.</p> </li> <li> <p>Once the Global datastore contains only the primary cluster, you can use the <code>DeleteGlobalReplicationGroup</code> API to delete the Global datastore while retainining the primary cluster using <code>RetainPrimaryReplicationGroup=true</code>.</p> </li> </ul> <p>Since the Global Datastore has only a primary cluster, you can delete the Global Datastore while retaining the primary by setting <code>RetainPrimaryReplicationGroup=true</code>. The primary cluster is never deleted when deleting a Global Datastore. It can only be deleted when it no longer is associated with any Global Datastore.</p> <p>When you receive a successful response from this operation, Amazon ElastiCache immediately begins deleting the selected resources; you cannot cancel or revert this operation.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        GlobalReplicationGroupId: z.string(),
        RetainPrimaryReplicationGroup: z.stringbool(),
        Action: z.literal('DeleteGlobalReplicationGroup'),
        Version: z.literal('2015-02-02'),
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
    .input(
      z.object({
        Action: z.literal('DeleteGlobalReplicationGroup'),
        Version: z.literal('2015-02-02'),
      }),
    ),
  getActionDeleteReplicationGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteReplicationGroup',
      description:
        '<p>Deletes an existing replication group. By default, this operation deletes the entire replication group, including the primary/primaries and all of the read replicas. If the replication group has only one primary, you can optionally delete only the read replicas, while retaining the primary by setting <code>RetainPrimaryCluster=true</code>.</p> <p>When you receive a successful response from this operation, Amazon ElastiCache immediately begins deleting the selected resources; you cannot cancel or revert this operation.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ReplicationGroupId: z.string(),
        RetainPrimaryCluster: z.stringbool().exactOptional(),
        FinalSnapshotIdentifier: z.string().exactOptional(),
        Action: z.literal('DeleteReplicationGroup'),
        Version: z.literal('2015-02-02'),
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
    .input(
      z.object({ Action: z.literal('DeleteReplicationGroup'), Version: z.literal('2015-02-02') }),
    ),
  getActionDeleteSnapshot: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteSnapshot',
      description:
        '<p>Deletes an existing snapshot. When you receive a successful response from this operation, ElastiCache immediately begins deleting the snapshot; you cannot cancel or revert this operation.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SnapshotName: z.string(),
        Action: z.literal('DeleteSnapshot'),
        Version: z.literal('2015-02-02'),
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
    .input(z.object({ Action: z.literal('DeleteSnapshot'), Version: z.literal('2015-02-02') })),
  getActionDeleteUser: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteUser',
      description:
        'For Redis engine version 6.0 onwards: Deletes a user. The user will be removed from all user groups and in turn removed from all replication groups. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a>. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        UserId: z
          .string()
          .regex(/[a-zA-Z][a-zA-Z0-9\-]*/)
          .min(1),
        Action: z.literal('DeleteUser'),
        Version: z.literal('2015-02-02'),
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
    .input(z.object({ Action: z.literal('DeleteUser'), Version: z.literal('2015-02-02') })),
  getActionDeleteUserGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteUserGroup',
      description:
        'For Redis engine version 6.0 onwards: Deletes a user group. The user group must first be disassociated from the replication group before it can be deleted. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a>. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        UserGroupId: z.string(),
        Action: z.literal('DeleteUserGroup'),
        Version: z.literal('2015-02-02'),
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
    .input(z.object({ Action: z.literal('DeleteUserGroup'), Version: z.literal('2015-02-02') })),
  getActionDescribeCacheClusters: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeCacheClusters',
      description:
        '<p>Returns information about all provisioned clusters if no cluster identifier is specified, or about a specific cache cluster if a cluster identifier is supplied.</p> <p>By default, abbreviated information about the clusters is returned. You can use the optional <i>ShowCacheNodeInfo</i> flag to retrieve detailed information about the cache nodes associated with the clusters. These details include the DNS address and port for the cache node endpoint.</p> <p>If the cluster is in the <i>creating</i> state, only cluster-level information is displayed until all of the nodes are successfully provisioned.</p> <p>If the cluster is in the <i>deleting</i> state, only cluster-level information is displayed.</p> <p>If cache nodes are currently being added to the cluster, node endpoint information and creation time for the additional nodes are not displayed until they are completely provisioned. When the cluster state is <i>available</i>, the cluster is ready for use.</p> <p>If cache nodes are currently being removed from the cluster, no endpoint information for the removed nodes is displayed.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        CacheClusterId: z.string().exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().exactOptional(),
        ShowCacheNodeInfo: z.stringbool().exactOptional(),
        ShowCacheClustersNotInReplicationGroups: z.stringbool().exactOptional(),
        Action: z.literal('DescribeCacheClusters'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeCacheClusters'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        Engine: z.string().exactOptional(),
        EngineVersion: z.string().exactOptional(),
        CacheParameterGroupFamily: z.string().exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().exactOptional(),
        DefaultOnly: z.stringbool().exactOptional(),
        Action: z.literal('DescribeCacheEngineVersions'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeCacheEngineVersions'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        CacheParameterGroupName: z.string().exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeCacheParameterGroups'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeCacheParameterGroups'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        CacheParameterGroupName: z.string(),
        Source: z.string().exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeCacheParameters'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeCacheParameters'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        CacheSecurityGroupName: z.string().exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeCacheSecurityGroups'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeCacheSecurityGroups'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        CacheSubnetGroupName: z.string().exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeCacheSubnetGroups'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeCacheSubnetGroups'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        CacheParameterGroupFamily: z.string(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeEngineDefaultParameters'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeEngineDefaultParameters'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        SourceIdentifier: z.string().exactOptional(),
        SourceType: z
          .enum([
            'cache-cluster',
            'cache-parameter-group',
            'cache-security-group',
            'cache-subnet-group',
            'replication-group',
            'user',
            'user-group',
          ])
          .exactOptional(),
        StartTime: z.iso.datetime({ offset: true }).exactOptional(),
        EndTime: z.iso.datetime({ offset: true }).exactOptional(),
        Duration: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeEvents'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeEvents'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        GlobalReplicationGroupId: z.string().exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().exactOptional(),
        ShowMemberInfo: z.stringbool().exactOptional(),
        Action: z.literal('DescribeGlobalReplicationGroups'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeGlobalReplicationGroups'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        ReplicationGroupId: z.string().exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeReplicationGroups'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeReplicationGroups'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        ReservedCacheNodeId: z.string().exactOptional(),
        ReservedCacheNodesOfferingId: z.string().exactOptional(),
        CacheNodeType: z.string().exactOptional(),
        Duration: z.string().exactOptional(),
        ProductDescription: z.string().exactOptional(),
        OfferingType: z.string().exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeReservedCacheNodes'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeReservedCacheNodes'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        ReservedCacheNodesOfferingId: z.string().exactOptional(),
        CacheNodeType: z.string().exactOptional(),
        Duration: z.string().exactOptional(),
        ProductDescription: z.string().exactOptional(),
        OfferingType: z.string().exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeReservedCacheNodesOfferings'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeReservedCacheNodesOfferings'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        ServiceUpdateName: z.string().exactOptional(),
        ServiceUpdateStatus: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ServiceUpdateStatusSchema).max(3),
          )
          .exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeServiceUpdates'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeServiceUpdates'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        ReplicationGroupId: z.string().exactOptional(),
        CacheClusterId: z.string().exactOptional(),
        SnapshotName: z.string().exactOptional(),
        SnapshotSource: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ShowNodeGroupConfig: z.stringbool().exactOptional(),
        Action: z.literal('DescribeSnapshots'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeSnapshots'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        ServiceUpdateName: z.string().exactOptional(),
        ReplicationGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema).max(20),
          )
          .exactOptional(),
        CacheClusterIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema).max(20),
          )
          .exactOptional(),
        Engine: z.string().exactOptional(),
        ServiceUpdateStatus: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ServiceUpdateStatusSchema).max(3),
          )
          .exactOptional(),
        ServiceUpdateTimeRange: z
          .object({
            StartTime: z
              .intersection(
                TStampSchema,
                z.any().meta({ description: 'The start time of the time range filter' }),
              )
              .exactOptional(),
            EndTime: z
              .intersection(
                TStampSchema,
                z.any().meta({ description: 'The end time of the time range filter' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Filters update actions from the service updates that are in available status during the time range.',
          })
          .exactOptional(),
        UpdateActionStatus: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(UpdateActionStatusSchema).max(9),
          )
          .exactOptional(),
        ShowNodeLevelUpdateStatus: z.stringbool().exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeUpdateActions'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeUpdateActions'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        UserGroupId: z.string().exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeUserGroups'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeUserGroups'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        Engine: z
          .string()
          .regex(/[a-zA-Z]*/)
          .exactOptional(),
        UserId: z
          .string()
          .regex(/[a-zA-Z][a-zA-Z0-9\-]*/)
          .min(1)
          .exactOptional(),
        Filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(FilterSchema),
          )
          .exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeUsers'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeUsers'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        GlobalReplicationGroupId: z.string(),
        ReplicationGroupId: z.string(),
        ReplicationGroupRegion: z.string(),
        Action: z.literal('DisassociateGlobalReplicationGroup'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        Action: z.literal('DisassociateGlobalReplicationGroup'),
        Version: z.literal('2015-02-02'),
      }),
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
      z.object({
        GlobalReplicationGroupId: z.string(),
        PrimaryRegion: z.string(),
        PrimaryReplicationGroupId: z.string(),
        Action: z.literal('FailoverGlobalReplicationGroup'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        Action: z.literal('FailoverGlobalReplicationGroup'),
        Version: z.literal('2015-02-02'),
      }),
    ),
  getActionIncreaseNodeGroupsInGlobalReplicationGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=IncreaseNodeGroupsInGlobalReplicationGroup',
      description: 'Increase the number of node groups in the Global datastore',
      successDescription: 'Success',
    })
    .input(
      z.object({
        GlobalReplicationGroupId: z.string(),
        NodeGroupCount: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        RegionalConfigurations: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(RegionalConfigurationSchema, z.any())),
          )
          .exactOptional(),
        ApplyImmediately: z.stringbool(),
        Action: z.literal('IncreaseNodeGroupsInGlobalReplicationGroup'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        Action: z.literal('IncreaseNodeGroupsInGlobalReplicationGroup'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        ReplicationGroupId: z.string(),
        NewReplicaCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ReplicaConfiguration: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(ConfigureShardSchema, z.any())),
          )
          .exactOptional(),
        ApplyImmediately: z.stringbool(),
        Action: z.literal('IncreaseReplicaCount'),
        Version: z.literal('2015-02-02'),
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
    .input(
      z.object({ Action: z.literal('IncreaseReplicaCount'), Version: z.literal('2015-02-02') }),
    ),
  getActionListAllowedNodeTypeModifications: oc
    .route({
      method: 'GET',
      path: '/#Action=ListAllowedNodeTypeModifications',
      description:
        "<p>Lists all available node types that you can scale your Redis cluster's or replication group's current node type.</p> <p>When you use the <code>ModifyCacheCluster</code> or <code>ModifyReplicationGroup</code> operations to scale your cluster or replication group, the value of the <code>CacheNodeType</code> parameter must be one of the node types returned by this operation.</p>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        CacheClusterId: z.string().exactOptional(),
        ReplicationGroupId: z.string().exactOptional(),
        Action: z.literal('ListAllowedNodeTypeModifications'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        Action: z.literal('ListAllowedNodeTypeModifications'),
        Version: z.literal('2015-02-02'),
      }),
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
      z.object({
        ResourceName: z.string(),
        Action: z.literal('ListTagsForResource'),
        Version: z.literal('2015-02-02'),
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
    .input(
      z.object({ Action: z.literal('ListTagsForResource'), Version: z.literal('2015-02-02') }),
    ),
  getActionModifyCacheCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyCacheCluster',
      description:
        'Modifies the settings for a cluster. You can use this operation to change one or more cluster configuration parameters by specifying the parameters and the new values.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        CacheClusterId: z.string(),
        NumCacheNodes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        CacheNodeIdsToRemove: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        AZMode: z.enum(['single-az', 'cross-az']).exactOptional(),
        NewAvailabilityZones: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        CacheSecurityGroupNames: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        SecurityGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        PreferredMaintenanceWindow: z.string().exactOptional(),
        NotificationTopicArn: z.string().exactOptional(),
        CacheParameterGroupName: z.string().exactOptional(),
        NotificationTopicStatus: z.string().exactOptional(),
        ApplyImmediately: z.stringbool().exactOptional(),
        EngineVersion: z.string().exactOptional(),
        AutoMinorVersionUpgrade: z.stringbool().exactOptional(),
        SnapshotRetentionLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        SnapshotWindow: z.string().exactOptional(),
        CacheNodeType: z.string().exactOptional(),
        AuthToken: z.string().exactOptional(),
        AuthTokenUpdateStrategy: z.enum(['SET', 'ROTATE', 'DELETE']).exactOptional(),
        LogDeliveryConfigurations: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(LogDeliveryConfigurationRequestSchema, z.any())),
          )
          .exactOptional(),
        IpDiscovery: z.enum(['ipv4', 'ipv6']).exactOptional(),
        Action: z.literal('ModifyCacheCluster'),
        Version: z.literal('2015-02-02'),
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
    .input(z.object({ Action: z.literal('ModifyCacheCluster'), Version: z.literal('2015-02-02') })),
  getActionModifyCacheParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyCacheParameterGroup',
      description:
        'Modifies the parameters of a cache parameter group. You can modify up to 20 parameters in a single request by submitting a list parameter name and value pairs.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        CacheParameterGroupName: z.string(),
        ParameterNameValues: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(ParameterNameValueSchema, z.any())),
        ),
        Action: z.literal('ModifyCacheParameterGroup'),
        Version: z.literal('2015-02-02'),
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
    .input(
      z.object({
        Action: z.literal('ModifyCacheParameterGroup'),
        Version: z.literal('2015-02-02'),
      }),
    ),
  getActionModifyCacheSubnetGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyCacheSubnetGroup',
      description: 'Modifies an existing cache subnet group.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        CacheSubnetGroupName: z.string(),
        CacheSubnetGroupDescription: z.string().exactOptional(),
        SubnetIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('ModifyCacheSubnetGroup'),
        Version: z.literal('2015-02-02'),
      }),
    ),
  postActionModifyCacheSubnetGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyCacheSubnetGroup',
      description: 'Modifies an existing cache subnet group.',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('ModifyCacheSubnetGroup'), Version: z.literal('2015-02-02') }),
    ),
  getActionModifyGlobalReplicationGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyGlobalReplicationGroup',
      description: 'Modifies the settings for a Global datastore.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        GlobalReplicationGroupId: z.string(),
        ApplyImmediately: z.stringbool(),
        CacheNodeType: z.string().exactOptional(),
        EngineVersion: z.string().exactOptional(),
        CacheParameterGroupName: z.string().exactOptional(),
        GlobalReplicationGroupDescription: z.string().exactOptional(),
        AutomaticFailoverEnabled: z.stringbool().exactOptional(),
        Action: z.literal('ModifyGlobalReplicationGroup'),
        Version: z.literal('2015-02-02'),
      }),
    ),
  postActionModifyGlobalReplicationGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyGlobalReplicationGroup',
      description: 'Modifies the settings for a Global datastore.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('ModifyGlobalReplicationGroup'),
        Version: z.literal('2015-02-02'),
      }),
    ),
  getActionModifyReplicationGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyReplicationGroup',
      description:
        '<p>Modifies the settings for a replication group.</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/scaling-redis-cluster-mode-enabled.html">Scaling for Amazon ElastiCache for Redis (cluster mode enabled)</a> in the ElastiCache User Guide</p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/APIReference/API_ModifyReplicationGroupShardConfiguration.html">ModifyReplicationGroupShardConfiguration</a> in the ElastiCache API Reference</p> </li> </ul> <note> <p>This operation is valid for Redis only.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ReplicationGroupId: z.string(),
        ReplicationGroupDescription: z.string().exactOptional(),
        PrimaryClusterId: z.string().exactOptional(),
        SnapshottingClusterId: z.string().exactOptional(),
        AutomaticFailoverEnabled: z.stringbool().exactOptional(),
        MultiAZEnabled: z.stringbool().exactOptional(),
        NodeGroupId: z.string().exactOptional(),
        CacheSecurityGroupNames: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        SecurityGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        PreferredMaintenanceWindow: z.string().exactOptional(),
        NotificationTopicArn: z.string().exactOptional(),
        CacheParameterGroupName: z.string().exactOptional(),
        NotificationTopicStatus: z.string().exactOptional(),
        ApplyImmediately: z.stringbool().exactOptional(),
        EngineVersion: z.string().exactOptional(),
        AutoMinorVersionUpgrade: z.stringbool().exactOptional(),
        SnapshotRetentionLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        SnapshotWindow: z.string().exactOptional(),
        CacheNodeType: z.string().exactOptional(),
        AuthToken: z.string().exactOptional(),
        AuthTokenUpdateStrategy: z.enum(['SET', 'ROTATE', 'DELETE']).exactOptional(),
        UserGroupIdsToAdd: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(UserGroupIdSchema),
          )
          .exactOptional(),
        UserGroupIdsToRemove: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(UserGroupIdSchema),
          )
          .exactOptional(),
        RemoveUserGroups: z.stringbool().exactOptional(),
        LogDeliveryConfigurations: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(LogDeliveryConfigurationRequestSchema, z.any())),
          )
          .exactOptional(),
        IpDiscovery: z.enum(['ipv4', 'ipv6']).exactOptional(),
        TransitEncryptionEnabled: z.stringbool().exactOptional(),
        TransitEncryptionMode: z.enum(['preferred', 'required']).exactOptional(),
        ClusterMode: z.enum(['enabled', 'disabled', 'compatible']).exactOptional(),
        Action: z.literal('ModifyReplicationGroup'),
        Version: z.literal('2015-02-02'),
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
    .input(
      z.object({ Action: z.literal('ModifyReplicationGroup'), Version: z.literal('2015-02-02') }),
    ),
  getActionModifyReplicationGroupShardConfiguration: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyReplicationGroupShardConfiguration',
      description:
        "Modifies a replication group's shards (node groups) by allowing you to add shards, remove shards, or rebalance the keyspaces among existing shards.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        ReplicationGroupId: z.string(),
        NodeGroupCount: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        ApplyImmediately: z.stringbool(),
        ReshardingConfiguration: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(ReshardingConfigurationSchema, z.any())),
          )
          .exactOptional(),
        NodeGroupsToRemove: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(AllowedNodeGroupIdSchema, z.any())),
          )
          .exactOptional(),
        NodeGroupsToRetain: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(AllowedNodeGroupIdSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('ModifyReplicationGroupShardConfiguration'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        Action: z.literal('ModifyReplicationGroupShardConfiguration'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        UserId: z
          .string()
          .regex(/[a-zA-Z][a-zA-Z0-9\-]*/)
          .min(1),
        AccessString: z
          .string()
          .regex(/.*\S.*/)
          .exactOptional(),
        AppendAccessString: z
          .string()
          .regex(/.*\S.*/)
          .exactOptional(),
        Passwords: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema).min(1),
          )
          .exactOptional(),
        NoPasswordRequired: z.stringbool().exactOptional(),
        AuthenticationMode: z
          .object({
            Type: z
              .intersection(
                InputAuthenticationTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the authentication type. Possible options are IAM authentication, password and no password.',
                  }),
              )
              .exactOptional(),
            Passwords: z
              .intersection(
                PasswordListInputSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Specifies the passwords to use for authentication if <code>Type</code> is set to <code>password</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Specifies the authentication mode to use.' })
          .exactOptional(),
        Action: z.literal('ModifyUser'),
        Version: z.literal('2015-02-02'),
      }),
    ),
  postActionModifyUser: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyUser',
      description: 'Changes user password(s) and/or access string.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('ModifyUser'), Version: z.literal('2015-02-02') })),
  getActionModifyUserGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyUserGroup',
      description: 'Changes the list of users that belong to the user group.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        UserGroupId: z.string(),
        UserIdsToAdd: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(UserIdSchema).min(1),
          )
          .exactOptional(),
        UserIdsToRemove: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(UserIdSchema).min(1),
          )
          .exactOptional(),
        Action: z.literal('ModifyUserGroup'),
        Version: z.literal('2015-02-02'),
      }),
    ),
  postActionModifyUserGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyUserGroup',
      description: 'Changes the list of users that belong to the user group.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('ModifyUserGroup'), Version: z.literal('2015-02-02') })),
  getActionPurchaseReservedCacheNodesOffering: oc
    .route({
      method: 'GET',
      path: '/#Action=PurchaseReservedCacheNodesOffering',
      description:
        'Allows you to purchase a reserved cache node offering. Reserved nodes are not eligible for cancellation and are non-refundable. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/reserved-nodes.html">Managing Costs with Reserved Nodes</a> for Redis or <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/mem-ug/reserved-nodes.html">Managing Costs with Reserved Nodes</a> for Memcached.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ReservedCacheNodesOfferingId: z.string(),
        ReservedCacheNodeId: z.string().exactOptional(),
        CacheNodeCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('PurchaseReservedCacheNodesOffering'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        Action: z.literal('PurchaseReservedCacheNodesOffering'),
        Version: z.literal('2015-02-02'),
      }),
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
      z.object({
        GlobalReplicationGroupId: z.string(),
        ApplyImmediately: z.stringbool(),
        Action: z.literal('RebalanceSlotsInGlobalReplicationGroup'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        Action: z.literal('RebalanceSlotsInGlobalReplicationGroup'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        CacheClusterId: z.string(),
        CacheNodeIdsToReboot: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        ),
        Action: z.literal('RebootCacheCluster'),
        Version: z.literal('2015-02-02'),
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
    .input(z.object({ Action: z.literal('RebootCacheCluster'), Version: z.literal('2015-02-02') })),
  getActionRemoveTagsFromResource: oc
    .route({
      method: 'GET',
      path: '/#Action=RemoveTagsFromResource',
      description:
        'Removes the tags identified by the <code>TagKeys</code> list from the named resource. A tag is a key-value pair where the key and value are case-sensitive. You can use tags to categorize and track all your ElastiCache resources, with the exception of global replication group. When you add or remove tags on replication groups, those actions will be replicated to all nodes in the replication group. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/IAM.ResourceLevelPermissions.html">Resource-level permissions</a>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ResourceName: z.string(),
        TagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        ),
        Action: z.literal('RemoveTagsFromResource'),
        Version: z.literal('2015-02-02'),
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
    .input(
      z.object({ Action: z.literal('RemoveTagsFromResource'), Version: z.literal('2015-02-02') }),
    ),
  getActionResetCacheParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=ResetCacheParameterGroup',
      description:
        'Modifies the parameters of a cache parameter group to the engine or system default value. You can reset specific parameters by submitting a list of parameter names. To reset the entire cache parameter group, specify the <code>ResetAllParameters</code> and <code>CacheParameterGroupName</code> parameters.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        CacheParameterGroupName: z.string(),
        ResetAllParameters: z.stringbool().exactOptional(),
        ParameterNameValues: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(ParameterNameValueSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('ResetCacheParameterGroup'),
        Version: z.literal('2015-02-02'),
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
    .input(
      z.object({ Action: z.literal('ResetCacheParameterGroup'), Version: z.literal('2015-02-02') }),
    ),
  getActionRevokeCacheSecurityGroupIngress: oc
    .route({
      method: 'GET',
      path: '/#Action=RevokeCacheSecurityGroupIngress',
      description:
        'Revokes ingress from a cache security group. Use this operation to disallow access from an Amazon EC2 security group that had been previously authorized.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        CacheSecurityGroupName: z.string(),
        EC2SecurityGroupName: z.string(),
        EC2SecurityGroupOwnerId: z.string(),
        Action: z.literal('RevokeCacheSecurityGroupIngress'),
        Version: z.literal('2015-02-02'),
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
      z.object({
        Action: z.literal('RevokeCacheSecurityGroupIngress'),
        Version: z.literal('2015-02-02'),
      }),
    ),
  getActionStartMigration: oc
    .route({
      method: 'GET',
      path: '/#Action=StartMigration',
      description: 'Start the migration of data.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ReplicationGroupId: z.string(),
        CustomerNodeEndpointList: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(CustomerNodeEndpointSchema),
        ),
        Action: z.literal('StartMigration'),
        Version: z.literal('2015-02-02'),
      }),
    ),
  postActionStartMigration: oc
    .route({
      method: 'POST',
      path: '/#Action=StartMigration',
      description: 'Start the migration of data.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('StartMigration'), Version: z.literal('2015-02-02') })),
  getActionTestFailover: oc
    .route({
      method: 'GET',
      path: '/#Action=TestFailover',
      description:
        '<p>Represents the input of a <code>TestFailover</code> operation which test automatic failover on a specified node group (called shard in the console) in a replication group (called cluster in the console).</p> <p>This API is designed for testing the behavior of your application in case of ElastiCache failover. It is not designed to be an operational tool for initiating a failover to overcome a problem you may have with the cluster. Moreover, in certain conditions such as large-scale operational events, Amazon may block this API. </p> <p class="title"> <b>Note the following</b> </p> <ul> <li> <p>A customer can use this operation to test automatic failover on up to 5 shards (called node groups in the ElastiCache API and Amazon CLI) in any rolling 24-hour period.</p> </li> <li> <p>If calling this operation on shards in different clusters (called replication groups in the API and CLI), the calls can be made concurrently.</p> <p> </p> </li> <li> <p>If calling this operation multiple times on different shards in the same Redis (cluster mode enabled) replication group, the first node replacement must complete before a subsequent call can be made.</p> </li> <li> <p>To determine whether the node replacement is complete you can check Events using the Amazon ElastiCache console, the Amazon CLI, or the ElastiCache API. Look for the following automatic failover related events, listed here in order of occurrance:</p> <ol> <li> <p>Replication group message: <code>Test Failover API called for node group &lt;node-group-id&gt;</code> </p> </li> <li> <p>Cache cluster message: <code>Failover from primary node &lt;primary-node-id&gt; to replica node &lt;node-id&gt; completed</code> </p> </li> <li> <p>Replication group message: <code>Failover from primary node &lt;primary-node-id&gt; to replica node &lt;node-id&gt; completed</code> </p> </li> <li> <p>Cache cluster message: <code>Recovering cache nodes &lt;node-id&gt;</code> </p> </li> <li> <p>Cache cluster message: <code>Finished recovery for cache nodes &lt;node-id&gt;</code> </p> </li> </ol> <p>For more information see:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/ECEvents.Viewing.html">Viewing ElastiCache Events</a> in the <i>ElastiCache User Guide</i> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/APIReference/API_DescribeEvents.html">DescribeEvents</a> in the ElastiCache API Reference</p> </li> </ul> </li> </ul> <p>Also see, <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/AutoFailover.html#auto-failover-test">Testing Multi-AZ </a> in the <i>ElastiCache User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ReplicationGroupId: z.string(),
        NodeGroupId: z.string().regex(/\d+/).min(1).max(4),
        Action: z.literal('TestFailover'),
        Version: z.literal('2015-02-02'),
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
    .input(z.object({ Action: z.literal('TestFailover'), Version: z.literal('2015-02-02') })),
}
