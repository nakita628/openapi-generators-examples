import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  BooleanOptionalSchema,
  DoubleOptionalSchema,
  FilterSchema,
  IntegerOptionalSchema,
  LogTypeListSchema,
  OptionConfigurationSchema,
  ParameterSchema,
  ProcessorFeatureSchema,
  StringListSchema,
  StringSchema,
  TagSchema,
  UserAuthConfigSchema,
} from './components'

export const contract = {
  getActionAddRoleToDBCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=AddRoleToDBCluster',
      description: 'Associates an Identity and Access Management (IAM) role with a DB cluster.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBClusterIdentifier: z.string(),
        RoleArn: z.string(),
        FeatureName: z.string().exactOptional(),
        Action: z.literal('AddRoleToDBCluster'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionAddRoleToDBCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=AddRoleToDBCluster',
      description: 'Associates an Identity and Access Management (IAM) role with a DB cluster.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('AddRoleToDBCluster'), Version: z.literal('2014-10-31') })),
  getActionAddRoleToDBInstance: oc
    .route({
      method: 'GET',
      path: '/#Action=AddRoleToDBInstance',
      description:
        "<p>Associates an Amazon Web Services Identity and Access Management (IAM) role with a DB instance.</p> <note> <p>To add a role to a DB instance, the status of the DB instance must be <code>available</code>.</p> </note> <p>This command doesn't apply to RDS Custom.</p>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBInstanceIdentifier: z.string(),
        RoleArn: z.string(),
        FeatureName: z.string(),
        Action: z.literal('AddRoleToDBInstance'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionAddRoleToDBInstance: oc
    .route({
      method: 'POST',
      path: '/#Action=AddRoleToDBInstance',
      description:
        "<p>Associates an Amazon Web Services Identity and Access Management (IAM) role with a DB instance.</p> <note> <p>To add a role to a DB instance, the status of the DB instance must be <code>available</code>.</p> </note> <p>This command doesn't apply to RDS Custom.</p>",
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('AddRoleToDBInstance'), Version: z.literal('2014-10-31') }),
    ),
  getActionAddSourceIdentifierToSubscription: oc
    .route({
      method: 'GET',
      path: '/#Action=AddSourceIdentifierToSubscription',
      description: 'Adds a source identifier to an existing RDS event notification subscription.',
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
      description: 'Adds a source identifier to an existing RDS event notification subscription.',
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
        '<p>Adds metadata tags to an Amazon RDS resource. These tags can also be used with cost allocation reporting to track cost associated with Amazon RDS resources, or used in a Condition statement in an IAM policy for Amazon RDS.</p> <p>For an overview on tagging Amazon RDS resources, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Tagging.html">Tagging Amazon RDS Resources</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ResourceName: z.string(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          }),
        Action: z.literal('AddTagsToResource'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionAddTagsToResource: oc
    .route({
      method: 'POST',
      path: '/#Action=AddTagsToResource',
      description:
        '<p>Adds metadata tags to an Amazon RDS resource. These tags can also be used with cost allocation reporting to track cost associated with Amazon RDS resources, or used in a Condition statement in an IAM policy for Amazon RDS.</p> <p>For an overview on tagging Amazon RDS resources, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Tagging.html">Tagging Amazon RDS Resources</a>.</p>',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('AddTagsToResource'), Version: z.literal('2014-10-31') })),
  getActionApplyPendingMaintenanceAction: oc
    .route({
      method: 'GET',
      path: '/#Action=ApplyPendingMaintenanceAction',
      description:
        'Applies a pending maintenance action to a resource (for example, to a DB instance).',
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
        'Applies a pending maintenance action to a resource (for example, to a DB instance).',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('ApplyPendingMaintenanceAction'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionAuthorizeDBSecurityGroupIngress: oc
    .route({
      method: 'GET',
      path: '/#Action=AuthorizeDBSecurityGroupIngress',
      description:
        '<p>Enables ingress to a DBSecurityGroup using one of two forms of authorization. First, EC2 or VPC security groups can be added to the DBSecurityGroup if the application using the database is running on EC2 or VPC instances. Second, IP ranges are available if the application accessing your database is running on the internet. Required parameters for this API are one of CIDR range, EC2SecurityGroupId for VPC, or (EC2SecurityGroupOwnerId and either EC2SecurityGroupName or EC2SecurityGroupId for non-VPC).</p> <p>You can\'t authorize ingress from an EC2 security group in one Amazon Web Services Region to an Amazon RDS DB instance in another. You can\'t authorize ingress from a VPC security group in one VPC to an Amazon RDS DB instance in another.</p> <p>For an overview of CIDR ranges, go to the <a href="http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Wikipedia Tutorial</a>.</p> <note> <p>EC2-Classic was retired on August 15, 2022. If you haven\'t migrated from EC2-Classic to a VPC, we recommend that you migrate as soon as possible. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon EC2 User Guide</i>, the blog <a href="http://aws.amazon.com/blogs/aws/ec2-classic-is-retiring-heres-how-to-prepare/">EC2-Classic Networking is Retiring – Here’s How to Prepare</a>, and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.Non-VPC2VPC.html">Moving a DB instance not in a VPC into a VPC</a> in the <i>Amazon RDS User Guide</i>.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBSecurityGroupName: z.string(),
        CIDRIP: z.string().exactOptional(),
        EC2SecurityGroupName: z.string().exactOptional(),
        EC2SecurityGroupId: z.string().exactOptional(),
        EC2SecurityGroupOwnerId: z.string().exactOptional(),
        Action: z.literal('AuthorizeDBSecurityGroupIngress'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionAuthorizeDBSecurityGroupIngress: oc
    .route({
      method: 'POST',
      path: '/#Action=AuthorizeDBSecurityGroupIngress',
      description:
        '<p>Enables ingress to a DBSecurityGroup using one of two forms of authorization. First, EC2 or VPC security groups can be added to the DBSecurityGroup if the application using the database is running on EC2 or VPC instances. Second, IP ranges are available if the application accessing your database is running on the internet. Required parameters for this API are one of CIDR range, EC2SecurityGroupId for VPC, or (EC2SecurityGroupOwnerId and either EC2SecurityGroupName or EC2SecurityGroupId for non-VPC).</p> <p>You can\'t authorize ingress from an EC2 security group in one Amazon Web Services Region to an Amazon RDS DB instance in another. You can\'t authorize ingress from a VPC security group in one VPC to an Amazon RDS DB instance in another.</p> <p>For an overview of CIDR ranges, go to the <a href="http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Wikipedia Tutorial</a>.</p> <note> <p>EC2-Classic was retired on August 15, 2022. If you haven\'t migrated from EC2-Classic to a VPC, we recommend that you migrate as soon as possible. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon EC2 User Guide</i>, the blog <a href="http://aws.amazon.com/blogs/aws/ec2-classic-is-retiring-heres-how-to-prepare/">EC2-Classic Networking is Retiring – Here’s How to Prepare</a>, and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.Non-VPC2VPC.html">Moving a DB instance not in a VPC into a VPC</a> in the <i>Amazon RDS User Guide</i>.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('AuthorizeDBSecurityGroupIngress'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionBacktrackDBCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=BacktrackDBCluster',
      description:
        '<p>Backtracks a DB cluster to a specific time, without creating a new DB cluster.</p> <p>For more information on backtracking, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraMySQL.Managing.Backtrack.html"> Backtracking an Aurora DB Cluster</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This action applies only to Aurora MySQL DB clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBClusterIdentifier: z.string(),
        BacktrackTo: z.iso.datetime({ offset: true }),
        Force: z.stringbool().exactOptional(),
        UseEarliestTimeOnPointInTimeUnavailable: z.stringbool().exactOptional(),
        Action: z.literal('BacktrackDBCluster'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionBacktrackDBCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=BacktrackDBCluster',
      description:
        '<p>Backtracks a DB cluster to a specific time, without creating a new DB cluster.</p> <p>For more information on backtracking, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraMySQL.Managing.Backtrack.html"> Backtracking an Aurora DB Cluster</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This action applies only to Aurora MySQL DB clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('BacktrackDBCluster'), Version: z.literal('2014-10-31') })),
  getActionCancelExportTask: oc
    .route({
      method: 'GET',
      path: '/#Action=CancelExportTask',
      description:
        "Cancels an export task in progress that is exporting a snapshot or cluster to Amazon S3. Any data that has already been written to the S3 bucket isn't removed.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        ExportTaskIdentifier: z.string(),
        Action: z.literal('CancelExportTask'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionCancelExportTask: oc
    .route({
      method: 'POST',
      path: '/#Action=CancelExportTask',
      description:
        "Cancels an export task in progress that is exporting a snapshot or cluster to Amazon S3. Any data that has already been written to the S3 bucket isn't removed.",
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('CancelExportTask'), Version: z.literal('2014-10-31') })),
  getActionCopyDBClusterParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CopyDBClusterParameterGroup',
      description: 'Copies the specified DB cluster parameter group.',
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
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        Action: z.literal('CopyDBClusterParameterGroup'),
        Version: z.literal('2014-10-31'),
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
        '<p>Copies a snapshot of a DB cluster.</p> <p>To copy a DB cluster snapshot from a shared manual DB cluster snapshot, <code>SourceDBClusterSnapshotIdentifier</code> must be the Amazon Resource Name (ARN) of the shared DB cluster snapshot.</p> <p>You can copy an encrypted DB cluster snapshot from another Amazon Web Services Region. In that case, the Amazon Web Services Region where you call the <code>CopyDBClusterSnapshot</code> operation is the destination Amazon Web Services Region for the encrypted DB cluster snapshot to be copied to. To copy an encrypted DB cluster snapshot from another Amazon Web Services Region, you must provide the following values:</p> <ul> <li> <p> <code>KmsKeyId</code> - The Amazon Web Services Key Management System (Amazon Web Services KMS) key identifier for the key to use to encrypt the copy of the DB cluster snapshot in the destination Amazon Web Services Region.</p> </li> <li> <p> <code>TargetDBClusterSnapshotIdentifier</code> - The identifier for the new copy of the DB cluster snapshot in the destination Amazon Web Services Region.</p> </li> <li> <p> <code>SourceDBClusterSnapshotIdentifier</code> - The DB cluster snapshot identifier for the encrypted DB cluster snapshot to be copied. This identifier must be in the ARN format for the source Amazon Web Services Region and is the same value as the <code>SourceDBClusterSnapshotIdentifier</code> in the presigned URL.</p> </li> </ul> <p>To cancel the copy operation once it is in progress, delete the target DB cluster snapshot identified by <code>TargetDBClusterSnapshotIdentifier</code> while that DB cluster snapshot is in "copying" status.</p> <p>For more information on copying encrypted Amazon Aurora DB cluster snapshots from one Amazon Web Services Region to another, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_CopySnapshot.html"> Copying a Snapshot</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide</i>.</p>',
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
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        SourceRegion: z.string().exactOptional(),
        Action: z.literal('CopyDBClusterSnapshot'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionCopyDBClusterSnapshot: oc
    .route({
      method: 'POST',
      path: '/#Action=CopyDBClusterSnapshot',
      description:
        '<p>Copies a snapshot of a DB cluster.</p> <p>To copy a DB cluster snapshot from a shared manual DB cluster snapshot, <code>SourceDBClusterSnapshotIdentifier</code> must be the Amazon Resource Name (ARN) of the shared DB cluster snapshot.</p> <p>You can copy an encrypted DB cluster snapshot from another Amazon Web Services Region. In that case, the Amazon Web Services Region where you call the <code>CopyDBClusterSnapshot</code> operation is the destination Amazon Web Services Region for the encrypted DB cluster snapshot to be copied to. To copy an encrypted DB cluster snapshot from another Amazon Web Services Region, you must provide the following values:</p> <ul> <li> <p> <code>KmsKeyId</code> - The Amazon Web Services Key Management System (Amazon Web Services KMS) key identifier for the key to use to encrypt the copy of the DB cluster snapshot in the destination Amazon Web Services Region.</p> </li> <li> <p> <code>TargetDBClusterSnapshotIdentifier</code> - The identifier for the new copy of the DB cluster snapshot in the destination Amazon Web Services Region.</p> </li> <li> <p> <code>SourceDBClusterSnapshotIdentifier</code> - The DB cluster snapshot identifier for the encrypted DB cluster snapshot to be copied. This identifier must be in the ARN format for the source Amazon Web Services Region and is the same value as the <code>SourceDBClusterSnapshotIdentifier</code> in the presigned URL.</p> </li> </ul> <p>To cancel the copy operation once it is in progress, delete the target DB cluster snapshot identified by <code>TargetDBClusterSnapshotIdentifier</code> while that DB cluster snapshot is in "copying" status.</p> <p>For more information on copying encrypted Amazon Aurora DB cluster snapshots from one Amazon Web Services Region to another, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_CopySnapshot.html"> Copying a Snapshot</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('CopyDBClusterSnapshot'), Version: z.literal('2014-10-31') }),
    ),
  getActionCopyDBParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CopyDBParameterGroup',
      description: 'Copies the specified DB parameter group.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SourceDBParameterGroupIdentifier: z.string(),
        TargetDBParameterGroupIdentifier: z.string(),
        TargetDBParameterGroupDescription: z.string(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        Action: z.literal('CopyDBParameterGroup'),
        Version: z.literal('2014-10-31'),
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
      z.object({ Action: z.literal('CopyDBParameterGroup'), Version: z.literal('2014-10-31') }),
    ),
  getActionCopyDBSnapshot: oc
    .route({
      method: 'GET',
      path: '/#Action=CopyDBSnapshot',
      description:
        '<p>Copies the specified DB snapshot. The source DB snapshot must be in the <code>available</code> state.</p> <p>You can copy a snapshot from one Amazon Web Services Region to another. In that case, the Amazon Web Services Region where you call the <code>CopyDBSnapshot</code> operation is the destination Amazon Web Services Region for the DB snapshot copy.</p> <p>This command doesn\'t apply to RDS Custom.</p> <p>For more information about copying snapshots, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_CopySnapshot.html#USER_CopyDBSnapshot">Copying a DB Snapshot</a> in the <i>Amazon RDS User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SourceDBSnapshotIdentifier: z.string(),
        TargetDBSnapshotIdentifier: z.string(),
        KmsKeyId: z.string().exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        CopyTags: z.stringbool().exactOptional(),
        PreSignedUrl: z.string().exactOptional(),
        OptionGroupName: z.string().exactOptional(),
        TargetCustomAvailabilityZone: z.string().exactOptional(),
        CopyOptionGroup: z.stringbool().exactOptional(),
        SourceRegion: z.string().exactOptional(),
        Action: z.literal('CopyDBSnapshot'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionCopyDBSnapshot: oc
    .route({
      method: 'POST',
      path: '/#Action=CopyDBSnapshot',
      description:
        '<p>Copies the specified DB snapshot. The source DB snapshot must be in the <code>available</code> state.</p> <p>You can copy a snapshot from one Amazon Web Services Region to another. In that case, the Amazon Web Services Region where you call the <code>CopyDBSnapshot</code> operation is the destination Amazon Web Services Region for the DB snapshot copy.</p> <p>This command doesn\'t apply to RDS Custom.</p> <p>For more information about copying snapshots, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_CopySnapshot.html#USER_CopyDBSnapshot">Copying a DB Snapshot</a> in the <i>Amazon RDS User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('CopyDBSnapshot'), Version: z.literal('2014-10-31') })),
  getActionCopyOptionGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CopyOptionGroup',
      description: 'Copies the specified option group.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SourceOptionGroupIdentifier: z.string(),
        TargetOptionGroupIdentifier: z.string(),
        TargetOptionGroupDescription: z.string(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        Action: z.literal('CopyOptionGroup'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionCopyOptionGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=CopyOptionGroup',
      description: 'Copies the specified option group.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('CopyOptionGroup'), Version: z.literal('2014-10-31') })),
  getActionCreateBlueGreenDeployment: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateBlueGreenDeployment',
      description:
        '<p>Creates a blue/green deployment.</p> <p>A blue/green deployment creates a staging environment that copies the production environment. In a blue/green deployment, the blue environment is the current production environment. The green environment is the staging environment. The staging environment stays in sync with the current production environment using logical replication.</p> <p>You can make changes to the databases in the green environment without affecting production workloads. For example, you can upgrade the major or minor DB engine version, change database parameters, or make schema changes in the staging environment. You can thoroughly test changes in the green environment. When ready, you can switch over the environments to promote the green environment to be the new production environment. The switchover typically takes under a minute.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/blue-green-deployments.html"> Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon Aurora User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        BlueGreenDeploymentName: z
          .string()
          .regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/)
          .min(1)
          .max(60),
        Source: z
          .string()
          .regex(/^arn:[A-Za-z][0-9A-Za-z-:._]*/)
          .min(1)
          .max(2048),
        TargetEngineVersion: z
          .string()
          .regex(/[0-9A-Za-z-_.]+/)
          .min(1)
          .max(64)
          .exactOptional(),
        TargetDBParameterGroupName: z
          .string()
          .regex(/[A-Za-z](?!.*--)[0-9A-Za-z-]*[^-]|^default(?!.*--)(?!.*\.\.)[0-9A-Za-z-.]*[^-]/)
          .min(1)
          .max(255)
          .exactOptional(),
        TargetDBClusterParameterGroupName: z
          .string()
          .regex(/[A-Za-z](?!.*--)[0-9A-Za-z-]*[^-]|^default(?!.*--)(?!.*\.\.)[0-9A-Za-z-.]*[^-]/)
          .min(1)
          .max(255)
          .exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        Action: z.literal('CreateBlueGreenDeployment'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionCreateBlueGreenDeployment: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateBlueGreenDeployment',
      description:
        '<p>Creates a blue/green deployment.</p> <p>A blue/green deployment creates a staging environment that copies the production environment. In a blue/green deployment, the blue environment is the current production environment. The green environment is the staging environment. The staging environment stays in sync with the current production environment using logical replication.</p> <p>You can make changes to the databases in the green environment without affecting production workloads. For example, you can upgrade the major or minor DB engine version, change database parameters, or make schema changes in the staging environment. You can thoroughly test changes in the green environment. When ready, you can switch over the environments to promote the green environment to be the new production environment. The switchover typically takes under a minute.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/blue-green-deployments.html"> Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon Aurora User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('CreateBlueGreenDeployment'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionCreateCustomDBEngineVersion: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateCustomDBEngineVersion',
      description: 'Creates a custom DB engine version (CEV).',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Engine: z
          .string()
          .regex(/^[A-Za-z0-9-]{1,35}$/)
          .min(1)
          .max(35),
        EngineVersion: z
          .string()
          .regex(/^[a-z0-9_.-]{1,60}$/)
          .min(1)
          .max(60),
        DatabaseInstallationFilesS3BucketName: z
          .string()
          .regex(/.*/)
          .min(3)
          .max(63)
          .exactOptional(),
        DatabaseInstallationFilesS3Prefix: z.string().regex(/.*/).min(1).max(255).exactOptional(),
        ImageId: z.string().regex(/.*/).min(1).max(255).exactOptional(),
        KMSKeyId: z
          .string()
          .regex(/[a-zA-Z0-9_:\-\/]+/)
          .min(1)
          .max(2048)
          .exactOptional(),
        Description: z.string().regex(/.*/).min(1).max(1000).exactOptional(),
        Manifest: z
          .string()
          .regex(/[\s\S]*/)
          .min(1)
          .max(51000)
          .exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        Action: z.literal('CreateCustomDBEngineVersion'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionCreateCustomDBEngineVersion: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateCustomDBEngineVersion',
      description: 'Creates a custom DB engine version (CEV).',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('CreateCustomDBEngineVersion'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionCreateDBCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateDBCluster',
      description:
        '<p>Creates a new Amazon Aurora DB cluster or Multi-AZ DB cluster.</p> <p>If you create an Aurora DB cluster, the request creates an empty cluster. You must explicitly create the writer instance for your DB cluster using the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_CreateDBInstance.html">CreateDBInstance</a> operation. If you create a Multi-AZ DB cluster, the request creates a writer and two reader DB instances for you, each in a different Availability Zone.</p> <p>You can use the <code>ReplicationSourceIdentifier</code> parameter to create an Amazon Aurora DB cluster as a read replica of another DB cluster or Amazon RDS for MySQL or PostgreSQL DB instance. For more information about Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html">What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>You can also use the <code>ReplicationSourceIdentifier</code> parameter to create a Multi-AZ DB cluster read replica with an RDS for MySQL or PostgreSQL DB instance as the source. For more information about Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html">Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide</i>.</p>',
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
        CharacterSetName: z.string().exactOptional(),
        DatabaseName: z.string().exactOptional(),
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
        OptionGroupName: z.string().exactOptional(),
        PreferredBackupWindow: z.string().exactOptional(),
        PreferredMaintenanceWindow: z.string().exactOptional(),
        ReplicationSourceIdentifier: z.string().exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        StorageEncrypted: z.stringbool().exactOptional(),
        KmsKeyId: z.string().exactOptional(),
        PreSignedUrl: z.string().exactOptional(),
        EnableIAMDatabaseAuthentication: z.stringbool().exactOptional(),
        BacktrackWindow: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        EnableCloudwatchLogsExports: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        EngineMode: z.string().exactOptional(),
        ScalingConfiguration: z
          .object({
            MinCapacity: z
              .intersection(
                IntegerOptionalSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The minimum capacity for an Aurora DB cluster in <code>serverless</code> DB engine mode.</p> <p>For Aurora MySQL, valid capacity values are <code>1</code>, <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>128</code>, and <code>256</code>.</p> <p>For Aurora PostgreSQL, valid capacity values are <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>192</code>, and <code>384</code>.</p> <p>The minimum capacity must be less than or equal to the maximum capacity.</p>',
                  }),
              )
              .exactOptional(),
            MaxCapacity: z
              .intersection(
                IntegerOptionalSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The maximum capacity for an Aurora DB cluster in <code>serverless</code> DB engine mode.</p> <p>For Aurora MySQL, valid capacity values are <code>1</code>, <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>128</code>, and <code>256</code>.</p> <p>For Aurora PostgreSQL, valid capacity values are <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>192</code>, and <code>384</code>.</p> <p>The maximum capacity must be greater than or equal to the minimum capacity.</p>',
                  }),
              )
              .exactOptional(),
            AutoPause: z
              .intersection(
                BooleanOptionalSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>A value that indicates whether to allow or disallow automatic pause for an Aurora DB cluster in <code>serverless</code> DB engine mode. A DB cluster can be paused only when it's idle (it has no connections).</p> <note> <p>If a DB cluster is paused for more than seven days, the DB cluster might be backed up with a snapshot. In this case, the DB cluster is restored when there is a request to connect to it.</p> </note>",
                  }),
              )
              .exactOptional(),
            SecondsUntilAutoPause: z
              .intersection(
                IntegerOptionalSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The time, in seconds, before an Aurora DB cluster in <code>serverless</code> mode is paused.</p> <p>Specify a value between 300 and 86,400 seconds.</p>',
                  }),
              )
              .exactOptional(),
            TimeoutAction: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The action to take when the timeout is reached, either <code>ForceApplyCapacityChange</code> or <code>RollbackCapacityChange</code>.</p> <p> <code>ForceApplyCapacityChange</code> sets the capacity to the specified value as soon as possible.</p> <p> <code>RollbackCapacityChange</code>, the default, ignores the capacity change if a scaling point isn\'t found in the timeout period.</p> <important> <p>If you specify <code>ForceApplyCapacityChange</code>, connections that prevent Aurora Serverless v1 from finding a scaling point might be dropped.</p> </important> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless.how-it-works.html#aurora-serverless.how-it-works.auto-scaling"> Autoscaling for Aurora Serverless v1</a> in the <i>Amazon Aurora User Guide</i>.</p>',
                  }),
              )
              .exactOptional(),
            SecondsBeforeTimeout: z
              .intersection(
                IntegerOptionalSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The amount of time, in seconds, that Aurora Serverless v1 tries to find a scaling point to perform seamless scaling before enforcing the timeout action. The default is 300.</p> <p>Specify a value between 60 and 600 seconds.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Contains the scaling configuration of an Aurora Serverless v1 DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless.html">Using Amazon Aurora Serverless v1</a> in the <i>Amazon Aurora User Guide</i>.</p>',
          })
          .exactOptional(),
        DeletionProtection: z.stringbool().exactOptional(),
        GlobalClusterIdentifier: z.string().exactOptional(),
        EnableHttpEndpoint: z.stringbool().exactOptional(),
        CopyTagsToSnapshot: z.stringbool().exactOptional(),
        Domain: z.string().exactOptional(),
        DomainIAMRoleName: z.string().exactOptional(),
        EnableGlobalWriteForwarding: z.stringbool().exactOptional(),
        DBClusterInstanceClass: z.string().exactOptional(),
        AllocatedStorage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        StorageType: z.string().exactOptional(),
        Iops: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        PubliclyAccessible: z.stringbool().exactOptional(),
        AutoMinorVersionUpgrade: z.stringbool().exactOptional(),
        MonitoringInterval: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        MonitoringRoleArn: z.string().exactOptional(),
        EnablePerformanceInsights: z.stringbool().exactOptional(),
        PerformanceInsightsKMSKeyId: z.string().exactOptional(),
        PerformanceInsightsRetentionPeriod: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
        DBSystemId: z.string().exactOptional(),
        ManageMasterUserPassword: z.stringbool().exactOptional(),
        MasterUserSecretKmsKeyId: z.string().exactOptional(),
        EnableLocalWriteForwarding: z.stringbool().exactOptional(),
        SourceRegion: z.string().exactOptional(),
        Action: z.literal('CreateDBCluster'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionCreateDBCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateDBCluster',
      description:
        '<p>Creates a new Amazon Aurora DB cluster or Multi-AZ DB cluster.</p> <p>If you create an Aurora DB cluster, the request creates an empty cluster. You must explicitly create the writer instance for your DB cluster using the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/APIReference/API_CreateDBInstance.html">CreateDBInstance</a> operation. If you create a Multi-AZ DB cluster, the request creates a writer and two reader DB instances for you, each in a different Availability Zone.</p> <p>You can use the <code>ReplicationSourceIdentifier</code> parameter to create an Amazon Aurora DB cluster as a read replica of another DB cluster or Amazon RDS for MySQL or PostgreSQL DB instance. For more information about Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html">What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>You can also use the <code>ReplicationSourceIdentifier</code> parameter to create a Multi-AZ DB cluster read replica with an RDS for MySQL or PostgreSQL DB instance as the source. For more information about Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html">Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('CreateDBCluster'), Version: z.literal('2014-10-31') })),
  getActionCreateDBClusterEndpoint: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateDBClusterEndpoint',
      description:
        '<p>Creates a new custom endpoint and associates it with an Amazon Aurora DB cluster.</p> <note> <p>This action applies only to Aurora DB clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBClusterIdentifier: z.string(),
        DBClusterEndpointIdentifier: z.string(),
        EndpointType: z.string(),
        StaticMembers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        ExcludedMembers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        Action: z.literal('CreateDBClusterEndpoint'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionCreateDBClusterEndpoint: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateDBClusterEndpoint',
      description:
        '<p>Creates a new custom endpoint and associates it with an Amazon Aurora DB cluster.</p> <note> <p>This action applies only to Aurora DB clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('CreateDBClusterEndpoint'), Version: z.literal('2014-10-31') }),
    ),
  getActionCreateDBClusterParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateDBClusterParameterGroup',
      description:
        '<p>Creates a new DB cluster parameter group.</p> <p>Parameters in a DB cluster parameter group apply to all of the instances in a DB cluster.</p> <p>A DB cluster parameter group is initially created with the default parameters for the database engine used by instances in the DB cluster. To provide custom values for any of the parameters, you must modify the group after creating it using <code>ModifyDBClusterParameterGroup</code>. Once you\'ve created a DB cluster parameter group, you need to associate it with your DB cluster using <code>ModifyDBCluster</code>.</p> <p>When you associate a new DB cluster parameter group with a running Aurora DB cluster, reboot the DB instances in the DB cluster without failover for the new DB cluster parameter group and associated settings to take effect.</p> <p>When you associate a new DB cluster parameter group with a running Multi-AZ DB cluster, reboot the DB cluster without failover for the new DB cluster parameter group and associated settings to take effect.</p> <important> <p>After you create a DB cluster parameter group, you should wait at least 5 minutes before creating your first DB cluster that uses that DB cluster parameter group as the default parameter group. This allows Amazon RDS to fully complete the create action before the DB cluster parameter group is used as the default for a new DB cluster. This is especially important for parameters that are critical when creating the default database for a DB cluster, such as the character set for the default database defined by the <code>character_set_database</code> parameter. You can use the <i>Parameter Groups</i> option of the <a href="https://console.aws.amazon.com/rds/">Amazon RDS console</a> or the <code>DescribeDBClusterParameters</code> operation to verify that your DB cluster parameter group has been created or modified.</p> </important> <p>For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide</i>.</p>',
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
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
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
        '<p>Creates a new DB cluster parameter group.</p> <p>Parameters in a DB cluster parameter group apply to all of the instances in a DB cluster.</p> <p>A DB cluster parameter group is initially created with the default parameters for the database engine used by instances in the DB cluster. To provide custom values for any of the parameters, you must modify the group after creating it using <code>ModifyDBClusterParameterGroup</code>. Once you\'ve created a DB cluster parameter group, you need to associate it with your DB cluster using <code>ModifyDBCluster</code>.</p> <p>When you associate a new DB cluster parameter group with a running Aurora DB cluster, reboot the DB instances in the DB cluster without failover for the new DB cluster parameter group and associated settings to take effect.</p> <p>When you associate a new DB cluster parameter group with a running Multi-AZ DB cluster, reboot the DB cluster without failover for the new DB cluster parameter group and associated settings to take effect.</p> <important> <p>After you create a DB cluster parameter group, you should wait at least 5 minutes before creating your first DB cluster that uses that DB cluster parameter group as the default parameter group. This allows Amazon RDS to fully complete the create action before the DB cluster parameter group is used as the default for a new DB cluster. This is especially important for parameters that are critical when creating the default database for a DB cluster, such as the character set for the default database defined by the <code>character_set_database</code> parameter. You can use the <i>Parameter Groups</i> option of the <a href="https://console.aws.amazon.com/rds/">Amazon RDS console</a> or the <code>DescribeDBClusterParameters</code> operation to verify that your DB cluster parameter group has been created or modified.</p> </important> <p>For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide</i>.</p>',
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
      description:
        '<p>Creates a snapshot of a DB cluster.</p> <p>For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide</i>.</p>',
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
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        Action: z.literal('CreateDBClusterSnapshot'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionCreateDBClusterSnapshot: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateDBClusterSnapshot',
      description:
        '<p>Creates a snapshot of a DB cluster.</p> <p>For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('CreateDBClusterSnapshot'), Version: z.literal('2014-10-31') }),
    ),
  getActionCreateDBInstance: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateDBInstance',
      description:
        '<p>Creates a new DB instance.</p> <p>The new DB instance can be an RDS DB instance, or it can be a DB instance in an Aurora DB cluster. For an Aurora DB cluster, you can call this operation multiple times to add more than one DB instance to the cluster.</p> <p>For more information about creating an RDS DB instance, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_CreateDBInstance.html"> Creating an Amazon RDS DB instance</a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about creating a DB instance in an Aurora DB cluster, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.CreateInstance.html"> Creating an Amazon Aurora DB cluster</a> in the <i>Amazon Aurora User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBName: z.string().exactOptional(),
        DBInstanceIdentifier: z.string(),
        AllocatedStorage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        DBInstanceClass: z.string(),
        Engine: z.string(),
        MasterUsername: z.string().exactOptional(),
        MasterUserPassword: z.string().exactOptional(),
        DBSecurityGroups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        VpcSecurityGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        AvailabilityZone: z.string().exactOptional(),
        DBSubnetGroupName: z.string().exactOptional(),
        PreferredMaintenanceWindow: z.string().exactOptional(),
        DBParameterGroupName: z.string().exactOptional(),
        BackupRetentionPeriod: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        PreferredBackupWindow: z.string().exactOptional(),
        Port: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        MultiAZ: z.stringbool().exactOptional(),
        EngineVersion: z.string().exactOptional(),
        AutoMinorVersionUpgrade: z.stringbool().exactOptional(),
        LicenseModel: z.string().exactOptional(),
        Iops: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        OptionGroupName: z.string().exactOptional(),
        CharacterSetName: z.string().exactOptional(),
        NcharCharacterSetName: z.string().exactOptional(),
        PubliclyAccessible: z.stringbool().exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        DBClusterIdentifier: z.string().exactOptional(),
        StorageType: z.string().exactOptional(),
        TdeCredentialArn: z.string().exactOptional(),
        TdeCredentialPassword: z.string().exactOptional(),
        StorageEncrypted: z.stringbool().exactOptional(),
        KmsKeyId: z.string().exactOptional(),
        Domain: z.string().exactOptional(),
        DomainFqdn: z.string().exactOptional(),
        DomainOu: z.string().exactOptional(),
        DomainAuthSecretArn: z.string().exactOptional(),
        DomainDnsIps: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        CopyTagsToSnapshot: z.stringbool().exactOptional(),
        MonitoringInterval: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        MonitoringRoleArn: z.string().exactOptional(),
        DomainIAMRoleName: z.string().exactOptional(),
        PromotionTier: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Timezone: z.string().exactOptional(),
        EnableIAMDatabaseAuthentication: z.stringbool().exactOptional(),
        EnablePerformanceInsights: z.stringbool().exactOptional(),
        PerformanceInsightsKMSKeyId: z.string().exactOptional(),
        PerformanceInsightsRetentionPeriod: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        EnableCloudwatchLogsExports: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        ProcessorFeatures: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(ProcessorFeatureSchema, z.any())),
          )
          .exactOptional(),
        DeletionProtection: z.stringbool().exactOptional(),
        MaxAllocatedStorage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        EnableCustomerOwnedIp: z.stringbool().exactOptional(),
        CustomIamInstanceProfile: z.string().exactOptional(),
        BackupTarget: z.string().exactOptional(),
        NetworkType: z.string().exactOptional(),
        StorageThroughput: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ManageMasterUserPassword: z.stringbool().exactOptional(),
        MasterUserSecretKmsKeyId: z.string().exactOptional(),
        CACertificateIdentifier: z.string().exactOptional(),
        DBSystemId: z.string().exactOptional(),
        Action: z.literal('CreateDBInstance'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionCreateDBInstance: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateDBInstance',
      description:
        '<p>Creates a new DB instance.</p> <p>The new DB instance can be an RDS DB instance, or it can be a DB instance in an Aurora DB cluster. For an Aurora DB cluster, you can call this operation multiple times to add more than one DB instance to the cluster.</p> <p>For more information about creating an RDS DB instance, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_CreateDBInstance.html"> Creating an Amazon RDS DB instance</a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about creating a DB instance in an Aurora DB cluster, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.CreateInstance.html"> Creating an Amazon Aurora DB cluster</a> in the <i>Amazon Aurora User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('CreateDBInstance'), Version: z.literal('2014-10-31') })),
  getActionCreateDBInstanceReadReplica: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateDBInstanceReadReplica',
      description:
        '<p>Creates a new DB instance that acts as a read replica for an existing source DB instance or Multi-AZ DB cluster. You can create a read replica for a DB instance running MySQL, MariaDB, Oracle, PostgreSQL, or SQL Server. You can create a read replica for a Multi-AZ DB cluster running MySQL or PostgreSQL. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html">Working with read replicas</a> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html#multi-az-db-clusters-migrating-to-instance-with-read-replica">Migrating from a Multi-AZ DB cluster to a DB instance using a read replica</a> in the <i>Amazon RDS User Guide</i>.</p> <p>Amazon Aurora doesn\'t support this operation. Call the <code>CreateDBInstance</code> operation to create a DB instance for an Aurora DB cluster.</p> <p>All read replica DB instances are created with backups disabled. All other attributes (including DB security groups and DB parameter groups) are inherited from the source DB instance or cluster, except as specified.</p> <important> <p>Your source DB instance or cluster must have backup retention enabled.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBInstanceIdentifier: z.string(),
        SourceDBInstanceIdentifier: z.string().exactOptional(),
        DBInstanceClass: z.string().exactOptional(),
        AvailabilityZone: z.string().exactOptional(),
        Port: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        MultiAZ: z.stringbool().exactOptional(),
        AutoMinorVersionUpgrade: z.stringbool().exactOptional(),
        Iops: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        OptionGroupName: z.string().exactOptional(),
        DBParameterGroupName: z.string().exactOptional(),
        PubliclyAccessible: z.stringbool().exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        DBSubnetGroupName: z.string().exactOptional(),
        VpcSecurityGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        StorageType: z.string().exactOptional(),
        CopyTagsToSnapshot: z.stringbool().exactOptional(),
        MonitoringInterval: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        MonitoringRoleArn: z.string().exactOptional(),
        KmsKeyId: z.string().exactOptional(),
        PreSignedUrl: z.string().exactOptional(),
        EnableIAMDatabaseAuthentication: z.stringbool().exactOptional(),
        EnablePerformanceInsights: z.stringbool().exactOptional(),
        PerformanceInsightsKMSKeyId: z.string().exactOptional(),
        PerformanceInsightsRetentionPeriod: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        EnableCloudwatchLogsExports: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        ProcessorFeatures: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(ProcessorFeatureSchema, z.any())),
          )
          .exactOptional(),
        UseDefaultProcessorFeatures: z.stringbool().exactOptional(),
        DeletionProtection: z.stringbool().exactOptional(),
        Domain: z.string().exactOptional(),
        DomainIAMRoleName: z.string().exactOptional(),
        DomainFqdn: z.string().exactOptional(),
        DomainOu: z.string().exactOptional(),
        DomainAuthSecretArn: z.string().exactOptional(),
        DomainDnsIps: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        ReplicaMode: z.enum(['open-read-only', 'mounted']).exactOptional(),
        MaxAllocatedStorage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        CustomIamInstanceProfile: z.string().exactOptional(),
        NetworkType: z.string().exactOptional(),
        StorageThroughput: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        EnableCustomerOwnedIp: z.stringbool().exactOptional(),
        AllocatedStorage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        SourceDBClusterIdentifier: z.string().exactOptional(),
        SourceRegion: z.string().exactOptional(),
        Action: z.literal('CreateDBInstanceReadReplica'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionCreateDBInstanceReadReplica: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateDBInstanceReadReplica',
      description:
        '<p>Creates a new DB instance that acts as a read replica for an existing source DB instance or Multi-AZ DB cluster. You can create a read replica for a DB instance running MySQL, MariaDB, Oracle, PostgreSQL, or SQL Server. You can create a read replica for a Multi-AZ DB cluster running MySQL or PostgreSQL. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html">Working with read replicas</a> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html#multi-az-db-clusters-migrating-to-instance-with-read-replica">Migrating from a Multi-AZ DB cluster to a DB instance using a read replica</a> in the <i>Amazon RDS User Guide</i>.</p> <p>Amazon Aurora doesn\'t support this operation. Call the <code>CreateDBInstance</code> operation to create a DB instance for an Aurora DB cluster.</p> <p>All read replica DB instances are created with backups disabled. All other attributes (including DB security groups and DB parameter groups) are inherited from the source DB instance or cluster, except as specified.</p> <important> <p>Your source DB instance or cluster must have backup retention enabled.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('CreateDBInstanceReadReplica'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionCreateDBParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateDBParameterGroup',
      description:
        '<p>Creates a new DB parameter group.</p> <p>A DB parameter group is initially created with the default parameters for the database engine used by the DB instance. To provide custom values for any of the parameters, you must modify the group after creating it using <code>ModifyDBParameterGroup</code>. Once you\'ve created a DB parameter group, you need to associate it with your DB instance using <code>ModifyDBInstance</code>. When you associate a new DB parameter group with a running DB instance, you need to reboot the DB instance without failover for the new DB parameter group and associated settings to take effect.</p> <p>This command doesn\'t apply to RDS Custom.</p> <important> <p>After you create a DB parameter group, you should wait at least 5 minutes before creating your first DB instance that uses that DB parameter group as the default parameter group. This allows Amazon RDS to fully complete the create action before the parameter group is used as the default for a new DB instance. This is especially important for parameters that are critical when creating the default database for a DB instance, such as the character set for the default database defined by the <code>character_set_database</code> parameter. You can use the <i>Parameter Groups</i> option of the <a href="https://console.aws.amazon.com/rds/">Amazon RDS console</a> or the <i>DescribeDBParameters</i> command to verify that your DB parameter group has been created or modified.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBParameterGroupName: z.string(),
        DBParameterGroupFamily: z.string(),
        Description: z.string(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        Action: z.literal('CreateDBParameterGroup'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionCreateDBParameterGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateDBParameterGroup',
      description:
        '<p>Creates a new DB parameter group.</p> <p>A DB parameter group is initially created with the default parameters for the database engine used by the DB instance. To provide custom values for any of the parameters, you must modify the group after creating it using <code>ModifyDBParameterGroup</code>. Once you\'ve created a DB parameter group, you need to associate it with your DB instance using <code>ModifyDBInstance</code>. When you associate a new DB parameter group with a running DB instance, you need to reboot the DB instance without failover for the new DB parameter group and associated settings to take effect.</p> <p>This command doesn\'t apply to RDS Custom.</p> <important> <p>After you create a DB parameter group, you should wait at least 5 minutes before creating your first DB instance that uses that DB parameter group as the default parameter group. This allows Amazon RDS to fully complete the create action before the parameter group is used as the default for a new DB instance. This is especially important for parameters that are critical when creating the default database for a DB instance, such as the character set for the default database defined by the <code>character_set_database</code> parameter. You can use the <i>Parameter Groups</i> option of the <a href="https://console.aws.amazon.com/rds/">Amazon RDS console</a> or the <i>DescribeDBParameters</i> command to verify that your DB parameter group has been created or modified.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('CreateDBParameterGroup'), Version: z.literal('2014-10-31') }),
    ),
  getActionCreateDBProxy: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateDBProxy',
      description: 'Creates a new DB proxy.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBProxyName: z.string(),
        EngineFamily: z.enum(['MYSQL', 'POSTGRESQL', 'SQLSERVER']),
        Auth: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(UserAuthConfigSchema),
        ),
        RoleArn: z.string(),
        VpcSubnetIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        ),
        VpcSecurityGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        RequireTLS: z.stringbool().exactOptional(),
        IdleClientTimeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        DebugLogging: z.stringbool().exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        Action: z.literal('CreateDBProxy'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionCreateDBProxy: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateDBProxy',
      description: 'Creates a new DB proxy.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('CreateDBProxy'), Version: z.literal('2014-10-31') })),
  getActionCreateDBProxyEndpoint: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateDBProxyEndpoint',
      description:
        "Creates a <code>DBProxyEndpoint</code>. Only applies to proxies that are associated with Aurora DB clusters. You can use DB proxy endpoints to specify read/write or read-only access to the DB cluster. You can also use DB proxy endpoints to access a DB proxy through a different VPC than the proxy's default VPC.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBProxyName: z
          .string()
          .regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/)
          .min(1)
          .max(63),
        DBProxyEndpointName: z
          .string()
          .regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/)
          .min(1)
          .max(63),
        VpcSubnetIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        ),
        VpcSecurityGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        TargetRole: z.enum(['READ_WRITE', 'READ_ONLY']).exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        Action: z.literal('CreateDBProxyEndpoint'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionCreateDBProxyEndpoint: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateDBProxyEndpoint',
      description:
        "Creates a <code>DBProxyEndpoint</code>. Only applies to proxies that are associated with Aurora DB clusters. You can use DB proxy endpoints to specify read/write or read-only access to the DB cluster. You can also use DB proxy endpoints to access a DB proxy through a different VPC than the proxy's default VPC.",
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('CreateDBProxyEndpoint'), Version: z.literal('2014-10-31') }),
    ),
  getActionCreateDBSecurityGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateDBSecurityGroup',
      description:
        '<p>Creates a new DB security group. DB security groups control access to a DB instance.</p> <p>A DB security group controls access to EC2-Classic DB instances that are not in a VPC.</p> <note> <p>EC2-Classic was retired on August 15, 2022. If you haven\'t migrated from EC2-Classic to a VPC, we recommend that you migrate as soon as possible. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon EC2 User Guide</i>, the blog <a href="http://aws.amazon.com/blogs/aws/ec2-classic-is-retiring-heres-how-to-prepare/">EC2-Classic Networking is Retiring – Here’s How to Prepare</a>, and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.Non-VPC2VPC.html">Moving a DB instance not in a VPC into a VPC</a> in the <i>Amazon RDS User Guide</i>.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBSecurityGroupName: z.string(),
        DBSecurityGroupDescription: z.string(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        Action: z.literal('CreateDBSecurityGroup'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionCreateDBSecurityGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateDBSecurityGroup',
      description:
        '<p>Creates a new DB security group. DB security groups control access to a DB instance.</p> <p>A DB security group controls access to EC2-Classic DB instances that are not in a VPC.</p> <note> <p>EC2-Classic was retired on August 15, 2022. If you haven\'t migrated from EC2-Classic to a VPC, we recommend that you migrate as soon as possible. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon EC2 User Guide</i>, the blog <a href="http://aws.amazon.com/blogs/aws/ec2-classic-is-retiring-heres-how-to-prepare/">EC2-Classic Networking is Retiring – Here’s How to Prepare</a>, and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.Non-VPC2VPC.html">Moving a DB instance not in a VPC into a VPC</a> in the <i>Amazon RDS User Guide</i>.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('CreateDBSecurityGroup'), Version: z.literal('2014-10-31') }),
    ),
  getActionCreateDBSnapshot: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateDBSnapshot',
      description:
        'Creates a snapshot of a DB instance. The source DB instance must be in the <code>available</code> or <code>storage-optimization</code> state.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBSnapshotIdentifier: z.string(),
        DBInstanceIdentifier: z.string(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        Action: z.literal('CreateDBSnapshot'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionCreateDBSnapshot: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateDBSnapshot',
      description:
        'Creates a snapshot of a DB instance. The source DB instance must be in the <code>available</code> or <code>storage-optimization</code> state.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('CreateDBSnapshot'), Version: z.literal('2014-10-31') })),
  getActionCreateDBSubnetGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateDBSubnetGroup',
      description:
        'Creates a new DB subnet group. DB subnet groups must contain at least one subnet in at least two AZs in the Amazon Web Services Region.',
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
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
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
        'Creates a new DB subnet group. DB subnet groups must contain at least one subnet in at least two AZs in the Amazon Web Services Region.',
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
        '<p>Creates an RDS event notification subscription. This operation requires a topic Amazon Resource Name (ARN) created by either the RDS console, the SNS console, or the SNS API. To obtain an ARN with SNS, you must create a topic in Amazon SNS and subscribe to the topic. The ARN is displayed in the SNS console.</p> <p>You can specify the type of source (<code>SourceType</code>) that you want to be notified of and provide a list of RDS sources (<code>SourceIds</code>) that triggers the events. You can also provide a list of event categories (<code>EventCategories</code>) for events that you want to be notified of. For example, you can specify <code>SourceType</code> = <code>db-instance</code>, <code>SourceIds</code> = <code>mydbinstance1</code>, <code>mydbinstance2</code> and <code>EventCategories</code> = <code>Availability</code>, <code>Backup</code>.</p> <p>If you specify both the <code>SourceType</code> and <code>SourceIds</code>, such as <code>SourceType</code> = <code>db-instance</code> and <code>SourceIds</code> = <code>myDBInstance1</code>, you are notified of all the <code>db-instance</code> events for the specified source. If you specify a <code>SourceType</code> but do not specify <code>SourceIds</code>, you receive notice of the events for that source type for all your RDS sources. If you don\'t specify either the SourceType or the <code>SourceIds</code>, you are notified of events generated from all RDS sources belonging to your customer account.</p> <p>For more information about subscribing to an event for RDS DB engines, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Events.Subscribing.html"> Subscribing to Amazon RDS event notification</a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about subscribing to an event for Aurora DB engines, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_Events.Subscribing.html"> Subscribing to Amazon RDS event notification</a> in the <i>Amazon Aurora User Guide</i>.</p>',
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
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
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
        '<p>Creates an RDS event notification subscription. This operation requires a topic Amazon Resource Name (ARN) created by either the RDS console, the SNS console, or the SNS API. To obtain an ARN with SNS, you must create a topic in Amazon SNS and subscribe to the topic. The ARN is displayed in the SNS console.</p> <p>You can specify the type of source (<code>SourceType</code>) that you want to be notified of and provide a list of RDS sources (<code>SourceIds</code>) that triggers the events. You can also provide a list of event categories (<code>EventCategories</code>) for events that you want to be notified of. For example, you can specify <code>SourceType</code> = <code>db-instance</code>, <code>SourceIds</code> = <code>mydbinstance1</code>, <code>mydbinstance2</code> and <code>EventCategories</code> = <code>Availability</code>, <code>Backup</code>.</p> <p>If you specify both the <code>SourceType</code> and <code>SourceIds</code>, such as <code>SourceType</code> = <code>db-instance</code> and <code>SourceIds</code> = <code>myDBInstance1</code>, you are notified of all the <code>db-instance</code> events for the specified source. If you specify a <code>SourceType</code> but do not specify <code>SourceIds</code>, you receive notice of the events for that source type for all your RDS sources. If you don\'t specify either the SourceType or the <code>SourceIds</code>, you are notified of events generated from all RDS sources belonging to your customer account.</p> <p>For more information about subscribing to an event for RDS DB engines, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Events.Subscribing.html"> Subscribing to Amazon RDS event notification</a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about subscribing to an event for Aurora DB engines, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_Events.Subscribing.html"> Subscribing to Amazon RDS event notification</a> in the <i>Amazon Aurora User Guide</i>.</p>',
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
        '<p>Creates an Aurora global database spread across multiple Amazon Web Services Regions. The global database contains a single primary cluster with read-write capability, and a read-only secondary cluster that receives data from the primary cluster through high-speed replication performed by the Aurora storage subsystem.</p> <p>You can create a global database that is initially empty, and then create the primary and secondary DB clusters in the global database. Or you can specify an existing Aurora cluster during the create operation, and this cluster becomes the primary cluster of the global database.</p> <note> <p>This operation applies only to Aurora DB clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        GlobalClusterIdentifier: z.string().exactOptional(),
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
        '<p>Creates an Aurora global database spread across multiple Amazon Web Services Regions. The global database contains a single primary cluster with read-write capability, and a read-only secondary cluster that receives data from the primary cluster through high-speed replication performed by the Aurora storage subsystem.</p> <p>You can create a global database that is initially empty, and then create the primary and secondary DB clusters in the global database. Or you can specify an existing Aurora cluster during the create operation, and this cluster becomes the primary cluster of the global database.</p> <note> <p>This operation applies only to Aurora DB clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('CreateGlobalCluster'), Version: z.literal('2014-10-31') }),
    ),
  getActionCreateOptionGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateOptionGroup',
      description:
        "<p>Creates a new option group. You can create up to 20 option groups.</p> <p>This command doesn't apply to RDS Custom.</p>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        OptionGroupName: z.string(),
        EngineName: z.string(),
        MajorEngineVersion: z.string(),
        OptionGroupDescription: z.string(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        Action: z.literal('CreateOptionGroup'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionCreateOptionGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateOptionGroup',
      description:
        "<p>Creates a new option group. You can create up to 20 option groups.</p> <p>This command doesn't apply to RDS Custom.</p>",
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('CreateOptionGroup'), Version: z.literal('2014-10-31') })),
  getActionDeleteBlueGreenDeployment: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteBlueGreenDeployment',
      description:
        '<p>Deletes a blue/green deployment.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon Aurora User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        BlueGreenDeploymentIdentifier: z
          .string()
          .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
          .min(1)
          .max(255),
        DeleteTarget: z.stringbool().exactOptional(),
        Action: z.literal('DeleteBlueGreenDeployment'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDeleteBlueGreenDeployment: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteBlueGreenDeployment',
      description:
        '<p>Deletes a blue/green deployment.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon Aurora User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('DeleteBlueGreenDeployment'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDeleteCustomDBEngineVersion: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteCustomDBEngineVersion',
      description:
        '<p>Deletes a custom engine version. To run this command, make sure you meet the following prerequisites:</p> <ul> <li> <p>The CEV must not be the default for RDS Custom. If it is, change the default before running this command.</p> </li> <li> <p>The CEV must not be associated with an RDS Custom DB instance, RDS Custom instance snapshot, or automated backup of your RDS Custom instance.</p> </li> </ul> <p>Typically, deletion takes a few minutes.</p> <note> <p>The MediaImport service that imports files from Amazon S3 to create CEVs isn\'t integrated with Amazon Web Services CloudTrail. If you turn on data logging for Amazon RDS in CloudTrail, calls to the <code>DeleteCustomDbEngineVersion</code> event aren\'t logged. However, you might see calls from the API gateway that accesses your Amazon S3 bucket. These calls originate from the MediaImport service for the <code>DeleteCustomDbEngineVersion</code> event.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/custom-cev.html#custom-cev.delete">Deleting a CEV</a> in the <i>Amazon RDS User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Engine: z
          .string()
          .regex(/^[A-Za-z0-9-]{1,35}$/)
          .min(1)
          .max(35),
        EngineVersion: z
          .string()
          .regex(/^[a-z0-9_.-]{1,60}$/)
          .min(1)
          .max(60),
        Action: z.literal('DeleteCustomDBEngineVersion'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDeleteCustomDBEngineVersion: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteCustomDBEngineVersion',
      description:
        '<p>Deletes a custom engine version. To run this command, make sure you meet the following prerequisites:</p> <ul> <li> <p>The CEV must not be the default for RDS Custom. If it is, change the default before running this command.</p> </li> <li> <p>The CEV must not be associated with an RDS Custom DB instance, RDS Custom instance snapshot, or automated backup of your RDS Custom instance.</p> </li> </ul> <p>Typically, deletion takes a few minutes.</p> <note> <p>The MediaImport service that imports files from Amazon S3 to create CEVs isn\'t integrated with Amazon Web Services CloudTrail. If you turn on data logging for Amazon RDS in CloudTrail, calls to the <code>DeleteCustomDbEngineVersion</code> event aren\'t logged. However, you might see calls from the API gateway that accesses your Amazon S3 bucket. These calls originate from the MediaImport service for the <code>DeleteCustomDbEngineVersion</code> event.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/custom-cev.html#custom-cev.delete">Deleting a CEV</a> in the <i>Amazon RDS User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('DeleteCustomDBEngineVersion'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDeleteDBCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteDBCluster',
      description:
        '<p>The DeleteDBCluster action deletes a previously provisioned DB cluster. When you delete a DB cluster, all automated backups for that DB cluster are deleted and can\'t be recovered. Manual DB cluster snapshots of the specified DB cluster are not deleted.</p> <p>If you\'re deleting a Multi-AZ DB cluster with read replicas, all cluster members are terminated and read replicas are promoted to standalone instances.</p> <p>For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBClusterIdentifier: z.string(),
        SkipFinalSnapshot: z.stringbool().exactOptional(),
        FinalDBSnapshotIdentifier: z.string().exactOptional(),
        DeleteAutomatedBackups: z.stringbool().exactOptional(),
        Action: z.literal('DeleteDBCluster'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDeleteDBCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteDBCluster',
      description:
        '<p>The DeleteDBCluster action deletes a previously provisioned DB cluster. When you delete a DB cluster, all automated backups for that DB cluster are deleted and can\'t be recovered. Manual DB cluster snapshots of the specified DB cluster are not deleted.</p> <p>If you\'re deleting a Multi-AZ DB cluster with read replicas, all cluster members are terminated and read replicas are promoted to standalone instances.</p> <p>For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('DeleteDBCluster'), Version: z.literal('2014-10-31') })),
  getActionDeleteDBClusterAutomatedBackup: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteDBClusterAutomatedBackup',
      description:
        'Deletes automated backups using the <code>DbClusterResourceId</code> value of the source DB cluster or the Amazon Resource Name (ARN) of the automated backups.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DbClusterResourceId: z.string(),
        Action: z.literal('DeleteDBClusterAutomatedBackup'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDeleteDBClusterAutomatedBackup: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteDBClusterAutomatedBackup',
      description:
        'Deletes automated backups using the <code>DbClusterResourceId</code> value of the source DB cluster or the Amazon Resource Name (ARN) of the automated backups.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('DeleteDBClusterAutomatedBackup'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDeleteDBClusterEndpoint: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteDBClusterEndpoint',
      description:
        '<p>Deletes a custom endpoint and removes it from an Amazon Aurora DB cluster.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBClusterEndpointIdentifier: z.string(),
        Action: z.literal('DeleteDBClusterEndpoint'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDeleteDBClusterEndpoint: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteDBClusterEndpoint',
      description:
        '<p>Deletes a custom endpoint and removes it from an Amazon Aurora DB cluster.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('DeleteDBClusterEndpoint'), Version: z.literal('2014-10-31') }),
    ),
  getActionDeleteDBClusterParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteDBClusterParameterGroup',
      description:
        '<p>Deletes a specified DB cluster parameter group. The DB cluster parameter group to be deleted can\'t be associated with any DB clusters.</p> <p>For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide</i>.</p>',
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
        '<p>Deletes a specified DB cluster parameter group. The DB cluster parameter group to be deleted can\'t be associated with any DB clusters.</p> <p>For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide</i>.</p>',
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
        '<p>Deletes a DB cluster snapshot. If the snapshot is being copied, the copy operation is terminated.</p> <note> <p>The DB cluster snapshot must be in the <code>available</code> state to be deleted.</p> </note> <p>For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide</i>.</p>',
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
        '<p>Deletes a DB cluster snapshot. If the snapshot is being copied, the copy operation is terminated.</p> <note> <p>The DB cluster snapshot must be in the <code>available</code> state to be deleted.</p> </note> <p>For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('DeleteDBClusterSnapshot'), Version: z.literal('2014-10-31') }),
    ),
  getActionDeleteDBInstance: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteDBInstance',
      description:
        "<p>The DeleteDBInstance action deletes a previously provisioned DB instance. When you delete a DB instance, all automated backups for that instance are deleted and can't be recovered. Manual DB snapshots of the DB instance to be deleted by <code>DeleteDBInstance</code> are not deleted.</p> <p>If you request a final DB snapshot the status of the Amazon RDS DB instance is <code>deleting</code> until the DB snapshot is created. The API action <code>DescribeDBInstance</code> is used to monitor the status of this operation. The action can't be canceled or reverted once submitted.</p> <p>When a DB instance is in a failure state and has a status of <code>failed</code>, <code>incompatible-restore</code>, or <code>incompatible-network</code>, you can only delete it when you skip creation of the final snapshot with the <code>SkipFinalSnapshot</code> parameter.</p> <p>If the specified DB instance is part of an Amazon Aurora DB cluster, you can't delete the DB instance if both of the following conditions are true:</p> <ul> <li> <p>The DB cluster is a read replica of another Amazon Aurora DB cluster.</p> </li> <li> <p>The DB instance is the only instance in the DB cluster.</p> </li> </ul> <p>To delete a DB instance in this case, first call the <code>PromoteReadReplicaDBCluster</code> API action to promote the DB cluster so it's no longer a read replica. After the promotion completes, then call the <code>DeleteDBInstance</code> API action to delete the final instance in the DB cluster.</p>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBInstanceIdentifier: z.string(),
        SkipFinalSnapshot: z.stringbool().exactOptional(),
        FinalDBSnapshotIdentifier: z.string().exactOptional(),
        DeleteAutomatedBackups: z.stringbool().exactOptional(),
        Action: z.literal('DeleteDBInstance'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDeleteDBInstance: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteDBInstance',
      description:
        "<p>The DeleteDBInstance action deletes a previously provisioned DB instance. When you delete a DB instance, all automated backups for that instance are deleted and can't be recovered. Manual DB snapshots of the DB instance to be deleted by <code>DeleteDBInstance</code> are not deleted.</p> <p>If you request a final DB snapshot the status of the Amazon RDS DB instance is <code>deleting</code> until the DB snapshot is created. The API action <code>DescribeDBInstance</code> is used to monitor the status of this operation. The action can't be canceled or reverted once submitted.</p> <p>When a DB instance is in a failure state and has a status of <code>failed</code>, <code>incompatible-restore</code>, or <code>incompatible-network</code>, you can only delete it when you skip creation of the final snapshot with the <code>SkipFinalSnapshot</code> parameter.</p> <p>If the specified DB instance is part of an Amazon Aurora DB cluster, you can't delete the DB instance if both of the following conditions are true:</p> <ul> <li> <p>The DB cluster is a read replica of another Amazon Aurora DB cluster.</p> </li> <li> <p>The DB instance is the only instance in the DB cluster.</p> </li> </ul> <p>To delete a DB instance in this case, first call the <code>PromoteReadReplicaDBCluster</code> API action to promote the DB cluster so it's no longer a read replica. After the promotion completes, then call the <code>DeleteDBInstance</code> API action to delete the final instance in the DB cluster.</p>",
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('DeleteDBInstance'), Version: z.literal('2014-10-31') })),
  getActionDeleteDBInstanceAutomatedBackup: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteDBInstanceAutomatedBackup',
      description:
        'Deletes automated backups using the <code>DbiResourceId</code> value of the source DB instance or the Amazon Resource Name (ARN) of the automated backups.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DbiResourceId: z.string().exactOptional(),
        DBInstanceAutomatedBackupsArn: z.string().exactOptional(),
        Action: z.literal('DeleteDBInstanceAutomatedBackup'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDeleteDBInstanceAutomatedBackup: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteDBInstanceAutomatedBackup',
      description:
        'Deletes automated backups using the <code>DbiResourceId</code> value of the source DB instance or the Amazon Resource Name (ARN) of the automated backups.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('DeleteDBInstanceAutomatedBackup'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDeleteDBParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteDBParameterGroup',
      description:
        "Deletes a specified DB parameter group. The DB parameter group to be deleted can't be associated with any DB instances.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBParameterGroupName: z.string(),
        Action: z.literal('DeleteDBParameterGroup'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDeleteDBParameterGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteDBParameterGroup',
      description:
        "Deletes a specified DB parameter group. The DB parameter group to be deleted can't be associated with any DB instances.",
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('DeleteDBParameterGroup'), Version: z.literal('2014-10-31') }),
    ),
  getActionDeleteDBProxy: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteDBProxy',
      description: 'Deletes an existing DB proxy.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBProxyName: z.string(),
        Action: z.literal('DeleteDBProxy'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDeleteDBProxy: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteDBProxy',
      description: 'Deletes an existing DB proxy.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('DeleteDBProxy'), Version: z.literal('2014-10-31') })),
  getActionDeleteDBProxyEndpoint: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteDBProxyEndpoint',
      description:
        "Deletes a <code>DBProxyEndpoint</code>. Doing so removes the ability to access the DB proxy using the endpoint that you defined. The endpoint that you delete might have provided capabilities such as read/write or read-only operations, or using a different VPC than the DB proxy's default VPC.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBProxyEndpointName: z
          .string()
          .regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/)
          .min(1)
          .max(63),
        Action: z.literal('DeleteDBProxyEndpoint'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDeleteDBProxyEndpoint: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteDBProxyEndpoint',
      description:
        "Deletes a <code>DBProxyEndpoint</code>. Doing so removes the ability to access the DB proxy using the endpoint that you defined. The endpoint that you delete might have provided capabilities such as read/write or read-only operations, or using a different VPC than the DB proxy's default VPC.",
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('DeleteDBProxyEndpoint'), Version: z.literal('2014-10-31') }),
    ),
  getActionDeleteDBSecurityGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteDBSecurityGroup',
      description:
        '<p>Deletes a DB security group.</p> <p>The specified DB security group must not be associated with any DB instances.</p> <note> <p>EC2-Classic was retired on August 15, 2022. If you haven\'t migrated from EC2-Classic to a VPC, we recommend that you migrate as soon as possible. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon EC2 User Guide</i>, the blog <a href="http://aws.amazon.com/blogs/aws/ec2-classic-is-retiring-heres-how-to-prepare/">EC2-Classic Networking is Retiring – Here’s How to Prepare</a>, and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.Non-VPC2VPC.html">Moving a DB instance not in a VPC into a VPC</a> in the <i>Amazon RDS User Guide</i>.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBSecurityGroupName: z.string(),
        Action: z.literal('DeleteDBSecurityGroup'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDeleteDBSecurityGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteDBSecurityGroup',
      description:
        '<p>Deletes a DB security group.</p> <p>The specified DB security group must not be associated with any DB instances.</p> <note> <p>EC2-Classic was retired on August 15, 2022. If you haven\'t migrated from EC2-Classic to a VPC, we recommend that you migrate as soon as possible. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon EC2 User Guide</i>, the blog <a href="http://aws.amazon.com/blogs/aws/ec2-classic-is-retiring-heres-how-to-prepare/">EC2-Classic Networking is Retiring – Here’s How to Prepare</a>, and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.Non-VPC2VPC.html">Moving a DB instance not in a VPC into a VPC</a> in the <i>Amazon RDS User Guide</i>.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('DeleteDBSecurityGroup'), Version: z.literal('2014-10-31') }),
    ),
  getActionDeleteDBSnapshot: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteDBSnapshot',
      description:
        '<p>Deletes a DB snapshot. If the snapshot is being copied, the copy operation is terminated.</p> <note> <p>The DB snapshot must be in the <code>available</code> state to be deleted.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBSnapshotIdentifier: z.string(),
        Action: z.literal('DeleteDBSnapshot'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDeleteDBSnapshot: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteDBSnapshot',
      description:
        '<p>Deletes a DB snapshot. If the snapshot is being copied, the copy operation is terminated.</p> <note> <p>The DB snapshot must be in the <code>available</code> state to be deleted.</p> </note>',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('DeleteDBSnapshot'), Version: z.literal('2014-10-31') })),
  getActionDeleteDBSubnetGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteDBSubnetGroup',
      description:
        '<p>Deletes a DB subnet group.</p> <note> <p>The specified database subnet group must not be associated with any DB instances.</p> </note>',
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
        '<p>Deletes a DB subnet group.</p> <note> <p>The specified database subnet group must not be associated with any DB instances.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('DeleteDBSubnetGroup'), Version: z.literal('2014-10-31') }),
    ),
  getActionDeleteEventSubscription: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteEventSubscription',
      description: 'Deletes an RDS event notification subscription.',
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
      description: 'Deletes an RDS event notification subscription.',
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
        '<p>Deletes a global database cluster. The primary and secondary clusters must already be detached or destroyed first.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        GlobalClusterIdentifier: z.string(),
        Action: z.literal('DeleteGlobalCluster'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDeleteGlobalCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteGlobalCluster',
      description:
        '<p>Deletes a global database cluster. The primary and secondary clusters must already be detached or destroyed first.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('DeleteGlobalCluster'), Version: z.literal('2014-10-31') }),
    ),
  getActionDeleteOptionGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteOptionGroup',
      description: 'Deletes an existing option group.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        OptionGroupName: z.string(),
        Action: z.literal('DeleteOptionGroup'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDeleteOptionGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteOptionGroup',
      description: 'Deletes an existing option group.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('DeleteOptionGroup'), Version: z.literal('2014-10-31') })),
  getActionDeregisterDBProxyTargets: oc
    .route({
      method: 'GET',
      path: '/#Action=DeregisterDBProxyTargets',
      description:
        'Remove the association between one or more <code>DBProxyTarget</code> data structures and a <code>DBProxyTargetGroup</code>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBProxyName: z.string(),
        TargetGroupName: z.string().exactOptional(),
        DBInstanceIdentifiers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        DBClusterIdentifiers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        Action: z.literal('DeregisterDBProxyTargets'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDeregisterDBProxyTargets: oc
    .route({
      method: 'POST',
      path: '/#Action=DeregisterDBProxyTargets',
      description:
        'Remove the association between one or more <code>DBProxyTarget</code> data structures and a <code>DBProxyTargetGroup</code>.',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('DeregisterDBProxyTargets'), Version: z.literal('2014-10-31') }),
    ),
  getActionDescribeAccountAttributes: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeAccountAttributes',
      description:
        "<p>Lists all of the attributes for a customer account. The attributes include Amazon RDS quotas for the account, such as the number of DB instances allowed. The description for a quota includes the quota name, current usage toward that quota, and the quota's maximum value.</p> <p>This command doesn't take any parameters.</p>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('DescribeAccountAttributes'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDescribeAccountAttributes: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeAccountAttributes',
      description:
        "<p>Lists all of the attributes for a customer account. The attributes include Amazon RDS quotas for the account, such as the number of DB instances allowed. The description for a quota includes the quota name, current usage toward that quota, and the quota's maximum value.</p> <p>This command doesn't take any parameters.</p>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('DescribeAccountAttributes'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDescribeBlueGreenDeployments: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeBlueGreenDeployments',
      description:
        '<p>Describes one or more blue/green deployments.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/blue-green-deployments.html"> Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon Aurora User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        BlueGreenDeploymentIdentifier: z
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
        Marker: z.string().exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(20).max(100),
          )
          .exactOptional(),
        Action: z.literal('DescribeBlueGreenDeployments'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDescribeBlueGreenDeployments: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeBlueGreenDeployments',
      description:
        '<p>Describes one or more blue/green deployments.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/blue-green-deployments.html"> Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon Aurora User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeBlueGreenDeployments'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDescribeCertificates: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeCertificates',
      description:
        '<p>Lists the set of CA certificates provided by Amazon RDS for this Amazon Web Services account.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.SSL.html">Using SSL/TLS to encrypt a connection to a DB instance</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/UsingWithRDS.SSL.html"> Using SSL/TLS to encrypt a connection to a DB cluster</a> in the <i>Amazon Aurora User Guide</i>.</p>',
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
        '<p>Lists the set of CA certificates provided by Amazon RDS for this Amazon Web Services account.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.SSL.html">Using SSL/TLS to encrypt a connection to a DB instance</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/UsingWithRDS.SSL.html"> Using SSL/TLS to encrypt a connection to a DB cluster</a> in the <i>Amazon Aurora User Guide</i>.</p>',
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
  getActionDescribeDBClusterAutomatedBackups: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDBClusterAutomatedBackups',
      description:
        '<p>Displays backups for both current and deleted DB clusters. For example, use this operation to find details about automated backups for previously deleted clusters. Current clusters are returned for both the <code>DescribeDBClusterAutomatedBackups</code> and <code>DescribeDBClusters</code> operations.</p> <p>All parameters are optional.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DbClusterResourceId: z.string().exactOptional(),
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
        Action: z.literal('DescribeDBClusterAutomatedBackups'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDescribeDBClusterAutomatedBackups: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeDBClusterAutomatedBackups',
      description:
        '<p>Displays backups for both current and deleted DB clusters. For example, use this operation to find details about automated backups for previously deleted clusters. Current clusters are returned for both the <code>DescribeDBClusterAutomatedBackups</code> and <code>DescribeDBClusters</code> operations.</p> <p>All parameters are optional.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('DescribeDBClusterAutomatedBackups'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDescribeDBClusterBacktracks: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDBClusterBacktracks',
      description:
        '<p>Returns information about backtracks for a DB cluster.</p> <p>For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This action only applies to Aurora MySQL DB clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBClusterIdentifier: z.string(),
        BacktrackIdentifier: z.string().exactOptional(),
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
        Action: z.literal('DescribeDBClusterBacktracks'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDescribeDBClusterBacktracks: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeDBClusterBacktracks',
      description:
        '<p>Returns information about backtracks for a DB cluster.</p> <p>For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This action only applies to Aurora MySQL DB clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeDBClusterBacktracks'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDescribeDBClusterEndpoints: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDBClusterEndpoints',
      description:
        '<p>Returns information about endpoints for an Amazon Aurora DB cluster.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBClusterIdentifier: z.string().exactOptional(),
        DBClusterEndpointIdentifier: z.string().exactOptional(),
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
        Action: z.literal('DescribeDBClusterEndpoints'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDescribeDBClusterEndpoints: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeDBClusterEndpoints',
      description:
        '<p>Returns information about endpoints for an Amazon Aurora DB cluster.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeDBClusterEndpoints'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDescribeDBClusterParameterGroups: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDBClusterParameterGroups',
      description:
        '<p>Returns a list of <code>DBClusterParameterGroup</code> descriptions. If a <code>DBClusterParameterGroupName</code> parameter is specified, the list will contain only the description of the specified DB cluster parameter group.</p> <p>For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide</i>.</p>',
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
        '<p>Returns a list of <code>DBClusterParameterGroup</code> descriptions. If a <code>DBClusterParameterGroupName</code> parameter is specified, the list will contain only the description of the specified DB cluster parameter group.</p> <p>For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide</i>.</p>',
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
      description:
        '<p>Returns the detailed parameter list for a particular DB cluster parameter group.</p> <p>For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide</i>.</p>',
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
      description:
        '<p>Returns the detailed parameter list for a particular DB cluster parameter group.</p> <p>For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide</i>.</p>',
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
        '<p>Returns a list of DB cluster snapshot attribute names and values for a manual DB cluster snapshot.</p> <p>When sharing snapshots with other Amazon Web Services accounts, <code>DescribeDBClusterSnapshotAttributes</code> returns the <code>restore</code> attribute and a list of IDs for the Amazon Web Services accounts that are authorized to copy or restore the manual DB cluster snapshot. If <code>all</code> is included in the list of values for the <code>restore</code> attribute, then the manual DB cluster snapshot is public and can be copied or restored by all Amazon Web Services accounts.</p> <p>To add or remove access for an Amazon Web Services account to copy or restore a manual DB cluster snapshot, or to make the manual DB cluster snapshot public or private, use the <code>ModifyDBClusterSnapshotAttribute</code> API action.</p>',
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
        '<p>Returns a list of DB cluster snapshot attribute names and values for a manual DB cluster snapshot.</p> <p>When sharing snapshots with other Amazon Web Services accounts, <code>DescribeDBClusterSnapshotAttributes</code> returns the <code>restore</code> attribute and a list of IDs for the Amazon Web Services accounts that are authorized to copy or restore the manual DB cluster snapshot. If <code>all</code> is included in the list of values for the <code>restore</code> attribute, then the manual DB cluster snapshot is public and can be copied or restored by all Amazon Web Services accounts.</p> <p>To add or remove access for an Amazon Web Services account to copy or restore a manual DB cluster snapshot, or to make the manual DB cluster snapshot public or private, use the <code>ModifyDBClusterSnapshotAttribute</code> API action.</p>',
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
        '<p>Returns information about DB cluster snapshots. This API action supports pagination.</p> <p>For more information on Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide</i>.</p>',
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
        DbClusterResourceId: z.string().exactOptional(),
        Action: z.literal('DescribeDBClusterSnapshots'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDescribeDBClusterSnapshots: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeDBClusterSnapshots',
      description:
        '<p>Returns information about DB cluster snapshots. This API action supports pagination.</p> <p>For more information on Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide</i>.</p>',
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
        '<p>Describes existing Amazon Aurora DB clusters and Multi-AZ DB clusters. This API supports pagination.</p> <p>For more information on Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This operation can also return information for Amazon Neptune DB instances and Amazon DocumentDB instances.</p>',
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
        IncludeShared: z.stringbool().exactOptional(),
        Action: z.literal('DescribeDBClusters'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDescribeDBClusters: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeDBClusters',
      description:
        '<p>Describes existing Amazon Aurora DB clusters and Multi-AZ DB clusters. This API supports pagination.</p> <p>For more information on Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide</i>.</p> <p>This operation can also return information for Amazon Neptune DB instances and Amazon DocumentDB instances.</p>',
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
      description: 'Returns a list of the available DB engines.',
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
        IncludeAll: z.stringbool().exactOptional(),
        Action: z.literal('DescribeDBEngineVersions'),
        Version: z.literal('2014-10-31'),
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
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeDBEngineVersions'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDescribeDBInstanceAutomatedBackups: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDBInstanceAutomatedBackups',
      description:
        '<p>Displays backups for both current and deleted instances. For example, use this operation to find details about automated backups for previously deleted instances. Current instances with retention periods greater than zero (0) are returned for both the <code>DescribeDBInstanceAutomatedBackups</code> and <code>DescribeDBInstances</code> operations.</p> <p>All parameters are optional.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DbiResourceId: z.string().exactOptional(),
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
        DBInstanceAutomatedBackupsArn: z.string().exactOptional(),
        Action: z.literal('DescribeDBInstanceAutomatedBackups'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDescribeDBInstanceAutomatedBackups: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeDBInstanceAutomatedBackups',
      description:
        '<p>Displays backups for both current and deleted instances. For example, use this operation to find details about automated backups for previously deleted instances. Current instances with retention periods greater than zero (0) are returned for both the <code>DescribeDBInstanceAutomatedBackups</code> and <code>DescribeDBInstances</code> operations.</p> <p>All parameters are optional.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeDBInstanceAutomatedBackups'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDescribeDBInstances: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDBInstances',
      description:
        '<p>Describes provisioned RDS instances. This API supports pagination.</p> <note> <p>This operation can also return information for Amazon Neptune DB instances and Amazon DocumentDB instances.</p> </note>',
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
        '<p>Describes provisioned RDS instances. This API supports pagination.</p> <note> <p>This operation can also return information for Amazon Neptune DB instances and Amazon DocumentDB instances.</p> </note>',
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
  getActionDescribeDBLogFiles: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDBLogFiles',
      description:
        "<p>Returns a list of DB log files for the DB instance.</p> <p>This command doesn't apply to RDS Custom.</p>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBInstanceIdentifier: z.string(),
        FilenameContains: z.string().exactOptional(),
        FileLastWritten: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        FileSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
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
        Action: z.literal('DescribeDBLogFiles'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDescribeDBLogFiles: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeDBLogFiles',
      description:
        "<p>Returns a list of DB log files for the DB instance.</p> <p>This command doesn't apply to RDS Custom.</p>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeDBLogFiles'),
        Version: z.literal('2014-10-31'),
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
      z.object({
        DBParameterGroupName: z.string().exactOptional(),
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
        Action: z.literal('DescribeDBParameterGroups'),
        Version: z.literal('2014-10-31'),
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
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeDBParameterGroups'),
        Version: z.literal('2014-10-31'),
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
      z.object({
        DBParameterGroupName: z.string(),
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
        Action: z.literal('DescribeDBParameters'),
        Version: z.literal('2014-10-31'),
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
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeDBParameters'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDescribeDBProxies: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDBProxies',
      description: 'Returns information about DB proxies.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBProxyName: z.string().exactOptional(),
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
            z.number().int().min(20).max(100),
          )
          .exactOptional(),
        Action: z.literal('DescribeDBProxies'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDescribeDBProxies: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeDBProxies',
      description: 'Returns information about DB proxies.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeDBProxies'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDescribeDBProxyEndpoints: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDBProxyEndpoints',
      description: 'Returns information about DB proxy endpoints.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBProxyName: z
          .string()
          .regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/)
          .min(1)
          .max(63)
          .exactOptional(),
        DBProxyEndpointName: z
          .string()
          .regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/)
          .min(1)
          .max(63)
          .exactOptional(),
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
            z.number().int().min(20).max(100),
          )
          .exactOptional(),
        Action: z.literal('DescribeDBProxyEndpoints'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDescribeDBProxyEndpoints: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeDBProxyEndpoints',
      description: 'Returns information about DB proxy endpoints.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeDBProxyEndpoints'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDescribeDBProxyTargetGroups: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDBProxyTargetGroups',
      description:
        'Returns information about DB proxy target groups, represented by <code>DBProxyTargetGroup</code> data structures.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBProxyName: z.string(),
        TargetGroupName: z.string().exactOptional(),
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
            z.number().int().min(20).max(100),
          )
          .exactOptional(),
        Action: z.literal('DescribeDBProxyTargetGroups'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDescribeDBProxyTargetGroups: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeDBProxyTargetGroups',
      description:
        'Returns information about DB proxy target groups, represented by <code>DBProxyTargetGroup</code> data structures.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeDBProxyTargetGroups'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDescribeDBProxyTargets: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDBProxyTargets',
      description:
        'Returns information about <code>DBProxyTarget</code> objects. This API supports pagination.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBProxyName: z.string(),
        TargetGroupName: z.string().exactOptional(),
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
            z.number().int().min(20).max(100),
          )
          .exactOptional(),
        Action: z.literal('DescribeDBProxyTargets'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDescribeDBProxyTargets: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeDBProxyTargets',
      description:
        'Returns information about <code>DBProxyTarget</code> objects. This API supports pagination.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeDBProxyTargets'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDescribeDBSecurityGroups: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDBSecurityGroups',
      description:
        '<p>Returns a list of <code>DBSecurityGroup</code> descriptions. If a <code>DBSecurityGroupName</code> is specified, the list will contain only the descriptions of the specified DB security group.</p> <note> <p>EC2-Classic was retired on August 15, 2022. If you haven\'t migrated from EC2-Classic to a VPC, we recommend that you migrate as soon as possible. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon EC2 User Guide</i>, the blog <a href="http://aws.amazon.com/blogs/aws/ec2-classic-is-retiring-heres-how-to-prepare/">EC2-Classic Networking is Retiring – Here’s How to Prepare</a>, and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.Non-VPC2VPC.html">Moving a DB instance not in a VPC into a VPC</a> in the <i>Amazon RDS User Guide</i>.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBSecurityGroupName: z.string().exactOptional(),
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
        Action: z.literal('DescribeDBSecurityGroups'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDescribeDBSecurityGroups: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeDBSecurityGroups',
      description:
        '<p>Returns a list of <code>DBSecurityGroup</code> descriptions. If a <code>DBSecurityGroupName</code> is specified, the list will contain only the descriptions of the specified DB security group.</p> <note> <p>EC2-Classic was retired on August 15, 2022. If you haven\'t migrated from EC2-Classic to a VPC, we recommend that you migrate as soon as possible. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon EC2 User Guide</i>, the blog <a href="http://aws.amazon.com/blogs/aws/ec2-classic-is-retiring-heres-how-to-prepare/">EC2-Classic Networking is Retiring – Here’s How to Prepare</a>, and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.Non-VPC2VPC.html">Moving a DB instance not in a VPC into a VPC</a> in the <i>Amazon RDS User Guide</i>.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeDBSecurityGroups'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDescribeDBSnapshotAttributes: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDBSnapshotAttributes',
      description:
        '<p>Returns a list of DB snapshot attribute names and values for a manual DB snapshot.</p> <p>When sharing snapshots with other Amazon Web Services accounts, <code>DescribeDBSnapshotAttributes</code> returns the <code>restore</code> attribute and a list of IDs for the Amazon Web Services accounts that are authorized to copy or restore the manual DB snapshot. If <code>all</code> is included in the list of values for the <code>restore</code> attribute, then the manual DB snapshot is public and can be copied or restored by all Amazon Web Services accounts.</p> <p>To add or remove access for an Amazon Web Services account to copy or restore a manual DB snapshot, or to make the manual DB snapshot public or private, use the <code>ModifyDBSnapshotAttribute</code> API action.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBSnapshotIdentifier: z.string(),
        Action: z.literal('DescribeDBSnapshotAttributes'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDescribeDBSnapshotAttributes: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeDBSnapshotAttributes',
      description:
        '<p>Returns a list of DB snapshot attribute names and values for a manual DB snapshot.</p> <p>When sharing snapshots with other Amazon Web Services accounts, <code>DescribeDBSnapshotAttributes</code> returns the <code>restore</code> attribute and a list of IDs for the Amazon Web Services accounts that are authorized to copy or restore the manual DB snapshot. If <code>all</code> is included in the list of values for the <code>restore</code> attribute, then the manual DB snapshot is public and can be copied or restored by all Amazon Web Services accounts.</p> <p>To add or remove access for an Amazon Web Services account to copy or restore a manual DB snapshot, or to make the manual DB snapshot public or private, use the <code>ModifyDBSnapshotAttribute</code> API action.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('DescribeDBSnapshotAttributes'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDescribeDBSnapshots: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDBSnapshots',
      description: 'Returns information about DB snapshots. This API action supports pagination.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBInstanceIdentifier: z.string().exactOptional(),
        DBSnapshotIdentifier: z.string().exactOptional(),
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
        DbiResourceId: z.string().exactOptional(),
        Action: z.literal('DescribeDBSnapshots'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDescribeDBSnapshots: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeDBSnapshots',
      description: 'Returns information about DB snapshots. This API action supports pagination.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeDBSnapshots'),
        Version: z.literal('2014-10-31'),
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
        '<p>Returns a list of DBSubnetGroup descriptions. If a DBSubnetGroupName is specified, the list will contain only the descriptions of the specified DBSubnetGroup.</p> <p>For an overview of CIDR ranges, go to the <a href="http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Wikipedia Tutorial</a>.</p>',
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
        '<p>Returns the default engine and system parameter information for the cluster database engine.</p> <p>For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p>',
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
        '<p>Returns the default engine and system parameter information for the cluster database engine.</p> <p>For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('DescribeEngineDefaultClusterParameters'),
        Version: z.literal('2014-10-31'),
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
        Action: z.literal('DescribeEngineDefaultParameters'),
        Version: z.literal('2014-10-31'),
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
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeEngineDefaultParameters'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDescribeEventCategories: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeEventCategories',
      description:
        'Displays a list of categories for all event source types, or, if specified, for a specified source type. You can also see this list in the "Amazon RDS event categories and event messages" section of the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Events.Messages.html"> <i>Amazon RDS User Guide</i> </a> or the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_Events.Messages.html"> <i>Amazon Aurora User Guide</i> </a>.',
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
        'Displays a list of categories for all event source types, or, if specified, for a specified source type. You can also see this list in the "Amazon RDS event categories and event messages" section of the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Events.Messages.html"> <i>Amazon RDS User Guide</i> </a> or the <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_Events.Messages.html"> <i>Amazon Aurora User Guide</i> </a>.',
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
        '<p>Returns events related to DB instances, DB clusters, DB parameter groups, DB security groups, DB snapshots, DB cluster snapshots, and RDS Proxies for the past 14 days. Events specific to a particular DB instance, DB cluster, DB parameter group, DB security group, DB snapshot, DB cluster snapshot group, or RDS Proxy can be obtained by providing the name as a parameter.</p> <p>For more information on working with events, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/working-with-events.html">Monitoring Amazon RDS events</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/working-with-events.html">Monitoring Amazon Aurora events</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>By default, RDS returns events that were generated in the past hour.</p> </note>',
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
            'custom-engine-version',
            'db-proxy',
            'blue-green-deployment',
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
        '<p>Returns events related to DB instances, DB clusters, DB parameter groups, DB security groups, DB snapshots, DB cluster snapshots, and RDS Proxies for the past 14 days. Events specific to a particular DB instance, DB cluster, DB parameter group, DB security group, DB snapshot, DB cluster snapshot group, or RDS Proxy can be obtained by providing the name as a parameter.</p> <p>For more information on working with events, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/working-with-events.html">Monitoring Amazon RDS events</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/working-with-events.html">Monitoring Amazon Aurora events</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>By default, RDS returns events that were generated in the past hour.</p> </note>',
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
  getActionDescribeExportTasks: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeExportTasks',
      description:
        'Returns information about a snapshot or cluster export to Amazon S3. This API operation supports pagination.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ExportTaskIdentifier: z.string().exactOptional(),
        SourceArn: z.string().exactOptional(),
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
            z.number().int().min(20).max(100),
          )
          .exactOptional(),
        SourceType: z.enum(['SNAPSHOT', 'CLUSTER']).exactOptional(),
        Action: z.literal('DescribeExportTasks'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDescribeExportTasks: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeExportTasks',
      description:
        'Returns information about a snapshot or cluster export to Amazon S3. This API operation supports pagination.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeExportTasks'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDescribeGlobalClusters: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeGlobalClusters',
      description:
        '<p>Returns information about Aurora global database clusters. This API supports pagination.</p> <p>For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        GlobalClusterIdentifier: z.string().exactOptional(),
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
        '<p>Returns information about Aurora global database clusters. This API supports pagination.</p> <p>For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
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
  getActionDescribeOptionGroupOptions: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeOptionGroupOptions',
      description: 'Describes all available options.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        EngineName: z.string(),
        MajorEngineVersion: z.string().exactOptional(),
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
        Action: z.literal('DescribeOptionGroupOptions'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDescribeOptionGroupOptions: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeOptionGroupOptions',
      description: 'Describes all available options.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeOptionGroupOptions'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDescribeOptionGroups: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeOptionGroups',
      description: 'Describes the available option groups.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        OptionGroupName: z.string().exactOptional(),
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
        EngineName: z.string().exactOptional(),
        MajorEngineVersion: z.string().exactOptional(),
        Action: z.literal('DescribeOptionGroups'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDescribeOptionGroups: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeOptionGroups',
      description: 'Describes the available option groups.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeOptionGroups'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDescribeOrderableDBInstanceOptions: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeOrderableDBInstanceOptions',
      description:
        'Returns a list of orderable DB instance options for the specified DB engine, DB engine version, and DB instance class.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Engine: z.string(),
        EngineVersion: z.string().exactOptional(),
        DBInstanceClass: z.string().exactOptional(),
        LicenseModel: z.string().exactOptional(),
        AvailabilityZoneGroup: z.string().exactOptional(),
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
      description:
        'Returns a list of orderable DB instance options for the specified DB engine, DB engine version, and DB instance class.',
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
        'Returns a list of resources (for example, DB instances) that have at least one pending maintenance action.',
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
        'Returns a list of resources (for example, DB instances) that have at least one pending maintenance action.',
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
  getActionDescribeReservedDBInstances: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeReservedDBInstances',
      description:
        'Returns information about reserved DB instances for this account, or about a specified reserved DB instance.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ReservedDBInstanceId: z.string().exactOptional(),
        ReservedDBInstancesOfferingId: z.string().exactOptional(),
        DBInstanceClass: z.string().exactOptional(),
        Duration: z.string().exactOptional(),
        ProductDescription: z.string().exactOptional(),
        OfferingType: z.string().exactOptional(),
        MultiAZ: z.stringbool().exactOptional(),
        LeaseId: z.string().exactOptional(),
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
        Action: z.literal('DescribeReservedDBInstances'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDescribeReservedDBInstances: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeReservedDBInstances',
      description:
        'Returns information about reserved DB instances for this account, or about a specified reserved DB instance.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeReservedDBInstances'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDescribeReservedDBInstancesOfferings: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeReservedDBInstancesOfferings',
      description: 'Lists available reserved DB instance offerings.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ReservedDBInstancesOfferingId: z.string().exactOptional(),
        DBInstanceClass: z.string().exactOptional(),
        Duration: z.string().exactOptional(),
        ProductDescription: z.string().exactOptional(),
        OfferingType: z.string().exactOptional(),
        MultiAZ: z.stringbool().exactOptional(),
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
        Action: z.literal('DescribeReservedDBInstancesOfferings'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDescribeReservedDBInstancesOfferings: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeReservedDBInstancesOfferings',
      description: 'Lists available reserved DB instance offerings.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeReservedDBInstancesOfferings'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDescribeSourceRegions: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeSourceRegions',
      description:
        '<p>Returns a list of the source Amazon Web Services Regions where the current Amazon Web Services Region can create a read replica, copy a DB snapshot from, or replicate automated backups from.</p> <p>Use this operation to determine whether cross-Region features are supported between other Regions and your current Region. This operation supports pagination.</p> <p>To return information about the Regions that are enabled for your account, or all Regions, use the EC2 operation <code>DescribeRegions</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeRegions.html"> DescribeRegions</a> in the <i>Amazon EC2 API Reference</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        RegionName: z.string().exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().exactOptional(),
        Filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(FilterSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('DescribeSourceRegions'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDescribeSourceRegions: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeSourceRegions',
      description:
        '<p>Returns a list of the source Amazon Web Services Regions where the current Amazon Web Services Region can create a read replica, copy a DB snapshot from, or replicate automated backups from.</p> <p>Use this operation to determine whether cross-Region features are supported between other Regions and your current Region. This operation supports pagination.</p> <p>To return information about the Regions that are enabled for your account, or all Regions, use the EC2 operation <code>DescribeRegions</code>. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeRegions.html"> DescribeRegions</a> in the <i>Amazon EC2 API Reference</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeSourceRegions'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDescribeValidDBInstanceModifications: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeValidDBInstanceModifications',
      description:
        "<p>You can call <code>DescribeValidDBInstanceModifications</code> to learn what modifications you can make to your DB instance. You can use this information when you call <code>ModifyDBInstance</code>.</p> <p>This command doesn't apply to RDS Custom.</p>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBInstanceIdentifier: z.string(),
        Action: z.literal('DescribeValidDBInstanceModifications'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDescribeValidDBInstanceModifications: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeValidDBInstanceModifications',
      description:
        "<p>You can call <code>DescribeValidDBInstanceModifications</code> to learn what modifications you can make to your DB instance. You can use this information when you call <code>ModifyDBInstance</code>.</p> <p>This command doesn't apply to RDS Custom.</p>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('DescribeValidDBInstanceModifications'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionDownloadDBLogFilePortion: oc
    .route({
      method: 'GET',
      path: '/#Action=DownloadDBLogFilePortion',
      description:
        "<p>Downloads all or a portion of the specified log file, up to 1 MB in size.</p> <p>This command doesn't apply to RDS Custom.</p>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBInstanceIdentifier: z.string(),
        LogFileName: z.string(),
        Marker: z.string().exactOptional(),
        NumberOfLines: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Action: z.literal('DownloadDBLogFilePortion'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionDownloadDBLogFilePortion: oc
    .route({
      method: 'POST',
      path: '/#Action=DownloadDBLogFilePortion',
      description:
        "<p>Downloads all or a portion of the specified log file, up to 1 MB in size.</p> <p>This command doesn't apply to RDS Custom.</p>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        NumberOfLines: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DownloadDBLogFilePortion'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionFailoverDBCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=FailoverDBCluster',
      description:
        '<p>Forces a failover for a DB cluster.</p> <p>For an Aurora DB cluster, failover for a DB cluster promotes one of the Aurora Replicas (read-only instances) in the DB cluster to be the primary DB instance (the cluster writer).</p> <p>For a Multi-AZ DB cluster, failover for a DB cluster promotes one of the readable standby DB instances (read-only instances) in the DB cluster to be the primary DB instance (the cluster writer).</p> <p>An Amazon Aurora DB cluster automatically fails over to an Aurora Replica, if one exists, when the primary DB instance fails. A Multi-AZ DB cluster automatically fails over to a readable standby DB instance when the primary DB instance fails.</p> <p>To simulate a failure of a primary instance for testing, you can force a failover. Because each instance in a DB cluster has its own endpoint address, make sure to clean up and re-establish any existing connections that use those endpoint addresses when the failover is complete.</p> <p>For more information on Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBClusterIdentifier: z.string(),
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
        '<p>Forces a failover for a DB cluster.</p> <p>For an Aurora DB cluster, failover for a DB cluster promotes one of the Aurora Replicas (read-only instances) in the DB cluster to be the primary DB instance (the cluster writer).</p> <p>For a Multi-AZ DB cluster, failover for a DB cluster promotes one of the readable standby DB instances (read-only instances) in the DB cluster to be the primary DB instance (the cluster writer).</p> <p>An Amazon Aurora DB cluster automatically fails over to an Aurora Replica, if one exists, when the primary DB instance fails. A Multi-AZ DB cluster automatically fails over to a readable standby DB instance when the primary DB instance fails.</p> <p>To simulate a failure of a primary instance for testing, you can force a failover. Because each instance in a DB cluster has its own endpoint address, make sure to clean up and re-establish any existing connections that use those endpoint addresses when the failover is complete.</p> <p>For more information on Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('FailoverDBCluster'), Version: z.literal('2014-10-31') })),
  getActionFailoverGlobalCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=FailoverGlobalCluster',
      description:
        '<p>Initiates the failover process for an Aurora global database (<a>GlobalCluster</a>).</p> <p>A failover for an Aurora global database promotes one of secondary read-only DB clusters to be the primary DB cluster and demotes the primary DB cluster to being a secondary (read-only) DB cluster. In other words, the role of the current primary DB cluster and the selected (target) DB cluster are switched. The selected secondary DB cluster assumes full read/write capabilities for the Aurora global database.</p> <p>For more information about failing over an Amazon Aurora global database, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database-disaster-recovery.html#aurora-global-database-disaster-recovery.managed-failover">Managed planned failover for Amazon Aurora global databases</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This action applies to <a>GlobalCluster</a> (Aurora global databases) only. Use this action only on healthy Aurora global databases with running Aurora DB clusters and no Region-wide outages, to test disaster recovery scenarios or to reconfigure your Aurora global database topology.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        GlobalClusterIdentifier: z
          .string()
          .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
          .min(1)
          .max(255),
        TargetDbClusterIdentifier: z
          .string()
          .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
          .min(1)
          .max(255),
        Action: z.literal('FailoverGlobalCluster'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionFailoverGlobalCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=FailoverGlobalCluster',
      description:
        '<p>Initiates the failover process for an Aurora global database (<a>GlobalCluster</a>).</p> <p>A failover for an Aurora global database promotes one of secondary read-only DB clusters to be the primary DB cluster and demotes the primary DB cluster to being a secondary (read-only) DB cluster. In other words, the role of the current primary DB cluster and the selected (target) DB cluster are switched. The selected secondary DB cluster assumes full read/write capabilities for the Aurora global database.</p> <p>For more information about failing over an Amazon Aurora global database, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-global-database-disaster-recovery.html#aurora-global-database-disaster-recovery.managed-failover">Managed planned failover for Amazon Aurora global databases</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This action applies to <a>GlobalCluster</a> (Aurora global databases) only. Use this action only on healthy Aurora global databases with running Aurora DB clusters and no Region-wide outages, to test disaster recovery scenarios or to reconfigure your Aurora global database topology.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('FailoverGlobalCluster'), Version: z.literal('2014-10-31') }),
    ),
  getActionListTagsForResource: oc
    .route({
      method: 'GET',
      path: '/#Action=ListTagsForResource',
      description:
        '<p>Lists all tags on an Amazon RDS resource.</p> <p>For an overview on tagging an Amazon RDS resource, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide</i>.</p>',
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
      description:
        '<p>Lists all tags on an Amazon RDS resource.</p> <p>For an overview on tagging an Amazon RDS resource, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('ListTagsForResource'), Version: z.literal('2014-10-31') }),
    ),
  getActionModifyActivityStream: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyActivityStream',
      description:
        '<p>Changes the audit policy state of a database activity stream to either locked (default) or unlocked. A locked policy is read-only, whereas an unlocked policy is read/write. If your activity stream is started and locked, you can unlock it, customize your audit policy, and then lock your activity stream. Restarting the activity stream isn\'t required. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/DBActivityStreams.Modifying.html"> Modifying a database activity stream</a> in the <i>Amazon RDS User Guide</i>. </p> <p>This operation is supported for RDS for Oracle and Microsoft SQL Server.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ResourceArn: z.string().exactOptional(),
        AuditPolicyState: z.enum(['locked', 'unlocked']).exactOptional(),
        Action: z.literal('ModifyActivityStream'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionModifyActivityStream: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyActivityStream',
      description:
        '<p>Changes the audit policy state of a database activity stream to either locked (default) or unlocked. A locked policy is read-only, whereas an unlocked policy is read/write. If your activity stream is started and locked, you can unlock it, customize your audit policy, and then lock your activity stream. Restarting the activity stream isn\'t required. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/DBActivityStreams.Modifying.html"> Modifying a database activity stream</a> in the <i>Amazon RDS User Guide</i>. </p> <p>This operation is supported for RDS for Oracle and Microsoft SQL Server.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('ModifyActivityStream'), Version: z.literal('2014-10-31') }),
    ),
  getActionModifyCertificates: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyCertificates',
      description:
        '<p>Override the system-default Secure Sockets Layer/Transport Layer Security (SSL/TLS) certificate for Amazon RDS for new DB instances, or remove the override.</p> <p>By using this operation, you can specify an RDS-approved SSL/TLS certificate for new DB instances that is different from the default certificate provided by RDS. You can also use this operation to remove the override, so that new DB instances use the default certificate provided by RDS.</p> <p>You might need to override the default certificate in the following situations:</p> <ul> <li> <p>You already migrated your applications to support the latest certificate authority (CA) certificate, but the new CA certificate is not yet the RDS default CA certificate for the specified Amazon Web Services Region.</p> </li> <li> <p>RDS has already moved to a new default CA certificate for the specified Amazon Web Services Region, but you are still in the process of supporting the new CA certificate. In this case, you temporarily need additional time to finish your application changes.</p> </li> </ul> <p>For more information about rotating your SSL/TLS certificate for RDS DB engines, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.SSL-certificate-rotation.html"> Rotating Your SSL/TLS Certificate</a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about rotating your SSL/TLS certificate for Aurora DB engines, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/UsingWithRDS.SSL-certificate-rotation.html"> Rotating Your SSL/TLS Certificate</a> in the <i>Amazon Aurora User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        CertificateIdentifier: z.string().exactOptional(),
        RemoveCustomerOverride: z.stringbool().exactOptional(),
        Action: z.literal('ModifyCertificates'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionModifyCertificates: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyCertificates',
      description:
        '<p>Override the system-default Secure Sockets Layer/Transport Layer Security (SSL/TLS) certificate for Amazon RDS for new DB instances, or remove the override.</p> <p>By using this operation, you can specify an RDS-approved SSL/TLS certificate for new DB instances that is different from the default certificate provided by RDS. You can also use this operation to remove the override, so that new DB instances use the default certificate provided by RDS.</p> <p>You might need to override the default certificate in the following situations:</p> <ul> <li> <p>You already migrated your applications to support the latest certificate authority (CA) certificate, but the new CA certificate is not yet the RDS default CA certificate for the specified Amazon Web Services Region.</p> </li> <li> <p>RDS has already moved to a new default CA certificate for the specified Amazon Web Services Region, but you are still in the process of supporting the new CA certificate. In this case, you temporarily need additional time to finish your application changes.</p> </li> </ul> <p>For more information about rotating your SSL/TLS certificate for RDS DB engines, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/UsingWithRDS.SSL-certificate-rotation.html"> Rotating Your SSL/TLS Certificate</a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about rotating your SSL/TLS certificate for Aurora DB engines, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/UsingWithRDS.SSL-certificate-rotation.html"> Rotating Your SSL/TLS Certificate</a> in the <i>Amazon Aurora User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('ModifyCertificates'), Version: z.literal('2014-10-31') })),
  getActionModifyCurrentDBClusterCapacity: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyCurrentDBClusterCapacity',
      description:
        '<p>Set the capacity of an Aurora Serverless v1 DB cluster to a specific value.</p> <p>Aurora Serverless v1 scales seamlessly based on the workload on the DB cluster. In some cases, the capacity might not scale fast enough to meet a sudden change in workload, such as a large number of new transactions. Call <code>ModifyCurrentDBClusterCapacity</code> to set the capacity explicitly.</p> <p>After this call sets the DB cluster capacity, Aurora Serverless v1 can automatically scale the DB cluster based on the cooldown period for scaling up and the cooldown period for scaling down.</p> <p>For more information about Aurora Serverless v1, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless.html">Using Amazon Aurora Serverless v1</a> in the <i>Amazon Aurora User Guide</i>.</p> <important> <p>If you call <code>ModifyCurrentDBClusterCapacity</code> with the default <code>TimeoutAction</code>, connections that prevent Aurora Serverless v1 from finding a scaling point might be dropped. For more information about scaling points, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless.how-it-works.html#aurora-serverless.how-it-works.auto-scaling"> Autoscaling for Aurora Serverless v1</a> in the <i>Amazon Aurora User Guide</i>.</p> </important> <note> <p>This action only applies to Aurora Serverless v1 DB clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBClusterIdentifier: z.string(),
        Capacity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        SecondsBeforeTimeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        TimeoutAction: z.string().exactOptional(),
        Action: z.literal('ModifyCurrentDBClusterCapacity'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionModifyCurrentDBClusterCapacity: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyCurrentDBClusterCapacity',
      description:
        '<p>Set the capacity of an Aurora Serverless v1 DB cluster to a specific value.</p> <p>Aurora Serverless v1 scales seamlessly based on the workload on the DB cluster. In some cases, the capacity might not scale fast enough to meet a sudden change in workload, such as a large number of new transactions. Call <code>ModifyCurrentDBClusterCapacity</code> to set the capacity explicitly.</p> <p>After this call sets the DB cluster capacity, Aurora Serverless v1 can automatically scale the DB cluster based on the cooldown period for scaling up and the cooldown period for scaling down.</p> <p>For more information about Aurora Serverless v1, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless.html">Using Amazon Aurora Serverless v1</a> in the <i>Amazon Aurora User Guide</i>.</p> <important> <p>If you call <code>ModifyCurrentDBClusterCapacity</code> with the default <code>TimeoutAction</code>, connections that prevent Aurora Serverless v1 from finding a scaling point might be dropped. For more information about scaling points, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless.how-it-works.html#aurora-serverless.how-it-works.auto-scaling"> Autoscaling for Aurora Serverless v1</a> in the <i>Amazon Aurora User Guide</i>.</p> </important> <note> <p>This action only applies to Aurora Serverless v1 DB clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('ModifyCurrentDBClusterCapacity'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionModifyCustomDBEngineVersion: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyCustomDBEngineVersion',
      description:
        '<p>Modifies the status of a custom engine version (CEV). You can find CEVs to modify by calling <code>DescribeDBEngineVersions</code>.</p> <note> <p>The MediaImport service that imports files from Amazon S3 to create CEVs isn\'t integrated with Amazon Web Services CloudTrail. If you turn on data logging for Amazon RDS in CloudTrail, calls to the <code>ModifyCustomDbEngineVersion</code> event aren\'t logged. However, you might see calls from the API gateway that accesses your Amazon S3 bucket. These calls originate from the MediaImport service for the <code>ModifyCustomDbEngineVersion</code> event.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/custom-cev.html#custom-cev.modify">Modifying CEV status</a> in the <i>Amazon RDS User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Engine: z
          .string()
          .regex(/^[A-Za-z0-9-]{1,35}$/)
          .min(1)
          .max(35),
        EngineVersion: z
          .string()
          .regex(/^[a-z0-9_.-]{1,60}$/)
          .min(1)
          .max(60),
        Description: z.string().regex(/.*/).min(1).max(1000).exactOptional(),
        Status: z.enum(['available', 'inactive', 'inactive-except-restore']).exactOptional(),
        Action: z.literal('ModifyCustomDBEngineVersion'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionModifyCustomDBEngineVersion: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyCustomDBEngineVersion',
      description:
        '<p>Modifies the status of a custom engine version (CEV). You can find CEVs to modify by calling <code>DescribeDBEngineVersions</code>.</p> <note> <p>The MediaImport service that imports files from Amazon S3 to create CEVs isn\'t integrated with Amazon Web Services CloudTrail. If you turn on data logging for Amazon RDS in CloudTrail, calls to the <code>ModifyCustomDbEngineVersion</code> event aren\'t logged. However, you might see calls from the API gateway that accesses your Amazon S3 bucket. These calls originate from the MediaImport service for the <code>ModifyCustomDbEngineVersion</code> event.</p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/custom-cev.html#custom-cev.modify">Modifying CEV status</a> in the <i>Amazon RDS User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('ModifyCustomDBEngineVersion'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionModifyDBCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyDBCluster',
      description:
        '<p>Modifies the settings of an Amazon Aurora DB cluster or a Multi-AZ DB cluster. You can change one or more settings by specifying these parameters and the new values in the request.</p> <p>For more information on Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide</i>.</p>',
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
        OptionGroupName: z.string().exactOptional(),
        PreferredBackupWindow: z.string().exactOptional(),
        PreferredMaintenanceWindow: z.string().exactOptional(),
        EnableIAMDatabaseAuthentication: z.stringbool().exactOptional(),
        BacktrackWindow: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
              '<p>The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs will be exported (or not exported) to CloudWatch Logs. The values within these arrays depend on the DB engine being used.</p> <p>For more information about exporting CloudWatch Logs for Amazon RDS DB instances, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs </a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about exporting CloudWatch Logs for Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon Aurora User Guide</i>.</p>',
          })
          .exactOptional(),
        EngineVersion: z.string().exactOptional(),
        AllowMajorVersionUpgrade: z.stringbool().exactOptional(),
        DBInstanceParameterGroupName: z.string().exactOptional(),
        Domain: z.string().exactOptional(),
        DomainIAMRoleName: z.string().exactOptional(),
        ScalingConfiguration: z
          .object({
            MinCapacity: z
              .intersection(
                IntegerOptionalSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The minimum capacity for an Aurora DB cluster in <code>serverless</code> DB engine mode.</p> <p>For Aurora MySQL, valid capacity values are <code>1</code>, <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>128</code>, and <code>256</code>.</p> <p>For Aurora PostgreSQL, valid capacity values are <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>192</code>, and <code>384</code>.</p> <p>The minimum capacity must be less than or equal to the maximum capacity.</p>',
                  }),
              )
              .exactOptional(),
            MaxCapacity: z
              .intersection(
                IntegerOptionalSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The maximum capacity for an Aurora DB cluster in <code>serverless</code> DB engine mode.</p> <p>For Aurora MySQL, valid capacity values are <code>1</code>, <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>128</code>, and <code>256</code>.</p> <p>For Aurora PostgreSQL, valid capacity values are <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>192</code>, and <code>384</code>.</p> <p>The maximum capacity must be greater than or equal to the minimum capacity.</p>',
                  }),
              )
              .exactOptional(),
            AutoPause: z
              .intersection(
                BooleanOptionalSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>A value that indicates whether to allow or disallow automatic pause for an Aurora DB cluster in <code>serverless</code> DB engine mode. A DB cluster can be paused only when it's idle (it has no connections).</p> <note> <p>If a DB cluster is paused for more than seven days, the DB cluster might be backed up with a snapshot. In this case, the DB cluster is restored when there is a request to connect to it.</p> </note>",
                  }),
              )
              .exactOptional(),
            SecondsUntilAutoPause: z
              .intersection(
                IntegerOptionalSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The time, in seconds, before an Aurora DB cluster in <code>serverless</code> mode is paused.</p> <p>Specify a value between 300 and 86,400 seconds.</p>',
                  }),
              )
              .exactOptional(),
            TimeoutAction: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The action to take when the timeout is reached, either <code>ForceApplyCapacityChange</code> or <code>RollbackCapacityChange</code>.</p> <p> <code>ForceApplyCapacityChange</code> sets the capacity to the specified value as soon as possible.</p> <p> <code>RollbackCapacityChange</code>, the default, ignores the capacity change if a scaling point isn\'t found in the timeout period.</p> <important> <p>If you specify <code>ForceApplyCapacityChange</code>, connections that prevent Aurora Serverless v1 from finding a scaling point might be dropped.</p> </important> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless.how-it-works.html#aurora-serverless.how-it-works.auto-scaling"> Autoscaling for Aurora Serverless v1</a> in the <i>Amazon Aurora User Guide</i>.</p>',
                  }),
              )
              .exactOptional(),
            SecondsBeforeTimeout: z
              .intersection(
                IntegerOptionalSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The amount of time, in seconds, that Aurora Serverless v1 tries to find a scaling point to perform seamless scaling before enforcing the timeout action. The default is 300.</p> <p>Specify a value between 60 and 600 seconds.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Contains the scaling configuration of an Aurora Serverless v1 DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless.html">Using Amazon Aurora Serverless v1</a> in the <i>Amazon Aurora User Guide</i>.</p>',
          })
          .exactOptional(),
        DeletionProtection: z.stringbool().exactOptional(),
        EnableHttpEndpoint: z.stringbool().exactOptional(),
        CopyTagsToSnapshot: z.stringbool().exactOptional(),
        EnableGlobalWriteForwarding: z.stringbool().exactOptional(),
        DBClusterInstanceClass: z.string().exactOptional(),
        AllocatedStorage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        StorageType: z.string().exactOptional(),
        Iops: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        AutoMinorVersionUpgrade: z.stringbool().exactOptional(),
        MonitoringInterval: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        MonitoringRoleArn: z.string().exactOptional(),
        EnablePerformanceInsights: z.stringbool().exactOptional(),
        PerformanceInsightsKMSKeyId: z.string().exactOptional(),
        PerformanceInsightsRetentionPeriod: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
        ManageMasterUserPassword: z.stringbool().exactOptional(),
        RotateMasterUserPassword: z.stringbool().exactOptional(),
        MasterUserSecretKmsKeyId: z.string().exactOptional(),
        EngineMode: z.string().exactOptional(),
        AllowEngineModeChange: z.stringbool().exactOptional(),
        EnableLocalWriteForwarding: z.stringbool().exactOptional(),
        Action: z.literal('ModifyDBCluster'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionModifyDBCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyDBCluster',
      description:
        '<p>Modifies the settings of an Amazon Aurora DB cluster or a Multi-AZ DB cluster. You can change one or more settings by specifying these parameters and the new values in the request.</p> <p>For more information on Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('ModifyDBCluster'), Version: z.literal('2014-10-31') })),
  getActionModifyDBClusterEndpoint: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyDBClusterEndpoint',
      description:
        '<p>Modifies the properties of an endpoint in an Amazon Aurora DB cluster.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBClusterEndpointIdentifier: z.string(),
        EndpointType: z.string().exactOptional(),
        StaticMembers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        ExcludedMembers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        Action: z.literal('ModifyDBClusterEndpoint'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionModifyDBClusterEndpoint: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyDBClusterEndpoint',
      description:
        '<p>Modifies the properties of an endpoint in an Amazon Aurora DB cluster.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('ModifyDBClusterEndpoint'), Version: z.literal('2014-10-31') }),
    ),
  getActionModifyDBClusterParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyDBClusterParameterGroup',
      description:
        '<p>Modifies the parameters of a DB cluster parameter group. To modify more than one parameter, submit a list of the following: <code>ParameterName</code>, <code>ParameterValue</code>, and <code>ApplyMethod</code>. A maximum of 20 parameters can be modified in a single request.</p> <important> <p>After you create a DB cluster parameter group, you should wait at least 5 minutes before creating your first DB cluster that uses that DB cluster parameter group as the default parameter group. This allows Amazon RDS to fully complete the create action before the parameter group is used as the default for a new DB cluster. This is especially important for parameters that are critical when creating the default database for a DB cluster, such as the character set for the default database defined by the <code>character_set_database</code> parameter. You can use the <i>Parameter Groups</i> option of the <a href="https://console.aws.amazon.com/rds/">Amazon RDS console</a> or the <code>DescribeDBClusterParameters</code> operation to verify that your DB cluster parameter group has been created or modified.</p> <p>If the modified DB cluster parameter group is used by an Aurora Serverless v1 cluster, Aurora applies the update immediately. The cluster restart might interrupt your workload. In that case, your application must reopen any connections and retry any transactions that were active when the parameter changes took effect.</p> </important> <p>For more information on Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide.</i> </p>',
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
        '<p>Modifies the parameters of a DB cluster parameter group. To modify more than one parameter, submit a list of the following: <code>ParameterName</code>, <code>ParameterValue</code>, and <code>ApplyMethod</code>. A maximum of 20 parameters can be modified in a single request.</p> <important> <p>After you create a DB cluster parameter group, you should wait at least 5 minutes before creating your first DB cluster that uses that DB cluster parameter group as the default parameter group. This allows Amazon RDS to fully complete the create action before the parameter group is used as the default for a new DB cluster. This is especially important for parameters that are critical when creating the default database for a DB cluster, such as the character set for the default database defined by the <code>character_set_database</code> parameter. You can use the <i>Parameter Groups</i> option of the <a href="https://console.aws.amazon.com/rds/">Amazon RDS console</a> or the <code>DescribeDBClusterParameters</code> operation to verify that your DB cluster parameter group has been created or modified.</p> <p>If the modified DB cluster parameter group is used by an Aurora Serverless v1 cluster, Aurora applies the update immediately. The cluster restart might interrupt your workload. In that case, your application must reopen any connections and retry any transactions that were active when the parameter changes took effect.</p> </important> <p>For more information on Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide.</i> </p>',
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
        "<p>Adds an attribute and values to, or removes an attribute and values from, a manual DB cluster snapshot.</p> <p>To share a manual DB cluster snapshot with other Amazon Web Services accounts, specify <code>restore</code> as the <code>AttributeName</code> and use the <code>ValuesToAdd</code> parameter to add a list of IDs of the Amazon Web Services accounts that are authorized to restore the manual DB cluster snapshot. Use the value <code>all</code> to make the manual DB cluster snapshot public, which means that it can be copied or restored by all Amazon Web Services accounts.</p> <note> <p>Don't add the <code>all</code> value for any manual DB cluster snapshots that contain private information that you don't want available to all Amazon Web Services accounts.</p> </note> <p>If a manual DB cluster snapshot is encrypted, it can be shared, but only by specifying a list of authorized Amazon Web Services account IDs for the <code>ValuesToAdd</code> parameter. You can't use <code>all</code> as a value for that parameter in this case.</p> <p>To view which Amazon Web Services accounts have access to copy or restore a manual DB cluster snapshot, or whether a manual DB cluster snapshot is public or private, use the <a>DescribeDBClusterSnapshotAttributes</a> API operation. The accounts are returned as values for the <code>restore</code> attribute.</p>",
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
        "<p>Adds an attribute and values to, or removes an attribute and values from, a manual DB cluster snapshot.</p> <p>To share a manual DB cluster snapshot with other Amazon Web Services accounts, specify <code>restore</code> as the <code>AttributeName</code> and use the <code>ValuesToAdd</code> parameter to add a list of IDs of the Amazon Web Services accounts that are authorized to restore the manual DB cluster snapshot. Use the value <code>all</code> to make the manual DB cluster snapshot public, which means that it can be copied or restored by all Amazon Web Services accounts.</p> <note> <p>Don't add the <code>all</code> value for any manual DB cluster snapshots that contain private information that you don't want available to all Amazon Web Services accounts.</p> </note> <p>If a manual DB cluster snapshot is encrypted, it can be shared, but only by specifying a list of authorized Amazon Web Services account IDs for the <code>ValuesToAdd</code> parameter. You can't use <code>all</code> as a value for that parameter in this case.</p> <p>To view which Amazon Web Services accounts have access to copy or restore a manual DB cluster snapshot, or whether a manual DB cluster snapshot is public or private, use the <a>DescribeDBClusterSnapshotAttributes</a> API operation. The accounts are returned as values for the <code>restore</code> attribute.</p>",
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
        'Modifies settings for a DB instance. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. To learn what modifications you can make to your DB instance, call <code>DescribeValidDBInstanceModifications</code> before you call <code>ModifyDBInstance</code>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBInstanceIdentifier: z.string(),
        AllocatedStorage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        DBInstanceClass: z.string().exactOptional(),
        DBSubnetGroupName: z.string().exactOptional(),
        DBSecurityGroups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        VpcSecurityGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        ApplyImmediately: z.stringbool().exactOptional(),
        MasterUserPassword: z.string().exactOptional(),
        DBParameterGroupName: z.string().exactOptional(),
        BackupRetentionPeriod: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        PreferredBackupWindow: z.string().exactOptional(),
        PreferredMaintenanceWindow: z.string().exactOptional(),
        MultiAZ: z.stringbool().exactOptional(),
        EngineVersion: z.string().exactOptional(),
        AllowMajorVersionUpgrade: z.stringbool().exactOptional(),
        AutoMinorVersionUpgrade: z.stringbool().exactOptional(),
        LicenseModel: z.string().exactOptional(),
        Iops: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        OptionGroupName: z.string().exactOptional(),
        NewDBInstanceIdentifier: z.string().exactOptional(),
        StorageType: z.string().exactOptional(),
        TdeCredentialArn: z.string().exactOptional(),
        TdeCredentialPassword: z.string().exactOptional(),
        CACertificateIdentifier: z.string().exactOptional(),
        Domain: z.string().exactOptional(),
        DomainFqdn: z.string().exactOptional(),
        DomainOu: z.string().exactOptional(),
        DomainAuthSecretArn: z.string().exactOptional(),
        DomainDnsIps: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        CopyTagsToSnapshot: z.stringbool().exactOptional(),
        MonitoringInterval: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        DBPortNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        PubliclyAccessible: z.stringbool().exactOptional(),
        MonitoringRoleArn: z.string().exactOptional(),
        DomainIAMRoleName: z.string().exactOptional(),
        DisableDomain: z.stringbool().exactOptional(),
        PromotionTier: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        EnableIAMDatabaseAuthentication: z.stringbool().exactOptional(),
        EnablePerformanceInsights: z.stringbool().exactOptional(),
        PerformanceInsightsKMSKeyId: z.string().exactOptional(),
        PerformanceInsightsRetentionPeriod: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
              '<p>The configuration setting for the log types to be enabled for export to CloudWatch Logs for a specific DB instance or DB cluster.</p> <p>The <code>EnableLogTypes</code> and <code>DisableLogTypes</code> arrays determine which logs will be exported (or not exported) to CloudWatch Logs. The values within these arrays depend on the DB engine being used.</p> <p>For more information about exporting CloudWatch Logs for Amazon RDS DB instances, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs </a> in the <i>Amazon RDS User Guide</i>.</p> <p>For more information about exporting CloudWatch Logs for Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/USER_LogAccess.html#USER_LogAccess.Procedural.UploadtoCloudWatch">Publishing Database Logs to Amazon CloudWatch Logs</a> in the <i>Amazon Aurora User Guide</i>.</p>',
          })
          .exactOptional(),
        ProcessorFeatures: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(ProcessorFeatureSchema, z.any())),
          )
          .exactOptional(),
        UseDefaultProcessorFeatures: z.stringbool().exactOptional(),
        DeletionProtection: z.stringbool().exactOptional(),
        MaxAllocatedStorage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        CertificateRotationRestart: z.stringbool().exactOptional(),
        ReplicaMode: z.enum(['open-read-only', 'mounted']).exactOptional(),
        EnableCustomerOwnedIp: z.stringbool().exactOptional(),
        AwsBackupRecoveryPointArn: z
          .string()
          .regex(
            /^arn:aws[a-z-]*:backup:[-a-z0-9]+:[0-9]{12}:[-a-z]+:([a-z0-9\-]+:)?[a-z][a-z0-9\-]{0,255}$/,
          )
          .min(43)
          .max(350)
          .exactOptional(),
        AutomationMode: z.enum(['full', 'all-paused']).exactOptional(),
        ResumeFullAutomationModeMinutes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        NetworkType: z.string().exactOptional(),
        StorageThroughput: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ManageMasterUserPassword: z.stringbool().exactOptional(),
        RotateMasterUserPassword: z.stringbool().exactOptional(),
        MasterUserSecretKmsKeyId: z.string().exactOptional(),
        Engine: z.string().exactOptional(),
        Action: z.literal('ModifyDBInstance'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionModifyDBInstance: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyDBInstance',
      description:
        'Modifies settings for a DB instance. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. To learn what modifications you can make to your DB instance, call <code>DescribeValidDBInstanceModifications</code> before you call <code>ModifyDBInstance</code>.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('ModifyDBInstance'), Version: z.literal('2014-10-31') })),
  getActionModifyDBParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyDBParameterGroup',
      description:
        '<p>Modifies the parameters of a DB parameter group. To modify more than one parameter, submit a list of the following: <code>ParameterName</code>, <code>ParameterValue</code>, and <code>ApplyMethod</code>. A maximum of 20 parameters can be modified in a single request.</p> <important> <p>After you modify a DB parameter group, you should wait at least 5 minutes before creating your first DB instance that uses that DB parameter group as the default parameter group. This allows Amazon RDS to fully complete the modify action before the parameter group is used as the default for a new DB instance. This is especially important for parameters that are critical when creating the default database for a DB instance, such as the character set for the default database defined by the <code>character_set_database</code> parameter. You can use the <i>Parameter Groups</i> option of the <a href="https://console.aws.amazon.com/rds/">Amazon RDS console</a> or the <i>DescribeDBParameters</i> command to verify that your DB parameter group has been created or modified.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBParameterGroupName: z.string(),
        Parameters: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(ParameterSchema, z.any())),
        ),
        Action: z.literal('ModifyDBParameterGroup'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionModifyDBParameterGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyDBParameterGroup',
      description:
        '<p>Modifies the parameters of a DB parameter group. To modify more than one parameter, submit a list of the following: <code>ParameterName</code>, <code>ParameterValue</code>, and <code>ApplyMethod</code>. A maximum of 20 parameters can be modified in a single request.</p> <important> <p>After you modify a DB parameter group, you should wait at least 5 minutes before creating your first DB instance that uses that DB parameter group as the default parameter group. This allows Amazon RDS to fully complete the modify action before the parameter group is used as the default for a new DB instance. This is especially important for parameters that are critical when creating the default database for a DB instance, such as the character set for the default database defined by the <code>character_set_database</code> parameter. You can use the <i>Parameter Groups</i> option of the <a href="https://console.aws.amazon.com/rds/">Amazon RDS console</a> or the <i>DescribeDBParameters</i> command to verify that your DB parameter group has been created or modified.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('ModifyDBParameterGroup'), Version: z.literal('2014-10-31') }),
    ),
  getActionModifyDBProxy: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyDBProxy',
      description: 'Changes the settings for an existing DB proxy.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBProxyName: z.string(),
        NewDBProxyName: z.string().exactOptional(),
        Auth: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(UserAuthConfigSchema),
          )
          .exactOptional(),
        RequireTLS: z.stringbool().exactOptional(),
        IdleClientTimeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        DebugLogging: z.stringbool().exactOptional(),
        RoleArn: z.string().exactOptional(),
        SecurityGroups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        Action: z.literal('ModifyDBProxy'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionModifyDBProxy: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyDBProxy',
      description: 'Changes the settings for an existing DB proxy.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('ModifyDBProxy'), Version: z.literal('2014-10-31') })),
  getActionModifyDBProxyEndpoint: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyDBProxyEndpoint',
      description: 'Changes the settings for an existing DB proxy endpoint.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBProxyEndpointName: z
          .string()
          .regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/)
          .min(1)
          .max(63),
        NewDBProxyEndpointName: z
          .string()
          .regex(/[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*/)
          .min(1)
          .max(63)
          .exactOptional(),
        VpcSecurityGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        Action: z.literal('ModifyDBProxyEndpoint'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionModifyDBProxyEndpoint: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyDBProxyEndpoint',
      description: 'Changes the settings for an existing DB proxy endpoint.',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('ModifyDBProxyEndpoint'), Version: z.literal('2014-10-31') }),
    ),
  getActionModifyDBProxyTargetGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyDBProxyTargetGroup',
      description: 'Modifies the properties of a <code>DBProxyTargetGroup</code>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        TargetGroupName: z.string(),
        DBProxyName: z.string(),
        ConnectionPoolConfig: z
          .object({
            MaxConnectionsPercent: z
              .intersection(
                IntegerOptionalSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The maximum size of the connection pool for each target in a target group. The value is expressed as a percentage of the <code>max_connections</code> setting for the RDS DB instance or Aurora DB cluster used by the target group.</p> <p>If you specify <code>MaxIdleConnectionsPercent</code>, then you must also include a value for this parameter.</p> <p>Default: 10 for RDS for Microsoft SQL Server, and 100 for all other engines</p> <p>Constraints: Must be between 1 and 100.</p>',
                  }),
              )
              .exactOptional(),
            MaxIdleConnectionsPercent: z
              .intersection(
                IntegerOptionalSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>Controls how actively the proxy closes idle database connections in the connection pool. The value is expressed as a percentage of the <code>max_connections</code> setting for the RDS DB instance or Aurora DB cluster used by the target group. With a high value, the proxy leaves a high percentage of idle database connections open. A low value causes the proxy to close more idle connections and return them to the database.</p> <p>If you specify this parameter, then you must also include a value for <code>MaxConnectionsPercent</code>.</p> <p>Default: The default value is half of the value of <code>MaxConnectionsPercent</code>. For example, if <code>MaxConnectionsPercent</code> is 80, then the default value of <code>MaxIdleConnectionsPercent</code> is 40. If the value of <code>MaxConnectionsPercent</code> isn't specified, then for SQL Server, <code>MaxIdleConnectionsPercent</code> is 5, and for all other engines, the default is 50.</p> <p>Constraints: Must be between 0 and the value of <code>MaxConnectionsPercent</code>.</p>",
                  }),
              )
              .exactOptional(),
            ConnectionBorrowTimeout: z
              .intersection(
                IntegerOptionalSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The number of seconds for a proxy to wait for a connection to become available in the connection pool. Only applies when the proxy has opened its maximum number of connections and all connections are busy with client sessions.</p> <p>Default: 120</p> <p>Constraints: between 1 and 3600, or 0 representing unlimited</p>',
                  }),
              )
              .exactOptional(),
            SessionPinningFilters: z
              .intersection(
                StringListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Each item in the list represents a class of SQL operations that normally cause all later statements in a session using a proxy to be pinned to the same underlying database connection. Including an item in the list exempts that class of SQL operations from the pinning behavior.</p> <p>Default: no session pinning filters</p>',
                  }),
              )
              .exactOptional(),
            InitQuery: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>One or more SQL statements for the proxy to run when opening each new database connection. Typically used with <code>SET</code> statements to make sure that each connection has identical settings such as time zone and character set. For multiple statements, use semicolons as the separator. You can also include multiple variables in a single <code>SET</code> statement, such as <code>SET x=1, y=2</code>.</p> <p>Default: no initialization query</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Specifies the settings that control the size and behavior of the connection pool associated with a <code>DBProxyTargetGroup</code>.',
          })
          .exactOptional(),
        NewName: z.string().exactOptional(),
        Action: z.literal('ModifyDBProxyTargetGroup'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionModifyDBProxyTargetGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyDBProxyTargetGroup',
      description: 'Modifies the properties of a <code>DBProxyTargetGroup</code>.',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('ModifyDBProxyTargetGroup'), Version: z.literal('2014-10-31') }),
    ),
  getActionModifyDBSnapshot: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyDBSnapshot',
      description:
        "<p>Updates a manual DB snapshot with a new engine version. The snapshot can be encrypted or unencrypted, but not shared or public. </p> <p>Amazon RDS supports upgrading DB snapshots for MySQL, PostgreSQL, and Oracle. This command doesn't apply to RDS Custom.</p>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBSnapshotIdentifier: z.string(),
        EngineVersion: z.string().exactOptional(),
        OptionGroupName: z.string().exactOptional(),
        Action: z.literal('ModifyDBSnapshot'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionModifyDBSnapshot: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyDBSnapshot',
      description:
        "<p>Updates a manual DB snapshot with a new engine version. The snapshot can be encrypted or unencrypted, but not shared or public. </p> <p>Amazon RDS supports upgrading DB snapshots for MySQL, PostgreSQL, and Oracle. This command doesn't apply to RDS Custom.</p>",
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('ModifyDBSnapshot'), Version: z.literal('2014-10-31') })),
  getActionModifyDBSnapshotAttribute: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyDBSnapshotAttribute',
      description:
        "<p>Adds an attribute and values to, or removes an attribute and values from, a manual DB snapshot.</p> <p>To share a manual DB snapshot with other Amazon Web Services accounts, specify <code>restore</code> as the <code>AttributeName</code> and use the <code>ValuesToAdd</code> parameter to add a list of IDs of the Amazon Web Services accounts that are authorized to restore the manual DB snapshot. Uses the value <code>all</code> to make the manual DB snapshot public, which means it can be copied or restored by all Amazon Web Services accounts.</p> <note> <p>Don't add the <code>all</code> value for any manual DB snapshots that contain private information that you don't want available to all Amazon Web Services accounts.</p> </note> <p>If the manual DB snapshot is encrypted, it can be shared, but only by specifying a list of authorized Amazon Web Services account IDs for the <code>ValuesToAdd</code> parameter. You can't use <code>all</code> as a value for that parameter in this case.</p> <p>To view which Amazon Web Services accounts have access to copy or restore a manual DB snapshot, or whether a manual DB snapshot public or private, use the <a>DescribeDBSnapshotAttributes</a> API operation. The accounts are returned as values for the <code>restore</code> attribute.</p>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBSnapshotIdentifier: z.string(),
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
        Action: z.literal('ModifyDBSnapshotAttribute'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionModifyDBSnapshotAttribute: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyDBSnapshotAttribute',
      description:
        "<p>Adds an attribute and values to, or removes an attribute and values from, a manual DB snapshot.</p> <p>To share a manual DB snapshot with other Amazon Web Services accounts, specify <code>restore</code> as the <code>AttributeName</code> and use the <code>ValuesToAdd</code> parameter to add a list of IDs of the Amazon Web Services accounts that are authorized to restore the manual DB snapshot. Uses the value <code>all</code> to make the manual DB snapshot public, which means it can be copied or restored by all Amazon Web Services accounts.</p> <note> <p>Don't add the <code>all</code> value for any manual DB snapshots that contain private information that you don't want available to all Amazon Web Services accounts.</p> </note> <p>If the manual DB snapshot is encrypted, it can be shared, but only by specifying a list of authorized Amazon Web Services account IDs for the <code>ValuesToAdd</code> parameter. You can't use <code>all</code> as a value for that parameter in this case.</p> <p>To view which Amazon Web Services accounts have access to copy or restore a manual DB snapshot, or whether a manual DB snapshot public or private, use the <a>DescribeDBSnapshotAttributes</a> API operation. The accounts are returned as values for the <code>restore</code> attribute.</p>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('ModifyDBSnapshotAttribute'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionModifyDBSubnetGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyDBSubnetGroup',
      description:
        'Modifies an existing DB subnet group. DB subnet groups must contain at least one subnet in at least two AZs in the Amazon Web Services Region.',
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
        'Modifies an existing DB subnet group. DB subnet groups must contain at least one subnet in at least two AZs in the Amazon Web Services Region.',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('ModifyDBSubnetGroup'), Version: z.literal('2014-10-31') }),
    ),
  getActionModifyEventSubscription: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyEventSubscription',
      description:
        '<p>Modifies an existing RDS event notification subscription. You can\'t modify the source identifiers using this call. To change source identifiers for a subscription, use the <code>AddSourceIdentifierToSubscription</code> and <code>RemoveSourceIdentifierFromSubscription</code> calls.</p> <p>You can see a list of the event categories for a given source type (<code>SourceType</code>) in <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Events.html">Events</a> in the <i>Amazon RDS User Guide</i> or by using the <code>DescribeEventCategories</code> operation.</p>',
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
      description:
        '<p>Modifies an existing RDS event notification subscription. You can\'t modify the source identifiers using this call. To change source identifiers for a subscription, use the <code>AddSourceIdentifierToSubscription</code> and <code>RemoveSourceIdentifierFromSubscription</code> calls.</p> <p>You can see a list of the event categories for a given source type (<code>SourceType</code>) in <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Events.html">Events</a> in the <i>Amazon RDS User Guide</i> or by using the <code>DescribeEventCategories</code> operation.</p>',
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
        '<p>Modifies a setting for an Amazon Aurora global cluster. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This operation only applies to Aurora global database clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        GlobalClusterIdentifier: z.string().exactOptional(),
        NewGlobalClusterIdentifier: z.string().exactOptional(),
        DeletionProtection: z.stringbool().exactOptional(),
        EngineVersion: z.string().exactOptional(),
        AllowMajorVersionUpgrade: z.stringbool().exactOptional(),
        Action: z.literal('ModifyGlobalCluster'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionModifyGlobalCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyGlobalCluster',
      description:
        '<p>Modifies a setting for an Amazon Aurora global cluster. You can change one or more database configuration parameters by specifying these parameters and the new values in the request. For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This operation only applies to Aurora global database clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('ModifyGlobalCluster'), Version: z.literal('2014-10-31') }),
    ),
  getActionModifyOptionGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyOptionGroup',
      description: 'Modifies an existing option group.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        OptionGroupName: z.string(),
        OptionsToInclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(OptionConfigurationSchema, z.any())),
          )
          .exactOptional(),
        OptionsToRemove: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        ApplyImmediately: z.stringbool().exactOptional(),
        Action: z.literal('ModifyOptionGroup'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionModifyOptionGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyOptionGroup',
      description: 'Modifies an existing option group.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('ModifyOptionGroup'), Version: z.literal('2014-10-31') })),
  getActionPromoteReadReplica: oc
    .route({
      method: 'GET',
      path: '/#Action=PromoteReadReplica',
      description:
        "<p>Promotes a read replica DB instance to a standalone DB instance.</p> <note> <ul> <li> <p>Backup duration is a function of the amount of changes to the database since the previous backup. If you plan to promote a read replica to a standalone instance, we recommend that you enable backups and complete at least one backup prior to promotion. In addition, a read replica cannot be promoted to a standalone instance when it is in the <code>backing-up</code> status. If you have enabled backups on your read replica, configure the automated backup window so that daily backups do not interfere with read replica promotion.</p> </li> <li> <p>This command doesn't apply to Aurora MySQL, Aurora PostgreSQL, or RDS Custom.</p> </li> </ul> </note>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBInstanceIdentifier: z.string(),
        BackupRetentionPeriod: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        PreferredBackupWindow: z.string().exactOptional(),
        Action: z.literal('PromoteReadReplica'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionPromoteReadReplica: oc
    .route({
      method: 'POST',
      path: '/#Action=PromoteReadReplica',
      description:
        "<p>Promotes a read replica DB instance to a standalone DB instance.</p> <note> <ul> <li> <p>Backup duration is a function of the amount of changes to the database since the previous backup. If you plan to promote a read replica to a standalone instance, we recommend that you enable backups and complete at least one backup prior to promotion. In addition, a read replica cannot be promoted to a standalone instance when it is in the <code>backing-up</code> status. If you have enabled backups on your read replica, configure the automated backup window so that daily backups do not interfere with read replica promotion.</p> </li> <li> <p>This command doesn't apply to Aurora MySQL, Aurora PostgreSQL, or RDS Custom.</p> </li> </ul> </note>",
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('PromoteReadReplica'), Version: z.literal('2014-10-31') })),
  getActionPromoteReadReplicaDBCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=PromoteReadReplicaDBCluster',
      description: 'Promotes a read replica DB cluster to a standalone DB cluster.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBClusterIdentifier: z.string(),
        Action: z.literal('PromoteReadReplicaDBCluster'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionPromoteReadReplicaDBCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=PromoteReadReplicaDBCluster',
      description: 'Promotes a read replica DB cluster to a standalone DB cluster.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('PromoteReadReplicaDBCluster'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionPurchaseReservedDBInstancesOffering: oc
    .route({
      method: 'GET',
      path: '/#Action=PurchaseReservedDBInstancesOffering',
      description: 'Purchases a reserved DB instance offering.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ReservedDBInstancesOfferingId: z.string(),
        ReservedDBInstanceId: z.string().exactOptional(),
        DBInstanceCount: z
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
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        Action: z.literal('PurchaseReservedDBInstancesOffering'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionPurchaseReservedDBInstancesOffering: oc
    .route({
      method: 'POST',
      path: '/#Action=PurchaseReservedDBInstancesOffering',
      description: 'Purchases a reserved DB instance offering.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('PurchaseReservedDBInstancesOffering'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionRebootDBCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=RebootDBCluster',
      description:
        '<p>You might need to reboot your DB cluster, usually for maintenance reasons. For example, if you make certain modifications, or if you change the DB cluster parameter group associated with the DB cluster, reboot the DB cluster for the changes to take effect.</p> <p>Rebooting a DB cluster restarts the database engine service. Rebooting a DB cluster results in a momentary outage, during which the DB cluster status is set to rebooting.</p> <p>Use this operation only for a non-Aurora Multi-AZ DB cluster.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide.</i> </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBClusterIdentifier: z.string(),
        Action: z.literal('RebootDBCluster'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionRebootDBCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=RebootDBCluster',
      description:
        '<p>You might need to reboot your DB cluster, usually for maintenance reasons. For example, if you make certain modifications, or if you change the DB cluster parameter group associated with the DB cluster, reboot the DB cluster for the changes to take effect.</p> <p>Rebooting a DB cluster restarts the database engine service. Rebooting a DB cluster results in a momentary outage, during which the DB cluster status is set to rebooting.</p> <p>Use this operation only for a non-Aurora Multi-AZ DB cluster.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide.</i> </p>',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('RebootDBCluster'), Version: z.literal('2014-10-31') })),
  getActionRebootDBInstance: oc
    .route({
      method: 'GET',
      path: '/#Action=RebootDBInstance',
      description:
        '<p>You might need to reboot your DB instance, usually for maintenance reasons. For example, if you make certain modifications, or if you change the DB parameter group associated with the DB instance, you must reboot the instance for the changes to take effect.</p> <p>Rebooting a DB instance restarts the database engine service. Rebooting a DB instance results in a momentary outage, during which the DB instance status is set to rebooting.</p> <p>For more information about rebooting, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_RebootInstance.html">Rebooting a DB Instance</a> in the <i>Amazon RDS User Guide.</i> </p> <p>This command doesn\'t apply to RDS Custom.</p> <p>If your DB instance is part of a Multi-AZ DB cluster, you can reboot the DB cluster with the <code>RebootDBCluster</code> operation.</p>',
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
        '<p>You might need to reboot your DB instance, usually for maintenance reasons. For example, if you make certain modifications, or if you change the DB parameter group associated with the DB instance, you must reboot the instance for the changes to take effect.</p> <p>Rebooting a DB instance restarts the database engine service. Rebooting a DB instance results in a momentary outage, during which the DB instance status is set to rebooting.</p> <p>For more information about rebooting, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_RebootInstance.html">Rebooting a DB Instance</a> in the <i>Amazon RDS User Guide.</i> </p> <p>This command doesn\'t apply to RDS Custom.</p> <p>If your DB instance is part of a Multi-AZ DB cluster, you can reboot the DB cluster with the <code>RebootDBCluster</code> operation.</p>',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('RebootDBInstance'), Version: z.literal('2014-10-31') })),
  getActionRegisterDBProxyTargets: oc
    .route({
      method: 'GET',
      path: '/#Action=RegisterDBProxyTargets',
      description:
        'Associate one or more <code>DBProxyTarget</code> data structures with a <code>DBProxyTargetGroup</code>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBProxyName: z.string(),
        TargetGroupName: z.string().exactOptional(),
        DBInstanceIdentifiers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        DBClusterIdentifiers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        Action: z.literal('RegisterDBProxyTargets'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionRegisterDBProxyTargets: oc
    .route({
      method: 'POST',
      path: '/#Action=RegisterDBProxyTargets',
      description:
        'Associate one or more <code>DBProxyTarget</code> data structures with a <code>DBProxyTargetGroup</code>.',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('RegisterDBProxyTargets'), Version: z.literal('2014-10-31') }),
    ),
  getActionRemoveFromGlobalCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=RemoveFromGlobalCluster',
      description:
        '<p>Detaches an Aurora secondary cluster from an Aurora global database cluster. The cluster becomes a standalone cluster with read-write capability instead of being read-only and receiving data from a primary cluster in a different Region.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        GlobalClusterIdentifier: z.string().exactOptional(),
        DbClusterIdentifier: z.string().exactOptional(),
        Action: z.literal('RemoveFromGlobalCluster'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionRemoveFromGlobalCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=RemoveFromGlobalCluster',
      description:
        '<p>Detaches an Aurora secondary cluster from an Aurora global database cluster. The cluster becomes a standalone cluster with read-write capability instead of being read-only and receiving data from a primary cluster in a different Region.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('RemoveFromGlobalCluster'), Version: z.literal('2014-10-31') }),
    ),
  getActionRemoveRoleFromDBCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=RemoveRoleFromDBCluster',
      description:
        '<p>Removes the asssociation of an Amazon Web Services Identity and Access Management (IAM) role from a DB cluster.</p> <p>For more information on Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide.</i> </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBClusterIdentifier: z.string(),
        RoleArn: z.string(),
        FeatureName: z.string().exactOptional(),
        Action: z.literal('RemoveRoleFromDBCluster'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionRemoveRoleFromDBCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=RemoveRoleFromDBCluster',
      description:
        '<p>Removes the asssociation of an Amazon Web Services Identity and Access Management (IAM) role from a DB cluster.</p> <p>For more information on Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide.</i> </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('RemoveRoleFromDBCluster'), Version: z.literal('2014-10-31') }),
    ),
  getActionRemoveRoleFromDBInstance: oc
    .route({
      method: 'GET',
      path: '/#Action=RemoveRoleFromDBInstance',
      description:
        'Disassociates an Amazon Web Services Identity and Access Management (IAM) role from a DB instance.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBInstanceIdentifier: z.string(),
        RoleArn: z.string(),
        FeatureName: z.string(),
        Action: z.literal('RemoveRoleFromDBInstance'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionRemoveRoleFromDBInstance: oc
    .route({
      method: 'POST',
      path: '/#Action=RemoveRoleFromDBInstance',
      description:
        'Disassociates an Amazon Web Services Identity and Access Management (IAM) role from a DB instance.',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('RemoveRoleFromDBInstance'), Version: z.literal('2014-10-31') }),
    ),
  getActionRemoveSourceIdentifierFromSubscription: oc
    .route({
      method: 'GET',
      path: '/#Action=RemoveSourceIdentifierFromSubscription',
      description:
        'Removes a source identifier from an existing RDS event notification subscription.',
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
        'Removes a source identifier from an existing RDS event notification subscription.',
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
      description:
        '<p>Removes metadata tags from an Amazon RDS resource.</p> <p>For an overview on tagging an Amazon RDS resource, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> </p>',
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
      description:
        '<p>Removes metadata tags from an Amazon RDS resource.</p> <p>For an overview on tagging an Amazon RDS resource, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> </p>',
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
        '<p>Modifies the parameters of a DB cluster parameter group to the default value. To reset specific parameters submit a list of the following: <code>ParameterName</code> and <code>ApplyMethod</code>. To reset the entire DB cluster parameter group, specify the <code>DBClusterParameterGroupName</code> and <code>ResetAllParameters</code> parameters.</p> <p>When resetting the entire group, dynamic parameters are updated immediately and static parameters are set to <code>pending-reboot</code> to take effect on the next DB instance restart or <code>RebootDBInstance</code> request. You must call <code>RebootDBInstance</code> for every DB instance in your DB cluster that you want the updated static parameter to apply to.</p> <p>For more information on Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide.</i> </p>',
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
        '<p>Modifies the parameters of a DB cluster parameter group to the default value. To reset specific parameters submit a list of the following: <code>ParameterName</code> and <code>ApplyMethod</code>. To reset the entire DB cluster parameter group, specify the <code>DBClusterParameterGroupName</code> and <code>ResetAllParameters</code> parameters.</p> <p>When resetting the entire group, dynamic parameters are updated immediately and static parameters are set to <code>pending-reboot</code> to take effect on the next DB instance restart or <code>RebootDBInstance</code> request. You must call <code>RebootDBInstance</code> for every DB instance in your DB cluster that you want the updated static parameter to apply to.</p> <p>For more information on Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide.</i> </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('ResetDBClusterParameterGroup'),
        Version: z.literal('2014-10-31'),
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
      z.object({
        DBParameterGroupName: z.string(),
        ResetAllParameters: z.stringbool().exactOptional(),
        Parameters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(ParameterSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('ResetDBParameterGroup'),
        Version: z.literal('2014-10-31'),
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
      z.object({ Action: z.literal('ResetDBParameterGroup'), Version: z.literal('2014-10-31') }),
    ),
  getActionRestoreDBClusterFromS3: oc
    .route({
      method: 'GET',
      path: '/#Action=RestoreDBClusterFromS3',
      description:
        '<p>Creates an Amazon Aurora DB cluster from MySQL data stored in an Amazon S3 bucket. Amazon RDS must be authorized to access the Amazon S3 bucket and the data must be created using the Percona XtraBackup utility as described in <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraMySQL.Migrating.ExtMySQL.html#AuroraMySQL.Migrating.ExtMySQL.S3"> Migrating Data from MySQL by Using an Amazon S3 Bucket</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This action only restores the DB cluster, not the DB instances for that DB cluster. You must invoke the <code>CreateDBInstance</code> action to create DB instances for the restored DB cluster, specifying the identifier of the restored DB cluster in <code>DBClusterIdentifier</code>. You can create DB instances only after the <code>RestoreDBClusterFromS3</code> action has completed and the DB cluster is available.</p> </note> <p>For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This action only applies to Aurora DB clusters. The source DB engine must be MySQL.</p> </note>',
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
        CharacterSetName: z.string().exactOptional(),
        DatabaseName: z.string().exactOptional(),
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
        MasterUsername: z.string(),
        MasterUserPassword: z.string().exactOptional(),
        OptionGroupName: z.string().exactOptional(),
        PreferredBackupWindow: z.string().exactOptional(),
        PreferredMaintenanceWindow: z.string().exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        StorageEncrypted: z.stringbool().exactOptional(),
        KmsKeyId: z.string().exactOptional(),
        EnableIAMDatabaseAuthentication: z.stringbool().exactOptional(),
        SourceEngine: z.string(),
        SourceEngineVersion: z.string(),
        S3BucketName: z.string(),
        S3Prefix: z.string().exactOptional(),
        S3IngestionRoleArn: z.string(),
        BacktrackWindow: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        EnableCloudwatchLogsExports: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        DeletionProtection: z.stringbool().exactOptional(),
        CopyTagsToSnapshot: z.stringbool().exactOptional(),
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
        ManageMasterUserPassword: z.stringbool().exactOptional(),
        MasterUserSecretKmsKeyId: z.string().exactOptional(),
        StorageType: z.string().exactOptional(),
        Action: z.literal('RestoreDBClusterFromS3'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionRestoreDBClusterFromS3: oc
    .route({
      method: 'POST',
      path: '/#Action=RestoreDBClusterFromS3',
      description:
        '<p>Creates an Amazon Aurora DB cluster from MySQL data stored in an Amazon S3 bucket. Amazon RDS must be authorized to access the Amazon S3 bucket and the data must be created using the Percona XtraBackup utility as described in <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraMySQL.Migrating.ExtMySQL.html#AuroraMySQL.Migrating.ExtMySQL.S3"> Migrating Data from MySQL by Using an Amazon S3 Bucket</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This action only restores the DB cluster, not the DB instances for that DB cluster. You must invoke the <code>CreateDBInstance</code> action to create DB instances for the restored DB cluster, specifying the identifier of the restored DB cluster in <code>DBClusterIdentifier</code>. You can create DB instances only after the <code>RestoreDBClusterFromS3</code> action has completed and the DB cluster is available.</p> </note> <p>For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This action only applies to Aurora DB clusters. The source DB engine must be MySQL.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('RestoreDBClusterFromS3'), Version: z.literal('2014-10-31') }),
    ),
  getActionRestoreDBClusterFromSnapshot: oc
    .route({
      method: 'GET',
      path: '/#Action=RestoreDBClusterFromSnapshot',
      description:
        '<p>Creates a new DB cluster from a DB snapshot or DB cluster snapshot.</p> <p>The target DB cluster is created from the source snapshot with a default configuration. If you don\'t specify a security group, the new DB cluster is associated with the default security group.</p> <note> <p>This action only restores the DB cluster, not the DB instances for that DB cluster. You must invoke the <code>CreateDBInstance</code> action to create DB instances for the restored DB cluster, specifying the identifier of the restored DB cluster in <code>DBClusterIdentifier</code>. You can create DB instances only after the <code>RestoreDBClusterFromSnapshot</code> action has completed and the DB cluster is available.</p> </note> <p>For more information on Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide.</i> </p>',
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
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        KmsKeyId: z.string().exactOptional(),
        EnableIAMDatabaseAuthentication: z.stringbool().exactOptional(),
        BacktrackWindow: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        EnableCloudwatchLogsExports: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        EngineMode: z.string().exactOptional(),
        ScalingConfiguration: z
          .object({
            MinCapacity: z
              .intersection(
                IntegerOptionalSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The minimum capacity for an Aurora DB cluster in <code>serverless</code> DB engine mode.</p> <p>For Aurora MySQL, valid capacity values are <code>1</code>, <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>128</code>, and <code>256</code>.</p> <p>For Aurora PostgreSQL, valid capacity values are <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>192</code>, and <code>384</code>.</p> <p>The minimum capacity must be less than or equal to the maximum capacity.</p>',
                  }),
              )
              .exactOptional(),
            MaxCapacity: z
              .intersection(
                IntegerOptionalSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The maximum capacity for an Aurora DB cluster in <code>serverless</code> DB engine mode.</p> <p>For Aurora MySQL, valid capacity values are <code>1</code>, <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>128</code>, and <code>256</code>.</p> <p>For Aurora PostgreSQL, valid capacity values are <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>192</code>, and <code>384</code>.</p> <p>The maximum capacity must be greater than or equal to the minimum capacity.</p>',
                  }),
              )
              .exactOptional(),
            AutoPause: z
              .intersection(
                BooleanOptionalSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>A value that indicates whether to allow or disallow automatic pause for an Aurora DB cluster in <code>serverless</code> DB engine mode. A DB cluster can be paused only when it's idle (it has no connections).</p> <note> <p>If a DB cluster is paused for more than seven days, the DB cluster might be backed up with a snapshot. In this case, the DB cluster is restored when there is a request to connect to it.</p> </note>",
                  }),
              )
              .exactOptional(),
            SecondsUntilAutoPause: z
              .intersection(
                IntegerOptionalSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The time, in seconds, before an Aurora DB cluster in <code>serverless</code> mode is paused.</p> <p>Specify a value between 300 and 86,400 seconds.</p>',
                  }),
              )
              .exactOptional(),
            TimeoutAction: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The action to take when the timeout is reached, either <code>ForceApplyCapacityChange</code> or <code>RollbackCapacityChange</code>.</p> <p> <code>ForceApplyCapacityChange</code> sets the capacity to the specified value as soon as possible.</p> <p> <code>RollbackCapacityChange</code>, the default, ignores the capacity change if a scaling point isn\'t found in the timeout period.</p> <important> <p>If you specify <code>ForceApplyCapacityChange</code>, connections that prevent Aurora Serverless v1 from finding a scaling point might be dropped.</p> </important> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless.how-it-works.html#aurora-serverless.how-it-works.auto-scaling"> Autoscaling for Aurora Serverless v1</a> in the <i>Amazon Aurora User Guide</i>.</p>',
                  }),
              )
              .exactOptional(),
            SecondsBeforeTimeout: z
              .intersection(
                IntegerOptionalSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The amount of time, in seconds, that Aurora Serverless v1 tries to find a scaling point to perform seamless scaling before enforcing the timeout action. The default is 300.</p> <p>Specify a value between 60 and 600 seconds.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Contains the scaling configuration of an Aurora Serverless v1 DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless.html">Using Amazon Aurora Serverless v1</a> in the <i>Amazon Aurora User Guide</i>.</p>',
          })
          .exactOptional(),
        DBClusterParameterGroupName: z.string().exactOptional(),
        DeletionProtection: z.stringbool().exactOptional(),
        CopyTagsToSnapshot: z.stringbool().exactOptional(),
        Domain: z.string().exactOptional(),
        DomainIAMRoleName: z.string().exactOptional(),
        DBClusterInstanceClass: z.string().exactOptional(),
        StorageType: z.string().exactOptional(),
        Iops: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        PubliclyAccessible: z.stringbool().exactOptional(),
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
        Action: z.literal('RestoreDBClusterFromSnapshot'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionRestoreDBClusterFromSnapshot: oc
    .route({
      method: 'POST',
      path: '/#Action=RestoreDBClusterFromSnapshot',
      description:
        '<p>Creates a new DB cluster from a DB snapshot or DB cluster snapshot.</p> <p>The target DB cluster is created from the source snapshot with a default configuration. If you don\'t specify a security group, the new DB cluster is associated with the default security group.</p> <note> <p>This action only restores the DB cluster, not the DB instances for that DB cluster. You must invoke the <code>CreateDBInstance</code> action to create DB instances for the restored DB cluster, specifying the identifier of the restored DB cluster in <code>DBClusterIdentifier</code>. You can create DB instances only after the <code>RestoreDBClusterFromSnapshot</code> action has completed and the DB cluster is available.</p> </note> <p>For more information on Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide.</i> </p>',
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
        '<p>Restores a DB cluster to an arbitrary point in time. Users can restore to any point in time before <code>LatestRestorableTime</code> for up to <code>BackupRetentionPeriod</code> days. The target DB cluster is created from the source DB cluster with the same configuration as the original DB cluster, except that the new DB cluster is created with the default DB security group.</p> <note> <p>For Aurora, this action only restores the DB cluster, not the DB instances for that DB cluster. You must invoke the <code>CreateDBInstance</code> action to create DB instances for the restored DB cluster, specifying the identifier of the restored DB cluster in <code>DBClusterIdentifier</code>. You can create DB instances only after the <code>RestoreDBClusterToPointInTime</code> action has completed and the DB cluster is available.</p> </note> <p>For more information on Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide.</i> </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBClusterIdentifier: z.string(),
        RestoreType: z.string().exactOptional(),
        SourceDBClusterIdentifier: z.string().exactOptional(),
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
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        KmsKeyId: z.string().exactOptional(),
        EnableIAMDatabaseAuthentication: z.stringbool().exactOptional(),
        BacktrackWindow: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        EnableCloudwatchLogsExports: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        DBClusterParameterGroupName: z.string().exactOptional(),
        DeletionProtection: z.stringbool().exactOptional(),
        CopyTagsToSnapshot: z.stringbool().exactOptional(),
        Domain: z.string().exactOptional(),
        DomainIAMRoleName: z.string().exactOptional(),
        ScalingConfiguration: z
          .object({
            MinCapacity: z
              .intersection(
                IntegerOptionalSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The minimum capacity for an Aurora DB cluster in <code>serverless</code> DB engine mode.</p> <p>For Aurora MySQL, valid capacity values are <code>1</code>, <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>128</code>, and <code>256</code>.</p> <p>For Aurora PostgreSQL, valid capacity values are <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>192</code>, and <code>384</code>.</p> <p>The minimum capacity must be less than or equal to the maximum capacity.</p>',
                  }),
              )
              .exactOptional(),
            MaxCapacity: z
              .intersection(
                IntegerOptionalSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The maximum capacity for an Aurora DB cluster in <code>serverless</code> DB engine mode.</p> <p>For Aurora MySQL, valid capacity values are <code>1</code>, <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>128</code>, and <code>256</code>.</p> <p>For Aurora PostgreSQL, valid capacity values are <code>2</code>, <code>4</code>, <code>8</code>, <code>16</code>, <code>32</code>, <code>64</code>, <code>192</code>, and <code>384</code>.</p> <p>The maximum capacity must be greater than or equal to the minimum capacity.</p>',
                  }),
              )
              .exactOptional(),
            AutoPause: z
              .intersection(
                BooleanOptionalSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>A value that indicates whether to allow or disallow automatic pause for an Aurora DB cluster in <code>serverless</code> DB engine mode. A DB cluster can be paused only when it's idle (it has no connections).</p> <note> <p>If a DB cluster is paused for more than seven days, the DB cluster might be backed up with a snapshot. In this case, the DB cluster is restored when there is a request to connect to it.</p> </note>",
                  }),
              )
              .exactOptional(),
            SecondsUntilAutoPause: z
              .intersection(
                IntegerOptionalSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The time, in seconds, before an Aurora DB cluster in <code>serverless</code> mode is paused.</p> <p>Specify a value between 300 and 86,400 seconds.</p>',
                  }),
              )
              .exactOptional(),
            TimeoutAction: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The action to take when the timeout is reached, either <code>ForceApplyCapacityChange</code> or <code>RollbackCapacityChange</code>.</p> <p> <code>ForceApplyCapacityChange</code> sets the capacity to the specified value as soon as possible.</p> <p> <code>RollbackCapacityChange</code>, the default, ignores the capacity change if a scaling point isn\'t found in the timeout period.</p> <important> <p>If you specify <code>ForceApplyCapacityChange</code>, connections that prevent Aurora Serverless v1 from finding a scaling point might be dropped.</p> </important> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless.how-it-works.html#aurora-serverless.how-it-works.auto-scaling"> Autoscaling for Aurora Serverless v1</a> in the <i>Amazon Aurora User Guide</i>.</p>',
                  }),
              )
              .exactOptional(),
            SecondsBeforeTimeout: z
              .intersection(
                IntegerOptionalSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The amount of time, in seconds, that Aurora Serverless v1 tries to find a scaling point to perform seamless scaling before enforcing the timeout action. The default is 300.</p> <p>Specify a value between 60 and 600 seconds.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Contains the scaling configuration of an Aurora Serverless v1 DB cluster.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-serverless.html">Using Amazon Aurora Serverless v1</a> in the <i>Amazon Aurora User Guide</i>.</p>',
          })
          .exactOptional(),
        EngineMode: z.string().exactOptional(),
        DBClusterInstanceClass: z.string().exactOptional(),
        StorageType: z.string().exactOptional(),
        PubliclyAccessible: z.stringbool().exactOptional(),
        Iops: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
        SourceDbClusterResourceId: z.string().exactOptional(),
        Action: z.literal('RestoreDBClusterToPointInTime'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionRestoreDBClusterToPointInTime: oc
    .route({
      method: 'POST',
      path: '/#Action=RestoreDBClusterToPointInTime',
      description:
        '<p>Restores a DB cluster to an arbitrary point in time. Users can restore to any point in time before <code>LatestRestorableTime</code> for up to <code>BackupRetentionPeriod</code> days. The target DB cluster is created from the source DB cluster with the same configuration as the original DB cluster, except that the new DB cluster is created with the default DB security group.</p> <note> <p>For Aurora, this action only restores the DB cluster, not the DB instances for that DB cluster. You must invoke the <code>CreateDBInstance</code> action to create DB instances for the restored DB cluster, specifying the identifier of the restored DB cluster in <code>DBClusterIdentifier</code>. You can create DB instances only after the <code>RestoreDBClusterToPointInTime</code> action has completed and the DB cluster is available.</p> </note> <p>For more information on Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide.</i> </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('RestoreDBClusterToPointInTime'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionRestoreDBInstanceFromDBSnapshot: oc
    .route({
      method: 'GET',
      path: '/#Action=RestoreDBInstanceFromDBSnapshot',
      description:
        "<p>Creates a new DB instance from a DB snapshot. The target database is created from the source database restore point with most of the source's original configuration, including the default security group and DB parameter group. By default, the new DB instance is created as a Single-AZ deployment, except when the instance is a SQL Server instance that has an option group associated with mirroring. In this case, the instance becomes a Multi-AZ deployment, not a Single-AZ deployment.</p> <p>If you want to replace your original DB instance with the new, restored DB instance, then rename your original DB instance before you call the RestoreDBInstanceFromDBSnapshot action. RDS doesn't allow two DB instances with the same name. After you have renamed your original DB instance with a different identifier, then you can pass the original name of the DB instance as the DBInstanceIdentifier in the call to the RestoreDBInstanceFromDBSnapshot action. The result is that you replace the original DB instance with the DB instance created from the snapshot.</p> <p>If you are restoring from a shared manual DB snapshot, the <code>DBSnapshotIdentifier</code> must be the ARN of the shared DB snapshot.</p> <note> <p>This command doesn't apply to Aurora MySQL and Aurora PostgreSQL. For Aurora, use <code>RestoreDBClusterFromSnapshot</code>.</p> </note>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBInstanceIdentifier: z.string(),
        DBSnapshotIdentifier: z.string().exactOptional(),
        DBInstanceClass: z.string().exactOptional(),
        Port: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        AvailabilityZone: z.string().exactOptional(),
        DBSubnetGroupName: z.string().exactOptional(),
        MultiAZ: z.stringbool().exactOptional(),
        PubliclyAccessible: z.stringbool().exactOptional(),
        AutoMinorVersionUpgrade: z.stringbool().exactOptional(),
        LicenseModel: z.string().exactOptional(),
        DBName: z.string().exactOptional(),
        Engine: z.string().exactOptional(),
        Iops: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        OptionGroupName: z.string().exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        StorageType: z.string().exactOptional(),
        TdeCredentialArn: z.string().exactOptional(),
        TdeCredentialPassword: z.string().exactOptional(),
        VpcSecurityGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Domain: z.string().exactOptional(),
        DomainFqdn: z.string().exactOptional(),
        DomainOu: z.string().exactOptional(),
        DomainAuthSecretArn: z.string().exactOptional(),
        DomainDnsIps: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        CopyTagsToSnapshot: z.stringbool().exactOptional(),
        DomainIAMRoleName: z.string().exactOptional(),
        EnableIAMDatabaseAuthentication: z.stringbool().exactOptional(),
        EnableCloudwatchLogsExports: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        ProcessorFeatures: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(ProcessorFeatureSchema, z.any())),
          )
          .exactOptional(),
        UseDefaultProcessorFeatures: z.stringbool().exactOptional(),
        DBParameterGroupName: z.string().exactOptional(),
        DeletionProtection: z.stringbool().exactOptional(),
        EnableCustomerOwnedIp: z.stringbool().exactOptional(),
        CustomIamInstanceProfile: z.string().exactOptional(),
        BackupTarget: z.string().exactOptional(),
        NetworkType: z.string().exactOptional(),
        StorageThroughput: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        DBClusterSnapshotIdentifier: z.string().exactOptional(),
        AllocatedStorage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Action: z.literal('RestoreDBInstanceFromDBSnapshot'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionRestoreDBInstanceFromDBSnapshot: oc
    .route({
      method: 'POST',
      path: '/#Action=RestoreDBInstanceFromDBSnapshot',
      description:
        "<p>Creates a new DB instance from a DB snapshot. The target database is created from the source database restore point with most of the source's original configuration, including the default security group and DB parameter group. By default, the new DB instance is created as a Single-AZ deployment, except when the instance is a SQL Server instance that has an option group associated with mirroring. In this case, the instance becomes a Multi-AZ deployment, not a Single-AZ deployment.</p> <p>If you want to replace your original DB instance with the new, restored DB instance, then rename your original DB instance before you call the RestoreDBInstanceFromDBSnapshot action. RDS doesn't allow two DB instances with the same name. After you have renamed your original DB instance with a different identifier, then you can pass the original name of the DB instance as the DBInstanceIdentifier in the call to the RestoreDBInstanceFromDBSnapshot action. The result is that you replace the original DB instance with the DB instance created from the snapshot.</p> <p>If you are restoring from a shared manual DB snapshot, the <code>DBSnapshotIdentifier</code> must be the ARN of the shared DB snapshot.</p> <note> <p>This command doesn't apply to Aurora MySQL and Aurora PostgreSQL. For Aurora, use <code>RestoreDBClusterFromSnapshot</code>.</p> </note>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('RestoreDBInstanceFromDBSnapshot'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionRestoreDBInstanceFromS3: oc
    .route({
      method: 'GET',
      path: '/#Action=RestoreDBInstanceFromS3',
      description:
        '<p>Amazon Relational Database Service (Amazon RDS) supports importing MySQL databases by using backup files. You can create a backup of your on-premises database, store it on Amazon Simple Storage Service (Amazon S3), and then restore the backup file onto a new Amazon RDS DB instance running MySQL. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/MySQL.Procedural.Importing.html">Importing Data into an Amazon RDS MySQL DB Instance</a> in the <i>Amazon RDS User Guide.</i> </p> <p>This command doesn\'t apply to RDS Custom.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBName: z.string().exactOptional(),
        DBInstanceIdentifier: z.string(),
        AllocatedStorage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        DBInstanceClass: z.string(),
        Engine: z.string(),
        MasterUsername: z.string().exactOptional(),
        MasterUserPassword: z.string().exactOptional(),
        DBSecurityGroups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        VpcSecurityGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        AvailabilityZone: z.string().exactOptional(),
        DBSubnetGroupName: z.string().exactOptional(),
        PreferredMaintenanceWindow: z.string().exactOptional(),
        DBParameterGroupName: z.string().exactOptional(),
        BackupRetentionPeriod: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        PreferredBackupWindow: z.string().exactOptional(),
        Port: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        MultiAZ: z.stringbool().exactOptional(),
        EngineVersion: z.string().exactOptional(),
        AutoMinorVersionUpgrade: z.stringbool().exactOptional(),
        LicenseModel: z.string().exactOptional(),
        Iops: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        OptionGroupName: z.string().exactOptional(),
        PubliclyAccessible: z.stringbool().exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        StorageType: z.string().exactOptional(),
        StorageEncrypted: z.stringbool().exactOptional(),
        KmsKeyId: z.string().exactOptional(),
        CopyTagsToSnapshot: z.stringbool().exactOptional(),
        MonitoringInterval: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        MonitoringRoleArn: z.string().exactOptional(),
        EnableIAMDatabaseAuthentication: z.stringbool().exactOptional(),
        SourceEngine: z.string(),
        SourceEngineVersion: z.string(),
        S3BucketName: z.string(),
        S3Prefix: z.string().exactOptional(),
        S3IngestionRoleArn: z.string(),
        EnablePerformanceInsights: z.stringbool().exactOptional(),
        PerformanceInsightsKMSKeyId: z.string().exactOptional(),
        PerformanceInsightsRetentionPeriod: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        EnableCloudwatchLogsExports: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        ProcessorFeatures: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(ProcessorFeatureSchema, z.any())),
          )
          .exactOptional(),
        UseDefaultProcessorFeatures: z.stringbool().exactOptional(),
        DeletionProtection: z.stringbool().exactOptional(),
        MaxAllocatedStorage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        NetworkType: z.string().exactOptional(),
        StorageThroughput: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ManageMasterUserPassword: z.stringbool().exactOptional(),
        MasterUserSecretKmsKeyId: z.string().exactOptional(),
        Action: z.literal('RestoreDBInstanceFromS3'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionRestoreDBInstanceFromS3: oc
    .route({
      method: 'POST',
      path: '/#Action=RestoreDBInstanceFromS3',
      description:
        '<p>Amazon Relational Database Service (Amazon RDS) supports importing MySQL databases by using backup files. You can create a backup of your on-premises database, store it on Amazon Simple Storage Service (Amazon S3), and then restore the backup file onto a new Amazon RDS DB instance running MySQL. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/MySQL.Procedural.Importing.html">Importing Data into an Amazon RDS MySQL DB Instance</a> in the <i>Amazon RDS User Guide.</i> </p> <p>This command doesn\'t apply to RDS Custom.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('RestoreDBInstanceFromS3'), Version: z.literal('2014-10-31') }),
    ),
  getActionRestoreDBInstanceToPointInTime: oc
    .route({
      method: 'GET',
      path: '/#Action=RestoreDBInstanceToPointInTime',
      description:
        "<p>Restores a DB instance to an arbitrary point in time. You can restore to any point in time before the time identified by the LatestRestorableTime property. You can restore to a point up to the number of days specified by the BackupRetentionPeriod property.</p> <p>The target database is created with most of the original configuration, but in a system-selected Availability Zone, with the default security group, the default subnet group, and the default DB parameter group. By default, the new DB instance is created as a single-AZ deployment except when the instance is a SQL Server instance that has an option group that is associated with mirroring; in this case, the instance becomes a mirrored deployment and not a single-AZ deployment.</p> <note> <p>This command doesn't apply to Aurora MySQL and Aurora PostgreSQL. For Aurora, use <code>RestoreDBClusterToPointInTime</code>.</p> </note>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        SourceDBInstanceIdentifier: z.string().exactOptional(),
        TargetDBInstanceIdentifier: z.string(),
        RestoreTime: z.iso.datetime({ offset: true }).exactOptional(),
        UseLatestRestorableTime: z.stringbool().exactOptional(),
        DBInstanceClass: z.string().exactOptional(),
        Port: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        AvailabilityZone: z.string().exactOptional(),
        DBSubnetGroupName: z.string().exactOptional(),
        MultiAZ: z.stringbool().exactOptional(),
        PubliclyAccessible: z.stringbool().exactOptional(),
        AutoMinorVersionUpgrade: z.stringbool().exactOptional(),
        LicenseModel: z.string().exactOptional(),
        DBName: z.string().exactOptional(),
        Engine: z.string().exactOptional(),
        Iops: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        OptionGroupName: z.string().exactOptional(),
        CopyTagsToSnapshot: z.stringbool().exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .meta({
            description:
              'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
          })
          .exactOptional(),
        StorageType: z.string().exactOptional(),
        TdeCredentialArn: z.string().exactOptional(),
        TdeCredentialPassword: z.string().exactOptional(),
        VpcSecurityGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Domain: z.string().exactOptional(),
        DomainIAMRoleName: z.string().exactOptional(),
        DomainFqdn: z.string().exactOptional(),
        DomainOu: z.string().exactOptional(),
        DomainAuthSecretArn: z.string().exactOptional(),
        DomainDnsIps: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        EnableIAMDatabaseAuthentication: z.stringbool().exactOptional(),
        EnableCloudwatchLogsExports: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        ProcessorFeatures: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(ProcessorFeatureSchema, z.any())),
          )
          .exactOptional(),
        UseDefaultProcessorFeatures: z.stringbool().exactOptional(),
        DBParameterGroupName: z.string().exactOptional(),
        DeletionProtection: z.stringbool().exactOptional(),
        SourceDbiResourceId: z.string().exactOptional(),
        MaxAllocatedStorage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        SourceDBInstanceAutomatedBackupsArn: z.string().exactOptional(),
        EnableCustomerOwnedIp: z.stringbool().exactOptional(),
        CustomIamInstanceProfile: z.string().exactOptional(),
        BackupTarget: z.string().exactOptional(),
        NetworkType: z.string().exactOptional(),
        StorageThroughput: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        AllocatedStorage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Action: z.literal('RestoreDBInstanceToPointInTime'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionRestoreDBInstanceToPointInTime: oc
    .route({
      method: 'POST',
      path: '/#Action=RestoreDBInstanceToPointInTime',
      description:
        "<p>Restores a DB instance to an arbitrary point in time. You can restore to any point in time before the time identified by the LatestRestorableTime property. You can restore to a point up to the number of days specified by the BackupRetentionPeriod property.</p> <p>The target database is created with most of the original configuration, but in a system-selected Availability Zone, with the default security group, the default subnet group, and the default DB parameter group. By default, the new DB instance is created as a single-AZ deployment except when the instance is a SQL Server instance that has an option group that is associated with mirroring; in this case, the instance becomes a mirrored deployment and not a single-AZ deployment.</p> <note> <p>This command doesn't apply to Aurora MySQL and Aurora PostgreSQL. For Aurora, use <code>RestoreDBClusterToPointInTime</code>.</p> </note>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('RestoreDBInstanceToPointInTime'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionRevokeDBSecurityGroupIngress: oc
    .route({
      method: 'GET',
      path: '/#Action=RevokeDBSecurityGroupIngress',
      description:
        '<p>Revokes ingress from a DBSecurityGroup for previously authorized IP ranges or EC2 or VPC security groups. Required parameters for this API are one of CIDRIP, EC2SecurityGroupId for VPC, or (EC2SecurityGroupOwnerId and either EC2SecurityGroupName or EC2SecurityGroupId).</p> <note> <p>EC2-Classic was retired on August 15, 2022. If you haven\'t migrated from EC2-Classic to a VPC, we recommend that you migrate as soon as possible. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon EC2 User Guide</i>, the blog <a href="http://aws.amazon.com/blogs/aws/ec2-classic-is-retiring-heres-how-to-prepare/">EC2-Classic Networking is Retiring – Here’s How to Prepare</a>, and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.Non-VPC2VPC.html">Moving a DB instance not in a VPC into a VPC</a> in the <i>Amazon RDS User Guide</i>.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBSecurityGroupName: z.string(),
        CIDRIP: z.string().exactOptional(),
        EC2SecurityGroupName: z.string().exactOptional(),
        EC2SecurityGroupId: z.string().exactOptional(),
        EC2SecurityGroupOwnerId: z.string().exactOptional(),
        Action: z.literal('RevokeDBSecurityGroupIngress'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionRevokeDBSecurityGroupIngress: oc
    .route({
      method: 'POST',
      path: '/#Action=RevokeDBSecurityGroupIngress',
      description:
        '<p>Revokes ingress from a DBSecurityGroup for previously authorized IP ranges or EC2 or VPC security groups. Required parameters for this API are one of CIDRIP, EC2SecurityGroupId for VPC, or (EC2SecurityGroupOwnerId and either EC2SecurityGroupName or EC2SecurityGroupId).</p> <note> <p>EC2-Classic was retired on August 15, 2022. If you haven\'t migrated from EC2-Classic to a VPC, we recommend that you migrate as soon as possible. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/vpc-migrate.html">Migrate from EC2-Classic to a VPC</a> in the <i>Amazon EC2 User Guide</i>, the blog <a href="http://aws.amazon.com/blogs/aws/ec2-classic-is-retiring-heres-how-to-prepare/">EC2-Classic Networking is Retiring – Here’s How to Prepare</a>, and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_VPC.Non-VPC2VPC.html">Moving a DB instance not in a VPC into a VPC</a> in the <i>Amazon RDS User Guide</i>.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('RevokeDBSecurityGroupIngress'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionStartActivityStream: oc
    .route({
      method: 'GET',
      path: '/#Action=StartActivityStream',
      description:
        'Starts a database activity stream to monitor activity on the database. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/DBActivityStreams.html"> Monitoring Amazon Aurora with Database Activity Streams</a> in the <i>Amazon Aurora User Guide</i> or <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/DBActivityStreams.html"> Monitoring Amazon RDS with Database Activity Streams</a> in the <i>Amazon RDS User Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ResourceArn: z.string(),
        Mode: z.enum(['sync', 'async']),
        KmsKeyId: z.string(),
        ApplyImmediately: z.stringbool().exactOptional(),
        EngineNativeAuditFieldsIncluded: z.stringbool().exactOptional(),
        Action: z.literal('StartActivityStream'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionStartActivityStream: oc
    .route({
      method: 'POST',
      path: '/#Action=StartActivityStream',
      description:
        'Starts a database activity stream to monitor activity on the database. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/DBActivityStreams.html"> Monitoring Amazon Aurora with Database Activity Streams</a> in the <i>Amazon Aurora User Guide</i> or <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/DBActivityStreams.html"> Monitoring Amazon RDS with Database Activity Streams</a> in the <i>Amazon RDS User Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('StartActivityStream'), Version: z.literal('2014-10-31') }),
    ),
  getActionStartDBCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=StartDBCluster',
      description:
        '<p>Starts an Amazon Aurora DB cluster that was stopped using the Amazon Web Services console, the stop-db-cluster CLI command, or the StopDBCluster action.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-cluster-stop-start.html"> Stopping and Starting an Aurora Cluster</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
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
        '<p>Starts an Amazon Aurora DB cluster that was stopped using the Amazon Web Services console, the stop-db-cluster CLI command, or the StopDBCluster action.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-cluster-stop-start.html"> Stopping and Starting an Aurora Cluster</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('StartDBCluster'), Version: z.literal('2014-10-31') })),
  getActionStartDBInstance: oc
    .route({
      method: 'GET',
      path: '/#Action=StartDBInstance',
      description:
        '<p>Starts an Amazon RDS DB instance that was stopped using the Amazon Web Services console, the stop-db-instance CLI command, or the StopDBInstance action.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_StartInstance.html"> Starting an Amazon RDS DB instance That Was Previously Stopped</a> in the <i>Amazon RDS User Guide.</i> </p> <note> <p>This command doesn\'t apply to RDS Custom, Aurora MySQL, and Aurora PostgreSQL. For Aurora DB clusters, use <code>StartDBCluster</code> instead.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBInstanceIdentifier: z.string(),
        Action: z.literal('StartDBInstance'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionStartDBInstance: oc
    .route({
      method: 'POST',
      path: '/#Action=StartDBInstance',
      description:
        '<p>Starts an Amazon RDS DB instance that was stopped using the Amazon Web Services console, the stop-db-instance CLI command, or the StopDBInstance action.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_StartInstance.html"> Starting an Amazon RDS DB instance That Was Previously Stopped</a> in the <i>Amazon RDS User Guide.</i> </p> <note> <p>This command doesn\'t apply to RDS Custom, Aurora MySQL, and Aurora PostgreSQL. For Aurora DB clusters, use <code>StartDBCluster</code> instead.</p> </note>',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('StartDBInstance'), Version: z.literal('2014-10-31') })),
  getActionStartDBInstanceAutomatedBackupsReplication: oc
    .route({
      method: 'GET',
      path: '/#Action=StartDBInstanceAutomatedBackupsReplication',
      description:
        '<p>Enables replication of automated backups to a different Amazon Web Services Region.</p> <p>This command doesn\'t apply to RDS Custom.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReplicateBackups.html"> Replicating Automated Backups to Another Amazon Web Services Region</a> in the <i>Amazon RDS User Guide.</i> </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SourceDBInstanceArn: z.string(),
        BackupRetentionPeriod: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        KmsKeyId: z.string().exactOptional(),
        PreSignedUrl: z.string().exactOptional(),
        Action: z.literal('StartDBInstanceAutomatedBackupsReplication'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionStartDBInstanceAutomatedBackupsReplication: oc
    .route({
      method: 'POST',
      path: '/#Action=StartDBInstanceAutomatedBackupsReplication',
      description:
        '<p>Enables replication of automated backups to a different Amazon Web Services Region.</p> <p>This command doesn\'t apply to RDS Custom.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReplicateBackups.html"> Replicating Automated Backups to Another Amazon Web Services Region</a> in the <i>Amazon RDS User Guide.</i> </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('StartDBInstanceAutomatedBackupsReplication'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionStartExportTask: oc
    .route({
      method: 'GET',
      path: '/#Action=StartExportTask',
      description:
        '<p>Starts an export of DB snapshot or DB cluster data to Amazon S3. The provided IAM role must have access to the S3 bucket.</p> <p>You can\'t export snapshot data from RDS Custom DB instances.</p> <p>You can\'t export cluster data from Multi-AZ DB clusters.</p> <p>For more information on exporting DB snapshot data, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ExportSnapshot.html">Exporting DB snapshot data to Amazon S3</a> in the <i>Amazon RDS User Guide</i> or <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-export-snapshot.html">Exporting DB cluster snapshot data to Amazon S3</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on exporting DB cluster data, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/export-cluster-data.html">Exporting DB cluster data to Amazon S3</a> in the <i>Amazon Aurora User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ExportTaskIdentifier: z.string(),
        SourceArn: z.string(),
        S3BucketName: z.string(),
        IamRoleArn: z.string(),
        KmsKeyId: z.string(),
        S3Prefix: z.string().exactOptional(),
        ExportOnly: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        Action: z.literal('StartExportTask'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionStartExportTask: oc
    .route({
      method: 'POST',
      path: '/#Action=StartExportTask',
      description:
        '<p>Starts an export of DB snapshot or DB cluster data to Amazon S3. The provided IAM role must have access to the S3 bucket.</p> <p>You can\'t export snapshot data from RDS Custom DB instances.</p> <p>You can\'t export cluster data from Multi-AZ DB clusters.</p> <p>For more information on exporting DB snapshot data, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ExportSnapshot.html">Exporting DB snapshot data to Amazon S3</a> in the <i>Amazon RDS User Guide</i> or <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-export-snapshot.html">Exporting DB cluster snapshot data to Amazon S3</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on exporting DB cluster data, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/export-cluster-data.html">Exporting DB cluster data to Amazon S3</a> in the <i>Amazon Aurora User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('StartExportTask'), Version: z.literal('2014-10-31') })),
  getActionStopActivityStream: oc
    .route({
      method: 'GET',
      path: '/#Action=StopActivityStream',
      description:
        '<p>Stops a database activity stream that was started using the Amazon Web Services console, the <code>start-activity-stream</code> CLI command, or the <code>StartActivityStream</code> action.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/DBActivityStreams.html"> Monitoring Amazon Aurora with Database Activity Streams</a> in the <i>Amazon Aurora User Guide</i> or <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/DBActivityStreams.html"> Monitoring Amazon RDS with Database Activity Streams</a> in the <i>Amazon RDS User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ResourceArn: z.string(),
        ApplyImmediately: z.stringbool().exactOptional(),
        Action: z.literal('StopActivityStream'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionStopActivityStream: oc
    .route({
      method: 'POST',
      path: '/#Action=StopActivityStream',
      description:
        '<p>Stops a database activity stream that was started using the Amazon Web Services console, the <code>start-activity-stream</code> CLI command, or the <code>StartActivityStream</code> action.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/DBActivityStreams.html"> Monitoring Amazon Aurora with Database Activity Streams</a> in the <i>Amazon Aurora User Guide</i> or <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/DBActivityStreams.html"> Monitoring Amazon RDS with Database Activity Streams</a> in the <i>Amazon RDS User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('StopActivityStream'), Version: z.literal('2014-10-31') })),
  getActionStopDBCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=StopDBCluster',
      description:
        '<p>Stops an Amazon Aurora DB cluster. When you stop a DB cluster, Aurora retains the DB cluster\'s metadata, including its endpoints and DB parameter groups. Aurora also retains the transaction logs so you can do a point-in-time restore if necessary.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-cluster-stop-start.html"> Stopping and Starting an Aurora Cluster</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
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
        '<p>Stops an Amazon Aurora DB cluster. When you stop a DB cluster, Aurora retains the DB cluster\'s metadata, including its endpoints and DB parameter groups. Aurora also retains the transaction logs so you can do a point-in-time restore if necessary.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/aurora-cluster-stop-start.html"> Stopping and Starting an Aurora Cluster</a> in the <i>Amazon Aurora User Guide</i>.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('StopDBCluster'), Version: z.literal('2014-10-31') })),
  getActionStopDBInstance: oc
    .route({
      method: 'GET',
      path: '/#Action=StopDBInstance',
      description:
        '<p>Stops an Amazon RDS DB instance. When you stop a DB instance, Amazon RDS retains the DB instance\'s metadata, including its endpoint, DB parameter group, and option group membership. Amazon RDS also retains the transaction logs so you can do a point-in-time restore if necessary.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_StopInstance.html"> Stopping an Amazon RDS DB Instance Temporarily</a> in the <i>Amazon RDS User Guide.</i> </p> <note> <p>This command doesn\'t apply to RDS Custom, Aurora MySQL, and Aurora PostgreSQL. For Aurora clusters, use <code>StopDBCluster</code> instead.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBInstanceIdentifier: z.string(),
        DBSnapshotIdentifier: z.string().exactOptional(),
        Action: z.literal('StopDBInstance'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionStopDBInstance: oc
    .route({
      method: 'POST',
      path: '/#Action=StopDBInstance',
      description:
        '<p>Stops an Amazon RDS DB instance. When you stop a DB instance, Amazon RDS retains the DB instance\'s metadata, including its endpoint, DB parameter group, and option group membership. Amazon RDS also retains the transaction logs so you can do a point-in-time restore if necessary.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_StopInstance.html"> Stopping an Amazon RDS DB Instance Temporarily</a> in the <i>Amazon RDS User Guide.</i> </p> <note> <p>This command doesn\'t apply to RDS Custom, Aurora MySQL, and Aurora PostgreSQL. For Aurora clusters, use <code>StopDBCluster</code> instead.</p> </note>',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('StopDBInstance'), Version: z.literal('2014-10-31') })),
  getActionStopDBInstanceAutomatedBackupsReplication: oc
    .route({
      method: 'GET',
      path: '/#Action=StopDBInstanceAutomatedBackupsReplication',
      description:
        '<p>Stops automated backup replication for a DB instance.</p> <p>This command doesn\'t apply to RDS Custom, Aurora MySQL, and Aurora PostgreSQL.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReplicateBackups.html"> Replicating Automated Backups to Another Amazon Web Services Region</a> in the <i>Amazon RDS User Guide.</i> </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SourceDBInstanceArn: z.string(),
        Action: z.literal('StopDBInstanceAutomatedBackupsReplication'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionStopDBInstanceAutomatedBackupsReplication: oc
    .route({
      method: 'POST',
      path: '/#Action=StopDBInstanceAutomatedBackupsReplication',
      description:
        '<p>Stops automated backup replication for a DB instance.</p> <p>This command doesn\'t apply to RDS Custom, Aurora MySQL, and Aurora PostgreSQL.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReplicateBackups.html"> Replicating Automated Backups to Another Amazon Web Services Region</a> in the <i>Amazon RDS User Guide.</i> </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('StopDBInstanceAutomatedBackupsReplication'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionSwitchoverBlueGreenDeployment: oc
    .route({
      method: 'GET',
      path: '/#Action=SwitchoverBlueGreenDeployment',
      description:
        '<p>Switches over a blue/green deployment.</p> <p>Before you switch over, production traffic is routed to the databases in the blue environment. After you switch over, production traffic is routed to the databases in the green environment.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon Aurora User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        BlueGreenDeploymentIdentifier: z
          .string()
          .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
          .min(1)
          .max(255),
        SwitchoverTimeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(30),
          )
          .exactOptional(),
        Action: z.literal('SwitchoverBlueGreenDeployment'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionSwitchoverBlueGreenDeployment: oc
    .route({
      method: 'POST',
      path: '/#Action=SwitchoverBlueGreenDeployment',
      description:
        '<p>Switches over a blue/green deployment.</p> <p>Before you switch over, production traffic is routed to the databases in the blue environment. After you switch over, production traffic is routed to the databases in the green environment.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon RDS User Guide</i> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/blue-green-deployments.html">Using Amazon RDS Blue/Green Deployments for database updates</a> in the <i>Amazon Aurora User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('SwitchoverBlueGreenDeployment'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  getActionSwitchoverReadReplica: oc
    .route({
      method: 'GET',
      path: '/#Action=SwitchoverReadReplica',
      description:
        'Switches over an Oracle standby database in an Oracle Data Guard environment, making it the new primary database. Issue this command in the Region that hosts the current standby database.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBInstanceIdentifier: z.string(),
        Action: z.literal('SwitchoverReadReplica'),
        Version: z.literal('2014-10-31'),
      }),
    ),
  postActionSwitchoverReadReplica: oc
    .route({
      method: 'POST',
      path: '/#Action=SwitchoverReadReplica',
      description:
        'Switches over an Oracle standby database in an Oracle Data Guard environment, making it the new primary database. Issue this command in the Region that hosts the current standby database.',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('SwitchoverReadReplica'), Version: z.literal('2014-10-31') }),
    ),
}
