import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  FilterSchema,
  LogTypeListSchema,
  ParameterSchema,
  StringSchema,
  TagSchema,
} from './components'

export const contract = {
  getActionAddSourceIdentifierToSubscription: oc
    .route({
      method: 'GET',
      path: '/#Action=AddSourceIdentifierToSubscription',
      description: 'Adds a source identifier to an existing event notification subscription.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SubscriptionName: z.string(),
        SourceIdentifier: z.string(),
        Action: z.literal('AddSourceIdentifierToSubscription'),
        Version: z.literal('2014-10-31'),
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
      z.object({
        Action: z.literal('AddSourceIdentifierToSubscription'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionAddTagsToResource: oc
    .route({
      method: 'GET',
      path: '/#Action=AddTagsToResource',
      description:
        'Adds metadata tags to an Amazon DocumentDB resource. You can use these tags with cost allocation reporting to track costs that are associated with Amazon DocumentDB resources or in a <code>Condition</code> statement in an Identity and Access Management (IAM) policy for Amazon DocumentDB.',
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
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionAddTagsToResource: oc
    .route({
      method: 'POST',
      path: '/#Action=AddTagsToResource',
      description:
        'Adds metadata tags to an Amazon DocumentDB resource. You can use these tags with cost allocation reporting to track costs that are associated with Amazon DocumentDB resources or in a <code>Condition</code> statement in an Identity and Access Management (IAM) policy for Amazon DocumentDB.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('AddTagsToResource'), Version: z.literal('2014-10-31') })),
  getActionApplyPendingMaintenanceAction: oc
    .route({
      method: 'GET',
      path: '/#Action=ApplyPendingMaintenanceAction',
      description:
        'Applies a pending maintenance action to a resource (for example, to an Amazon DocumentDB instance).',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ResourceIdentifier: z.string(),
        ApplyAction: z.string(),
        OptInType: z.string(),
        Action: z.literal('ApplyPendingMaintenanceAction'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionApplyPendingMaintenanceAction: oc
    .route({
      method: 'POST',
      path: '/#Action=ApplyPendingMaintenanceAction',
      description:
        'Applies a pending maintenance action to a resource (for example, to an Amazon DocumentDB instance).',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('ApplyPendingMaintenanceAction'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionCopyDBClusterParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CopyDBClusterParameterGroup',
      description: 'Copies the specified cluster parameter group.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SourceDBClusterParameterGroupIdentifier: z.string(),
        TargetDBClusterParameterGroupIdentifier: z.string(),
        TargetDBClusterParameterGroupDescription: z.string(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('CopyDBClusterParameterGroup'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionCopyDBClusterParameterGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=CopyDBClusterParameterGroup',
      description: 'Copies the specified cluster parameter group.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('CopyDBClusterParameterGroup'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionCopyDBClusterSnapshot: oc
    .route({
      method: 'GET',
      path: '/#Action=CopyDBClusterSnapshot',
      description:
        '<p>Copies a snapshot of a cluster.</p> <p>To copy a cluster snapshot from a shared manual cluster snapshot, <code>SourceDBClusterSnapshotIdentifier</code> must be the Amazon Resource Name (ARN) of the shared cluster snapshot. You can only copy a shared DB cluster snapshot, whether encrypted or not, in the same Amazon Web Services Region.</p> <p>To cancel the copy operation after it is in progress, delete the target cluster snapshot identified by <code>TargetDBClusterSnapshotIdentifier</code> while that cluster snapshot is in the <i>copying</i> status.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SourceDBClusterSnapshotIdentifier: z.string(),
        TargetDBClusterSnapshotIdentifier: z.string(),
        KmsKeyId: z.string().exactOptional(),
        PreSignedUrl: z.string().exactOptional(),
        CopyTags: z.stringbool().exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('CopyDBClusterSnapshot'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionCopyDBClusterSnapshot: oc
    .route({
      method: 'POST',
      path: '/#Action=CopyDBClusterSnapshot',
      description:
        '<p>Copies a snapshot of a cluster.</p> <p>To copy a cluster snapshot from a shared manual cluster snapshot, <code>SourceDBClusterSnapshotIdentifier</code> must be the Amazon Resource Name (ARN) of the shared cluster snapshot. You can only copy a shared DB cluster snapshot, whether encrypted or not, in the same Amazon Web Services Region.</p> <p>To cancel the copy operation after it is in progress, delete the target cluster snapshot identified by <code>TargetDBClusterSnapshotIdentifier</code> while that cluster snapshot is in the <i>copying</i> status.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('CopyDBClusterSnapshot'), Version: z.literal('2014-10-31') }),
    ),
  getActionCreateDBCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateDBCluster',
      description: 'Creates a new Amazon DocumentDB cluster.',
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
        BackupRetentionPeriod: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        DBClusterIdentifier: z.string(),
        DBClusterParameterGroupName: z.string().exactOptional(),
        VpcSecurityGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        DBSubnetGroupName: z.string().exactOptional(),
        Engine: z.string(),
        EngineVersion: z.string().exactOptional(),
        Port: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        MasterUsername: z.string().exactOptional(),
        MasterUserPassword: z.string().exactOptional(),
        PreferredBackupWindow: z.string().exactOptional(),
        PreferredMaintenanceWindow: z.string().exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .exactOptional(),
        StorageEncrypted: z.stringbool().exactOptional(),
        KmsKeyId: z.string().exactOptional(),
        PreSignedUrl: z.string().exactOptional(),
        EnableCloudwatchLogsExports: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        DeletionProtection: z.stringbool().exactOptional(),
        GlobalClusterIdentifier: z
          .string()
          .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
          .min(1)
          .max(255)
          .exactOptional(),
        Action: z.literal('CreateDBCluster'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionCreateDBCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateDBCluster',
      description: 'Creates a new Amazon DocumentDB cluster.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('CreateDBCluster'), Version: z.literal('2014-10-31') })),
  getActionCreateDBClusterParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateDBClusterParameterGroup',
      description:
        '<p>Creates a new cluster parameter group.</p> <p>Parameters in a cluster parameter group apply to all of the instances in a cluster.</p> <p>A cluster parameter group is initially created with the default parameters for the database engine used by instances in the cluster. In Amazon DocumentDB, you cannot make modifications directly to the <code>default.docdb3.6</code> cluster parameter group. If your Amazon DocumentDB cluster is using the default cluster parameter group and you want to modify a value in it, you must first <a href="https://docs.aws.amazon.com/documentdb/latest/developerguide/cluster_parameter_group-create.html"> create a new parameter group</a> or <a href="https://docs.aws.amazon.com/documentdb/latest/developerguide/cluster_parameter_group-copy.html"> copy an existing parameter group</a>, modify it, and then apply the modified parameter group to your cluster. For the new cluster parameter group and associated settings to take effect, you must then reboot the instances in the cluster without failover. For more information, see <a href="https://docs.aws.amazon.com/documentdb/latest/developerguide/cluster_parameter_group-modify.html"> Modifying Amazon DocumentDB Cluster Parameter Groups</a>. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBClusterParameterGroupName: z.string(),
        DBParameterGroupFamily: z.string(),
        Description: z.string(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('CreateDBClusterParameterGroup'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionCreateDBClusterParameterGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateDBClusterParameterGroup',
      description:
        '<p>Creates a new cluster parameter group.</p> <p>Parameters in a cluster parameter group apply to all of the instances in a cluster.</p> <p>A cluster parameter group is initially created with the default parameters for the database engine used by instances in the cluster. In Amazon DocumentDB, you cannot make modifications directly to the <code>default.docdb3.6</code> cluster parameter group. If your Amazon DocumentDB cluster is using the default cluster parameter group and you want to modify a value in it, you must first <a href="https://docs.aws.amazon.com/documentdb/latest/developerguide/cluster_parameter_group-create.html"> create a new parameter group</a> or <a href="https://docs.aws.amazon.com/documentdb/latest/developerguide/cluster_parameter_group-copy.html"> copy an existing parameter group</a>, modify it, and then apply the modified parameter group to your cluster. For the new cluster parameter group and associated settings to take effect, you must then reboot the instances in the cluster without failover. For more information, see <a href="https://docs.aws.amazon.com/documentdb/latest/developerguide/cluster_parameter_group-modify.html"> Modifying Amazon DocumentDB Cluster Parameter Groups</a>. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('CreateDBClusterParameterGroup'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionCreateDBClusterSnapshot: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateDBClusterSnapshot',
      description: 'Creates a snapshot of a cluster. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBClusterSnapshotIdentifier: z.string(),
        DBClusterIdentifier: z.string(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('CreateDBClusterSnapshot'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionCreateDBClusterSnapshot: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateDBClusterSnapshot',
      description: 'Creates a snapshot of a cluster. ',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('CreateDBClusterSnapshot'), Version: z.literal('2014-10-31') }),
    ),
  getActionCreateDBInstance: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateDBInstance',
      description: 'Creates a new instance.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBInstanceIdentifier: z.string(),
        DBInstanceClass: z.string(),
        Engine: z.string(),
        AvailabilityZone: z.string().exactOptional(),
        PreferredMaintenanceWindow: z.string().exactOptional(),
        AutoMinorVersionUpgrade: z.stringbool().exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .exactOptional(),
        DBClusterIdentifier: z.string(),
        CopyTagsToSnapshot: z.stringbool().exactOptional(),
        PromotionTier: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        EnablePerformanceInsights: z.stringbool().exactOptional(),
        PerformanceInsightsKMSKeyId: z.string().exactOptional(),
        Action: z.literal('CreateDBInstance'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionCreateDBInstance: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateDBInstance',
      description: 'Creates a new instance.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('CreateDBInstance'), Version: z.literal('2014-10-31') })),
  getActionCreateDBSubnetGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateDBSubnetGroup',
      description:
        'Creates a new subnet group. subnet groups must contain at least one subnet in at least two Availability Zones in the Amazon Web Services Region.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBSubnetGroupName: z.string(),
        DBSubnetGroupDescription: z.string(),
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
        Action: z.literal('CreateDBSubnetGroup'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionCreateDBSubnetGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateDBSubnetGroup',
      description:
        'Creates a new subnet group. subnet groups must contain at least one subnet in at least two Availability Zones in the Amazon Web Services Region.',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('CreateDBSubnetGroup'), Version: z.literal('2014-10-31') }),
    ),
  getActionCreateEventSubscription: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateEventSubscription',
      description:
        '<p>Creates an Amazon DocumentDB event notification subscription. This action requires a topic Amazon Resource Name (ARN) created by using the Amazon DocumentDB console, the Amazon SNS console, or the Amazon SNS API. To obtain an ARN with Amazon SNS, you must create a topic in Amazon SNS and subscribe to the topic. The ARN is displayed in the Amazon SNS console.</p> <p>You can specify the type of source (<code>SourceType</code>) that you want to be notified of. You can also provide a list of Amazon DocumentDB sources (<code>SourceIds</code>) that trigger the events, and you can provide a list of event categories (<code>EventCategories</code>) for events that you want to be notified of. For example, you can specify <code>SourceType = db-instance</code>, <code>SourceIds = mydbinstance1, mydbinstance2</code> and <code>EventCategories = Availability, Backup</code>.</p> <p>If you specify both the <code>SourceType</code> and <code>SourceIds</code> (such as <code>SourceType = db-instance</code> and <code>SourceIdentifier = myDBInstance1</code>), you are notified of all the <code>db-instance</code> events for the specified source. If you specify a <code>SourceType</code> but do not specify a <code>SourceIdentifier</code>, you receive notice of the events for that source type for all your Amazon DocumentDB sources. If you do not specify either the <code>SourceType</code> or the <code>SourceIdentifier</code>, you are notified of events generated from all Amazon DocumentDB sources belonging to your customer account.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SubscriptionName: z.string(),
        SnsTopicArn: z.string(),
        SourceType: z.string().exactOptional(),
        EventCategories: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        SourceIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Enabled: z.stringbool().exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('CreateEventSubscription'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionCreateEventSubscription: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateEventSubscription',
      description:
        '<p>Creates an Amazon DocumentDB event notification subscription. This action requires a topic Amazon Resource Name (ARN) created by using the Amazon DocumentDB console, the Amazon SNS console, or the Amazon SNS API. To obtain an ARN with Amazon SNS, you must create a topic in Amazon SNS and subscribe to the topic. The ARN is displayed in the Amazon SNS console.</p> <p>You can specify the type of source (<code>SourceType</code>) that you want to be notified of. You can also provide a list of Amazon DocumentDB sources (<code>SourceIds</code>) that trigger the events, and you can provide a list of event categories (<code>EventCategories</code>) for events that you want to be notified of. For example, you can specify <code>SourceType = db-instance</code>, <code>SourceIds = mydbinstance1, mydbinstance2</code> and <code>EventCategories = Availability, Backup</code>.</p> <p>If you specify both the <code>SourceType</code> and <code>SourceIds</code> (such as <code>SourceType = db-instance</code> and <code>SourceIdentifier = myDBInstance1</code>), you are notified of all the <code>db-instance</code> events for the specified source. If you specify a <code>SourceType</code> but do not specify a <code>SourceIdentifier</code>, you receive notice of the events for that source type for all your Amazon DocumentDB sources. If you do not specify either the <code>SourceType</code> or the <code>SourceIdentifier</code>, you are notified of events generated from all Amazon DocumentDB sources belonging to your customer account.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('CreateEventSubscription'), Version: z.literal('2014-10-31') }),
    ),
  getActionCreateGlobalCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateGlobalCluster',
      description:
        '<p>Creates an Amazon DocumentDB global cluster that can span multiple multiple Amazon Web Services Regions. The global cluster contains one primary cluster with read-write capability, and up-to give read-only secondary clusters. Global clusters uses storage-based fast replication across regions with latencies less than one second, using dedicated infrastructure with no impact to your workload’s performance.</p> <p/> <p>You can create a global cluster that is initially empty, and then add a primary and a secondary to it. Or you can specify an existing cluster during the create operation, and this cluster becomes the primary of the global cluster. </p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        GlobalClusterIdentifier: z
          .string()
          .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
          .min(1)
          .max(255),
        SourceDBClusterIdentifier: z.string().exactOptional(),
        Engine: z.string().exactOptional(),
        EngineVersion: z.string().exactOptional(),
        DeletionProtection: z.stringbool().exactOptional(),
        DatabaseName: z.string().exactOptional(),
        StorageEncrypted: z.stringbool().exactOptional(),
        Action: z.literal('CreateGlobalCluster'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionCreateGlobalCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateGlobalCluster',
      description:
        '<p>Creates an Amazon DocumentDB global cluster that can span multiple multiple Amazon Web Services Regions. The global cluster contains one primary cluster with read-write capability, and up-to give read-only secondary clusters. Global clusters uses storage-based fast replication across regions with latencies less than one second, using dedicated infrastructure with no impact to your workload’s performance.</p> <p/> <p>You can create a global cluster that is initially empty, and then add a primary and a secondary to it. Or you can specify an existing cluster during the create operation, and this cluster becomes the primary of the global cluster. </p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('CreateGlobalCluster'), Version: z.literal('2014-10-31') }),
    ),
  getActionDeleteDBCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteDBCluster',
      description:
        "<p>Deletes a previously provisioned cluster. When you delete a cluster, all automated backups for that cluster are deleted and can't be recovered. Manual DB cluster snapshots of the specified cluster are not deleted.</p> <p/>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBClusterIdentifier: z.string(),
        SkipFinalSnapshot: z.stringbool().exactOptional(),
        FinalDBSnapshotIdentifier: z.string().exactOptional(),
        Action: z.literal('DeleteDBCluster'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDeleteDBCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteDBCluster',
      description:
        "<p>Deletes a previously provisioned cluster. When you delete a cluster, all automated backups for that cluster are deleted and can't be recovered. Manual DB cluster snapshots of the specified cluster are not deleted.</p> <p/>",
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('DeleteDBCluster'), Version: z.literal('2014-10-31') })),
  getActionDeleteDBClusterParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteDBClusterParameterGroup',
      description:
        "Deletes a specified cluster parameter group. The cluster parameter group to be deleted can't be associated with any clusters.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBClusterParameterGroupName: z.string(),
        Action: z.literal('DeleteDBClusterParameterGroup'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDeleteDBClusterParameterGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteDBClusterParameterGroup',
      description:
        "Deletes a specified cluster parameter group. The cluster parameter group to be deleted can't be associated with any clusters.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('DeleteDBClusterParameterGroup'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDeleteDBClusterSnapshot: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteDBClusterSnapshot',
      description:
        '<p>Deletes a cluster snapshot. If the snapshot is being copied, the copy operation is terminated.</p> <note> <p>The cluster snapshot must be in the <code>available</code> state to be deleted.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBClusterSnapshotIdentifier: z.string(),
        Action: z.literal('DeleteDBClusterSnapshot'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDeleteDBClusterSnapshot: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteDBClusterSnapshot',
      description:
        '<p>Deletes a cluster snapshot. If the snapshot is being copied, the copy operation is terminated.</p> <note> <p>The cluster snapshot must be in the <code>available</code> state to be deleted.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('DeleteDBClusterSnapshot'), Version: z.literal('2014-10-31') }),
    ),
  getActionDeleteDBInstance: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteDBInstance',
      description: 'Deletes a previously provisioned instance.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBInstanceIdentifier: z.string(),
        Action: z.literal('DeleteDBInstance'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDeleteDBInstance: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteDBInstance',
      description: 'Deletes a previously provisioned instance.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('DeleteDBInstance'), Version: z.literal('2014-10-31') })),
  getActionDeleteDBSubnetGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteDBSubnetGroup',
      description:
        '<p>Deletes a subnet group.</p> <note> <p>The specified database subnet group must not be associated with any DB instances.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBSubnetGroupName: z.string(),
        Action: z.literal('DeleteDBSubnetGroup'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDeleteDBSubnetGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteDBSubnetGroup',
      description:
        '<p>Deletes a subnet group.</p> <note> <p>The specified database subnet group must not be associated with any DB instances.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('DeleteDBSubnetGroup'), Version: z.literal('2014-10-31') }),
    ),
  getActionDeleteEventSubscription: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteEventSubscription',
      description: 'Deletes an Amazon DocumentDB event notification subscription.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SubscriptionName: z.string(),
        Action: z.literal('DeleteEventSubscription'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDeleteEventSubscription: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteEventSubscription',
      description: 'Deletes an Amazon DocumentDB event notification subscription.',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('DeleteEventSubscription'), Version: z.literal('2014-10-31') }),
    ),
  getActionDeleteGlobalCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteGlobalCluster',
      description:
        '<p>Deletes a global cluster. The primary and secondary clusters must already be detached or deleted before attempting to delete a global cluster.</p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        GlobalClusterIdentifier: z
          .string()
          .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
          .min(1)
          .max(255),
        Action: z.literal('DeleteGlobalCluster'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDeleteGlobalCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteGlobalCluster',
      description:
        '<p>Deletes a global cluster. The primary and secondary clusters must already be detached or deleted before attempting to delete a global cluster.</p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('DeleteGlobalCluster'), Version: z.literal('2014-10-31') }),
    ),
  getActionDescribeCertificates: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeCertificates',
      description:
        'Returns a list of certificate authority (CA) certificates provided by Amazon DocumentDB for this Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        CertificateIdentifier: z.string().exactOptional(),
        Filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(FilterSchema, z.any())),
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
        Action: z.literal('DescribeCertificates'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDescribeCertificates: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeCertificates',
      description:
        'Returns a list of certificate authority (CA) certificates provided by Amazon DocumentDB for this Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeCertificates'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDescribeDBClusterParameterGroups: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDBClusterParameterGroups',
      description:
        'Returns a list of <code>DBClusterParameterGroup</code> descriptions. If a <code>DBClusterParameterGroupName</code> parameter is specified, the list contains only the description of the specified cluster parameter group. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBClusterParameterGroupName: z.string().exactOptional(),
        Filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(FilterSchema, z.any())),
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
        Action: z.literal('DescribeDBClusterParameterGroups'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDescribeDBClusterParameterGroups: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeDBClusterParameterGroups',
      description:
        'Returns a list of <code>DBClusterParameterGroup</code> descriptions. If a <code>DBClusterParameterGroupName</code> parameter is specified, the list contains only the description of the specified cluster parameter group. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeDBClusterParameterGroups'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDescribeDBClusterParameters: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDBClusterParameters',
      description: 'Returns the detailed parameter list for a particular cluster parameter group.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBClusterParameterGroupName: z.string(),
        Source: z.string().exactOptional(),
        Filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(FilterSchema, z.any())),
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
        Action: z.literal('DescribeDBClusterParameters'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDescribeDBClusterParameters: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeDBClusterParameters',
      description: 'Returns the detailed parameter list for a particular cluster parameter group.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeDBClusterParameters'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDescribeDBClusterSnapshotAttributes: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDBClusterSnapshotAttributes',
      description:
        '<p>Returns a list of cluster snapshot attribute names and values for a manual DB cluster snapshot.</p> <p>When you share snapshots with other Amazon Web Services accounts, <code>DescribeDBClusterSnapshotAttributes</code> returns the <code>restore</code> attribute and a list of IDs for the Amazon Web Services accounts that are authorized to copy or restore the manual cluster snapshot. If <code>all</code> is included in the list of values for the <code>restore</code> attribute, then the manual cluster snapshot is public and can be copied or restored by all Amazon Web Services accounts.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBClusterSnapshotIdentifier: z.string(),
        Action: z.literal('DescribeDBClusterSnapshotAttributes'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDescribeDBClusterSnapshotAttributes: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeDBClusterSnapshotAttributes',
      description:
        '<p>Returns a list of cluster snapshot attribute names and values for a manual DB cluster snapshot.</p> <p>When you share snapshots with other Amazon Web Services accounts, <code>DescribeDBClusterSnapshotAttributes</code> returns the <code>restore</code> attribute and a list of IDs for the Amazon Web Services accounts that are authorized to copy or restore the manual cluster snapshot. If <code>all</code> is included in the list of values for the <code>restore</code> attribute, then the manual cluster snapshot is public and can be copied or restored by all Amazon Web Services accounts.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('DescribeDBClusterSnapshotAttributes'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDescribeDBClusterSnapshots: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDBClusterSnapshots',
      description:
        'Returns information about cluster snapshots. This API operation supports pagination.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBClusterIdentifier: z.string().exactOptional(),
        DBClusterSnapshotIdentifier: z.string().exactOptional(),
        SnapshotType: z.string().exactOptional(),
        Filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(FilterSchema, z.any())),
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
        IncludeShared: z.stringbool().exactOptional(),
        IncludePublic: z.stringbool().exactOptional(),
        Action: z.literal('DescribeDBClusterSnapshots'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDescribeDBClusterSnapshots: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeDBClusterSnapshots',
      description:
        'Returns information about cluster snapshots. This API operation supports pagination.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeDBClusterSnapshots'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDescribeDBClusters: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDBClusters',
      description:
        'Returns information about provisioned Amazon DocumentDB clusters. This API operation supports pagination. For certain management features such as cluster and instance lifecycle management, Amazon DocumentDB leverages operational technology that is shared with Amazon RDS and Amazon Neptune. Use the <code>filterName=engine,Values=docdb</code> filter parameter to return only Amazon DocumentDB clusters.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBClusterIdentifier: z.string().exactOptional(),
        Filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(FilterSchema, z.any())),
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
        Action: z.literal('DescribeDBClusters'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDescribeDBClusters: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeDBClusters',
      description:
        'Returns information about provisioned Amazon DocumentDB clusters. This API operation supports pagination. For certain management features such as cluster and instance lifecycle management, Amazon DocumentDB leverages operational technology that is shared with Amazon RDS and Amazon Neptune. Use the <code>filterName=engine,Values=docdb</code> filter parameter to return only Amazon DocumentDB clusters.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeDBClusters'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDescribeDBEngineVersions: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDBEngineVersions',
      description: 'Returns a list of the available engines.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Engine: z.string().exactOptional(),
        EngineVersion: z.string().exactOptional(),
        DBParameterGroupFamily: z.string().exactOptional(),
        Filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(FilterSchema, z.any())),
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
        DefaultOnly: z.stringbool().exactOptional(),
        ListSupportedCharacterSets: z.stringbool().exactOptional(),
        ListSupportedTimezones: z.stringbool().exactOptional(),
        Action: z.literal('DescribeDBEngineVersions'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDescribeDBEngineVersions: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeDBEngineVersions',
      description: 'Returns a list of the available engines.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeDBEngineVersions'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDescribeDBInstances: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDBInstances',
      description:
        'Returns information about provisioned Amazon DocumentDB instances. This API supports pagination.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBInstanceIdentifier: z.string().exactOptional(),
        Filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(FilterSchema, z.any())),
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
        Action: z.literal('DescribeDBInstances'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDescribeDBInstances: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeDBInstances',
      description:
        'Returns information about provisioned Amazon DocumentDB instances. This API supports pagination.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeDBInstances'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDescribeDBSubnetGroups: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDBSubnetGroups',
      description:
        'Returns a list of <code>DBSubnetGroup</code> descriptions. If a <code>DBSubnetGroupName</code> is specified, the list will contain only the descriptions of the specified <code>DBSubnetGroup</code>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBSubnetGroupName: z.string().exactOptional(),
        Filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(FilterSchema, z.any())),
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
        Action: z.literal('DescribeDBSubnetGroups'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDescribeDBSubnetGroups: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeDBSubnetGroups',
      description:
        'Returns a list of <code>DBSubnetGroup</code> descriptions. If a <code>DBSubnetGroupName</code> is specified, the list will contain only the descriptions of the specified <code>DBSubnetGroup</code>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeDBSubnetGroups'),
        Version: z.literal('2014-10-31'),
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
      z.object({
        DBParameterGroupFamily: z.string(),
        Filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(FilterSchema, z.any())),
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
        Action: z.literal('DescribeEngineDefaultClusterParameters'),
        Version: z.literal('2014-10-31'),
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
      z.object({
        Action: z.literal('DescribeEngineDefaultClusterParameters'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDescribeEventCategories: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeEventCategories',
      description:
        'Displays a list of categories for all event source types, or, if specified, for a specified source type. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SourceType: z.string().exactOptional(),
        Filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(FilterSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('DescribeEventCategories'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDescribeEventCategories: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeEventCategories',
      description:
        'Displays a list of categories for all event source types, or, if specified, for a specified source type. ',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('DescribeEventCategories'), Version: z.literal('2014-10-31') }),
    ),
  getActionDescribeEventSubscriptions: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeEventSubscriptions',
      description:
        '<p>Lists all the subscription descriptions for a customer account. The description for a subscription includes <code>SubscriptionName</code>, <code>SNSTopicARN</code>, <code>CustomerID</code>, <code>SourceType</code>, <code>SourceID</code>, <code>CreationTime</code>, and <code>Status</code>.</p> <p>If you specify a <code>SubscriptionName</code>, lists the description for that subscription.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SubscriptionName: z.string().exactOptional(),
        Filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(FilterSchema, z.any())),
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
        Action: z.literal('DescribeEventSubscriptions'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDescribeEventSubscriptions: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeEventSubscriptions',
      description:
        '<p>Lists all the subscription descriptions for a customer account. The description for a subscription includes <code>SubscriptionName</code>, <code>SNSTopicARN</code>, <code>CustomerID</code>, <code>SourceType</code>, <code>SourceID</code>, <code>CreationTime</code>, and <code>Status</code>.</p> <p>If you specify a <code>SubscriptionName</code>, lists the description for that subscription.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeEventSubscriptions'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDescribeEvents: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeEvents',
      description:
        'Returns events related to instances, security groups, snapshots, and DB parameter groups for the past 14 days. You can obtain events specific to a particular DB instance, security group, snapshot, or parameter group by providing the name as a parameter. By default, the events of the past hour are returned.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SourceIdentifier: z.string().exactOptional(),
        SourceType: z
          .enum([
            'db-instance',
            'db-parameter-group',
            'db-security-group',
            'db-snapshot',
            'db-cluster',
            'db-cluster-snapshot',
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
        EventCategories: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(FilterSchema, z.any())),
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
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDescribeEvents: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeEvents',
      description:
        'Returns events related to instances, security groups, snapshots, and DB parameter groups for the past 14 days. You can obtain events specific to a particular DB instance, security group, snapshot, or parameter group by providing the name as a parameter. By default, the events of the past hour are returned.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeEvents'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDescribeGlobalClusters: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeGlobalClusters',
      description:
        '<p>Returns information about Amazon DocumentDB global clusters. This API supports pagination.</p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        GlobalClusterIdentifier: z
          .string()
          .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
          .min(1)
          .max(255)
          .exactOptional(),
        Filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(FilterSchema, z.any())),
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
        Action: z.literal('DescribeGlobalClusters'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDescribeGlobalClusters: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeGlobalClusters',
      description:
        '<p>Returns information about Amazon DocumentDB global clusters. This API supports pagination.</p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeGlobalClusters'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDescribeOrderableDBInstanceOptions: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeOrderableDBInstanceOptions',
      description: 'Returns a list of orderable instance options for the specified engine.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Engine: z.string(),
        EngineVersion: z.string().exactOptional(),
        DBInstanceClass: z.string().exactOptional(),
        LicenseModel: z.string().exactOptional(),
        Vpc: z.stringbool().exactOptional(),
        Filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(FilterSchema, z.any())),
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
        Action: z.literal('DescribeOrderableDBInstanceOptions'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDescribeOrderableDBInstanceOptions: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeOrderableDBInstanceOptions',
      description: 'Returns a list of orderable instance options for the specified engine.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeOrderableDBInstanceOptions'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDescribePendingMaintenanceActions: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribePendingMaintenanceActions',
      description:
        'Returns a list of resources (for example, instances) that have at least one pending maintenance action.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ResourceIdentifier: z.string().exactOptional(),
        Filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(FilterSchema, z.any())),
          )
          .exactOptional(),
        Marker: z.string().exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Action: z.literal('DescribePendingMaintenanceActions'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDescribePendingMaintenanceActions: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribePendingMaintenanceActions',
      description:
        'Returns a list of resources (for example, instances) that have at least one pending maintenance action.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribePendingMaintenanceActions'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionFailoverDBCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=FailoverDBCluster',
      description:
        '<p>Forces a failover for a cluster.</p> <p>A failover for a cluster promotes one of the Amazon DocumentDB replicas (read-only instances) in the cluster to be the primary instance (the cluster writer).</p> <p>If the primary instance fails, Amazon DocumentDB automatically fails over to an Amazon DocumentDB replica, if one exists. You can force a failover when you want to simulate a failure of a primary instance for testing.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBClusterIdentifier: z.string().exactOptional(),
        TargetDBInstanceIdentifier: z.string().exactOptional(),
        Action: z.literal('FailoverDBCluster'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionFailoverDBCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=FailoverDBCluster',
      description:
        '<p>Forces a failover for a cluster.</p> <p>A failover for a cluster promotes one of the Amazon DocumentDB replicas (read-only instances) in the cluster to be the primary instance (the cluster writer).</p> <p>If the primary instance fails, Amazon DocumentDB automatically fails over to an Amazon DocumentDB replica, if one exists. You can force a failover when you want to simulate a failure of a primary instance for testing.</p>',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('FailoverDBCluster'), Version: z.literal('2014-10-31') })),
  getActionListTagsForResource: oc
    .route({
      method: 'GET',
      path: '/#Action=ListTagsForResource',
      description: 'Lists all tags on an Amazon DocumentDB resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ResourceName: z.string(),
        Filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(FilterSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('ListTagsForResource'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#Action=ListTagsForResource',
      description: 'Lists all tags on an Amazon DocumentDB resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('ListTagsForResource'), Version: z.literal('2014-10-31') }),
    ),
  getActionModifyDBCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyDBCluster',
      description:
        'Modifies a setting for an Amazon DocumentDB cluster. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBClusterIdentifier: z.string(),
        NewDBClusterIdentifier: z.string().exactOptional(),
        ApplyImmediately: z.stringbool().exactOptional(),
        BackupRetentionPeriod: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        DBClusterParameterGroupName: z.string().exactOptional(),
        VpcSecurityGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Port: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        MasterUserPassword: z.string().exactOptional(),
        PreferredBackupWindow: z.string().exactOptional(),
        PreferredMaintenanceWindow: z.string().exactOptional(),
        CloudwatchLogsExportConfiguration: z
          .object({
            EnableLogTypes: z
              .intersection(
                LogTypeListSchema,
                z.any().meta({ description: 'The list of log types to enable.' }),
              )
              .exactOptional(),
            DisableLogTypes: z
              .intersection(
                LogTypeListSchema,
                z.any().meta({ description: 'The list of log types to disable.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>The configuration setting for the log types to be enabled for export to Amazon CloudWatch Logs for a specific instance or cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs are exported (or not exported) to CloudWatch Logs. The values within these arrays depend on the engine that is being used.</p>',
          })
          .exactOptional(),
        EngineVersion: z.string().exactOptional(),
        DeletionProtection: z.stringbool().exactOptional(),
        Action: z.literal('ModifyDBCluster'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionModifyDBCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyDBCluster',
      description:
        'Modifies a setting for an Amazon DocumentDB cluster. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. ',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('ModifyDBCluster'), Version: z.literal('2014-10-31') })),
  getActionModifyDBClusterParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyDBClusterParameterGroup',
      description:
        '<p> Modifies the parameters of a cluster parameter group. To modify more than one parameter, submit a list of the following: <code>ParameterName</code>, <code>ParameterValue</code>, and <code>ApplyMethod</code>. A maximum of 20 parameters can be modified in a single request. </p> <note> <p>Changes to dynamic parameters are applied immediately. Changes to static parameters require a reboot or maintenance window before the change can take effect.</p> </note> <important> <p>After you create a cluster parameter group, you should wait at least 5 minutes before creating your first cluster that uses that cluster parameter group as the default parameter group. This allows Amazon DocumentDB to fully complete the create action before the parameter group is used as the default for a new cluster. This step is especially important for parameters that are critical when creating the default database for a cluster, such as the character set for the default database defined by the <code>character_set_database</code> parameter.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBClusterParameterGroupName: z.string(),
        Parameters: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(ParameterSchema, z.any())),
        ),
        Action: z.literal('ModifyDBClusterParameterGroup'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionModifyDBClusterParameterGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyDBClusterParameterGroup',
      description:
        '<p> Modifies the parameters of a cluster parameter group. To modify more than one parameter, submit a list of the following: <code>ParameterName</code>, <code>ParameterValue</code>, and <code>ApplyMethod</code>. A maximum of 20 parameters can be modified in a single request. </p> <note> <p>Changes to dynamic parameters are applied immediately. Changes to static parameters require a reboot or maintenance window before the change can take effect.</p> </note> <important> <p>After you create a cluster parameter group, you should wait at least 5 minutes before creating your first cluster that uses that cluster parameter group as the default parameter group. This allows Amazon DocumentDB to fully complete the create action before the parameter group is used as the default for a new cluster. This step is especially important for parameters that are critical when creating the default database for a cluster, such as the character set for the default database defined by the <code>character_set_database</code> parameter.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('ModifyDBClusterParameterGroup'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionModifyDBClusterSnapshotAttribute: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyDBClusterSnapshotAttribute',
      description:
        "<p>Adds an attribute and values to, or removes an attribute and values from, a manual cluster snapshot.</p> <p>To share a manual cluster snapshot with other Amazon Web Services accounts, specify <code>restore</code> as the <code>AttributeName</code>, and use the <code>ValuesToAdd</code> parameter to add a list of IDs of the Amazon Web Services accounts that are authorized to restore the manual cluster snapshot. Use the value <code>all</code> to make the manual cluster snapshot public, which means that it can be copied or restored by all Amazon Web Services accounts. Do not add the <code>all</code> value for any manual cluster snapshots that contain private information that you don't want available to all Amazon Web Services accounts. If a manual cluster snapshot is encrypted, it can be shared, but only by specifying a list of authorized Amazon Web Services account IDs for the <code>ValuesToAdd</code> parameter. You can't use <code>all</code> as a value for that parameter in this case.</p>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBClusterSnapshotIdentifier: z.string(),
        AttributeName: z.string(),
        ValuesToAdd: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        ValuesToRemove: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('ModifyDBClusterSnapshotAttribute'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionModifyDBClusterSnapshotAttribute: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyDBClusterSnapshotAttribute',
      description:
        "<p>Adds an attribute and values to, or removes an attribute and values from, a manual cluster snapshot.</p> <p>To share a manual cluster snapshot with other Amazon Web Services accounts, specify <code>restore</code> as the <code>AttributeName</code>, and use the <code>ValuesToAdd</code> parameter to add a list of IDs of the Amazon Web Services accounts that are authorized to restore the manual cluster snapshot. Use the value <code>all</code> to make the manual cluster snapshot public, which means that it can be copied or restored by all Amazon Web Services accounts. Do not add the <code>all</code> value for any manual cluster snapshots that contain private information that you don't want available to all Amazon Web Services accounts. If a manual cluster snapshot is encrypted, it can be shared, but only by specifying a list of authorized Amazon Web Services account IDs for the <code>ValuesToAdd</code> parameter. You can't use <code>all</code> as a value for that parameter in this case.</p>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('ModifyDBClusterSnapshotAttribute'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionModifyDBInstance: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyDBInstance',
      description:
        'Modifies settings for an instance. You can change one or more database configuration parameters by specifying these parameters and the new values in the request.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBInstanceIdentifier: z.string(),
        DBInstanceClass: z.string().exactOptional(),
        ApplyImmediately: z.stringbool().exactOptional(),
        PreferredMaintenanceWindow: z.string().exactOptional(),
        AutoMinorVersionUpgrade: z.stringbool().exactOptional(),
        NewDBInstanceIdentifier: z.string().exactOptional(),
        CACertificateIdentifier: z.string().exactOptional(),
        CopyTagsToSnapshot: z.stringbool().exactOptional(),
        PromotionTier: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        EnablePerformanceInsights: z.stringbool().exactOptional(),
        PerformanceInsightsKMSKeyId: z.string().exactOptional(),
        Action: z.literal('ModifyDBInstance'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionModifyDBInstance: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyDBInstance',
      description:
        'Modifies settings for an instance. You can change one or more database configuration parameters by specifying these parameters and the new values in the request.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('ModifyDBInstance'), Version: z.literal('2014-10-31') })),
  getActionModifyDBSubnetGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyDBSubnetGroup',
      description:
        'Modifies an existing subnet group. subnet groups must contain at least one subnet in at least two Availability Zones in the Amazon Web Services Region.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBSubnetGroupName: z.string(),
        DBSubnetGroupDescription: z.string().exactOptional(),
        SubnetIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        ),
        Action: z.literal('ModifyDBSubnetGroup'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionModifyDBSubnetGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyDBSubnetGroup',
      description:
        'Modifies an existing subnet group. subnet groups must contain at least one subnet in at least two Availability Zones in the Amazon Web Services Region.',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('ModifyDBSubnetGroup'), Version: z.literal('2014-10-31') }),
    ),
  getActionModifyEventSubscription: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyEventSubscription',
      description: 'Modifies an existing Amazon DocumentDB event notification subscription.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SubscriptionName: z.string(),
        SnsTopicArn: z.string().exactOptional(),
        SourceType: z.string().exactOptional(),
        EventCategories: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Enabled: z.stringbool().exactOptional(),
        Action: z.literal('ModifyEventSubscription'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionModifyEventSubscription: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyEventSubscription',
      description: 'Modifies an existing Amazon DocumentDB event notification subscription.',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('ModifyEventSubscription'), Version: z.literal('2014-10-31') }),
    ),
  getActionModifyGlobalCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyGlobalCluster',
      description:
        '<p>Modify a setting for an Amazon DocumentDB global cluster. You can change one or more configuration parameters (for example: deletion protection), or the global cluster identifier by specifying these parameters and the new values in the request.</p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        GlobalClusterIdentifier: z
          .string()
          .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
          .min(1)
          .max(255),
        NewGlobalClusterIdentifier: z
          .string()
          .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
          .min(1)
          .max(255)
          .exactOptional(),
        DeletionProtection: z.stringbool().exactOptional(),
        Action: z.literal('ModifyGlobalCluster'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionModifyGlobalCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyGlobalCluster',
      description:
        '<p>Modify a setting for an Amazon DocumentDB global cluster. You can change one or more configuration parameters (for example: deletion protection), or the global cluster identifier by specifying these parameters and the new values in the request.</p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('ModifyGlobalCluster'), Version: z.literal('2014-10-31') }),
    ),
  getActionRebootDBInstance: oc
    .route({
      method: 'GET',
      path: '/#Action=RebootDBInstance',
      description:
        '<p>You might need to reboot your instance, usually for maintenance reasons. For example, if you make certain changes, or if you change the cluster parameter group that is associated with the instance, you must reboot the instance for the changes to take effect. </p> <p>Rebooting an instance restarts the database engine service. Rebooting an instance results in a momentary outage, during which the instance status is set to <i>rebooting</i>. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBInstanceIdentifier: z.string(),
        ForceFailover: z.stringbool().exactOptional(),
        Action: z.literal('RebootDBInstance'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionRebootDBInstance: oc
    .route({
      method: 'POST',
      path: '/#Action=RebootDBInstance',
      description:
        '<p>You might need to reboot your instance, usually for maintenance reasons. For example, if you make certain changes, or if you change the cluster parameter group that is associated with the instance, you must reboot the instance for the changes to take effect. </p> <p>Rebooting an instance restarts the database engine service. Rebooting an instance results in a momentary outage, during which the instance status is set to <i>rebooting</i>. </p>',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('RebootDBInstance'), Version: z.literal('2014-10-31') })),
  getActionRemoveFromGlobalCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=RemoveFromGlobalCluster',
      description:
        '<p>Detaches an Amazon DocumentDB secondary cluster from a global cluster. The cluster becomes a standalone cluster with read-write capability instead of being read-only and receiving data from a primary in a different region. </p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        GlobalClusterIdentifier: z
          .string()
          .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
          .min(1)
          .max(255),
        DbClusterIdentifier: z.string(),
        Action: z.literal('RemoveFromGlobalCluster'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionRemoveFromGlobalCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=RemoveFromGlobalCluster',
      description:
        '<p>Detaches an Amazon DocumentDB secondary cluster from a global cluster. The cluster becomes a standalone cluster with read-write capability instead of being read-only and receiving data from a primary in a different region. </p> <note> <p>This action only applies to Amazon DocumentDB clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('RemoveFromGlobalCluster'), Version: z.literal('2014-10-31') }),
    ),
  getActionRemoveSourceIdentifierFromSubscription: oc
    .route({
      method: 'GET',
      path: '/#Action=RemoveSourceIdentifierFromSubscription',
      description:
        'Removes a source identifier from an existing Amazon DocumentDB event notification subscription.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SubscriptionName: z.string(),
        SourceIdentifier: z.string(),
        Action: z.literal('RemoveSourceIdentifierFromSubscription'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionRemoveSourceIdentifierFromSubscription: oc
    .route({
      method: 'POST',
      path: '/#Action=RemoveSourceIdentifierFromSubscription',
      description:
        'Removes a source identifier from an existing Amazon DocumentDB event notification subscription.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('RemoveSourceIdentifierFromSubscription'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionRemoveTagsFromResource: oc
    .route({
      method: 'GET',
      path: '/#Action=RemoveTagsFromResource',
      description: 'Removes metadata tags from an Amazon DocumentDB resource.',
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
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionRemoveTagsFromResource: oc
    .route({
      method: 'POST',
      path: '/#Action=RemoveTagsFromResource',
      description: 'Removes metadata tags from an Amazon DocumentDB resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('RemoveTagsFromResource'), Version: z.literal('2014-10-31') }),
    ),
  getActionResetDBClusterParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=ResetDBClusterParameterGroup',
      description:
        '<p> Modifies the parameters of a cluster parameter group to the default value. To reset specific parameters, submit a list of the following: <code>ParameterName</code> and <code>ApplyMethod</code>. To reset the entire cluster parameter group, specify the <code>DBClusterParameterGroupName</code> and <code>ResetAllParameters</code> parameters. </p> <p> When you reset the entire group, dynamic parameters are updated immediately and static parameters are set to <code>pending-reboot</code> to take effect on the next DB instance reboot.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBClusterParameterGroupName: z.string(),
        ResetAllParameters: z.stringbool().exactOptional(),
        Parameters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(ParameterSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('ResetDBClusterParameterGroup'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionResetDBClusterParameterGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=ResetDBClusterParameterGroup',
      description:
        '<p> Modifies the parameters of a cluster parameter group to the default value. To reset specific parameters, submit a list of the following: <code>ParameterName</code> and <code>ApplyMethod</code>. To reset the entire cluster parameter group, specify the <code>DBClusterParameterGroupName</code> and <code>ResetAllParameters</code> parameters. </p> <p> When you reset the entire group, dynamic parameters are updated immediately and static parameters are set to <code>pending-reboot</code> to take effect on the next DB instance reboot.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('ResetDBClusterParameterGroup'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionRestoreDBClusterFromSnapshot: oc
    .route({
      method: 'GET',
      path: '/#Action=RestoreDBClusterFromSnapshot',
      description:
        '<p>Creates a new cluster from a snapshot or cluster snapshot.</p> <p>If a snapshot is specified, the target cluster is created from the source DB snapshot with a default configuration and default security group.</p> <p>If a cluster snapshot is specified, the target cluster is created from the source cluster restore point with the same configuration as the original source DB cluster, except that the new cluster is created with the default security group.</p>',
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        DBSubnetGroupName: z.string().exactOptional(),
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
        EnableCloudwatchLogsExports: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        DeletionProtection: z.stringbool().exactOptional(),
        DBClusterParameterGroupName: z.string().exactOptional(),
        Action: z.literal('RestoreDBClusterFromSnapshot'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionRestoreDBClusterFromSnapshot: oc
    .route({
      method: 'POST',
      path: '/#Action=RestoreDBClusterFromSnapshot',
      description:
        '<p>Creates a new cluster from a snapshot or cluster snapshot.</p> <p>If a snapshot is specified, the target cluster is created from the source DB snapshot with a default configuration and default security group.</p> <p>If a cluster snapshot is specified, the target cluster is created from the source cluster restore point with the same configuration as the original source DB cluster, except that the new cluster is created with the default security group.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('RestoreDBClusterFromSnapshot'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionRestoreDBClusterToPointInTime: oc
    .route({
      method: 'GET',
      path: '/#Action=RestoreDBClusterToPointInTime',
      description:
        'Restores a cluster to an arbitrary point in time. Users can restore to any point in time before <code>LatestRestorableTime</code> for up to <code>BackupRetentionPeriod</code> days. The target cluster is created from the source cluster with the same configuration as the original cluster, except that the new cluster is created with the default security group. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBClusterIdentifier: z.string(),
        RestoreType: z.string().exactOptional(),
        SourceDBClusterIdentifier: z.string(),
        RestoreToTime: z.iso.datetime({ offset: true }).exactOptional(),
        UseLatestRestorableTime: z.stringbool().exactOptional(),
        Port: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        DBSubnetGroupName: z.string().exactOptional(),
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
        EnableCloudwatchLogsExports: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        DeletionProtection: z.stringbool().exactOptional(),
        Action: z.literal('RestoreDBClusterToPointInTime'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionRestoreDBClusterToPointInTime: oc
    .route({
      method: 'POST',
      path: '/#Action=RestoreDBClusterToPointInTime',
      description:
        'Restores a cluster to an arbitrary point in time. Users can restore to any point in time before <code>LatestRestorableTime</code> for up to <code>BackupRetentionPeriod</code> days. The target cluster is created from the source cluster with the same configuration as the original cluster, except that the new cluster is created with the default security group. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('RestoreDBClusterToPointInTime'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionStartDBCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=StartDBCluster',
      description:
        'Restarts the stopped cluster that is specified by <code>DBClusterIdentifier</code>. For more information, see <a href="https://docs.aws.amazon.com/documentdb/latest/developerguide/db-cluster-stop-start.html">Stopping and Starting an Amazon DocumentDB Cluster</a>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBClusterIdentifier: z.string(),
        Action: z.literal('StartDBCluster'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionStartDBCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=StartDBCluster',
      description:
        'Restarts the stopped cluster that is specified by <code>DBClusterIdentifier</code>. For more information, see <a href="https://docs.aws.amazon.com/documentdb/latest/developerguide/db-cluster-stop-start.html">Stopping and Starting an Amazon DocumentDB Cluster</a>.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('StartDBCluster'), Version: z.literal('2014-10-31') })),
  getActionStopDBCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=StopDBCluster',
      description:
        'Stops the running cluster that is specified by <code>DBClusterIdentifier</code>. The cluster must be in the <i>available</i> state. For more information, see <a href="https://docs.aws.amazon.com/documentdb/latest/developerguide/db-cluster-stop-start.html">Stopping and Starting an Amazon DocumentDB Cluster</a>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBClusterIdentifier: z.string(),
        Action: z.literal('StopDBCluster'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionStopDBCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=StopDBCluster',
      description:
        'Stops the running cluster that is specified by <code>DBClusterIdentifier</code>. The cluster must be in the <i>available</i> state. For more information, see <a href="https://docs.aws.amazon.com/documentdb/latest/developerguide/db-cluster-stop-start.html">Stopping and Starting an Amazon DocumentDB Cluster</a>.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('StopDBCluster'), Version: z.literal('2014-10-31') })),
}
