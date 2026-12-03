import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  DeleteClusterSnapshotMessageSchema,
  NodeConfigurationOptionsFilterSchema,
  ParameterSchema,
  PauseClusterMessageSchema,
  ResizeClusterMessageSchema,
  ResumeClusterMessageSchema,
  ScheduledActionFilterSchema,
  SnapshotSortingEntitySchema,
  StringSchema,
  TagSchema,
} from './components'

export const contract = {
  getActionAcceptReservedNodeExchange: oc
    .route({
      method: 'GET',
      path: '/#Action=AcceptReservedNodeExchange',
      description:
        'Exchanges a DC1 Reserved Node for a DC2 Reserved Node with no changes to the configuration (term, payment type, or number of nodes) and no additional costs. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ReservedNodeId: z.string().max(2147483647),
        TargetReservedNodeOfferingId: z.string().max(2147483647),
        Action: z.literal('AcceptReservedNodeExchange'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionAcceptReservedNodeExchange: oc
    .route({
      method: 'POST',
      path: '/#Action=AcceptReservedNodeExchange',
      description:
        'Exchanges a DC1 Reserved Node for a DC2 Reserved Node with no changes to the configuration (term, payment type, or number of nodes) and no additional costs. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('AcceptReservedNodeExchange'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionAddPartner: oc
    .route({
      method: 'GET',
      path: '/#Action=AddPartner',
      description:
        'Adds a partner integration to a cluster. This operation authorizes a partner to push status updates for the specified database. To complete the integration, you also set up the integration on the partner website.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        AccountId: z
          .string()
          .regex(/^[0-9]+$/)
          .length(12),
        ClusterIdentifier: z
          .string()
          .regex(/^[a-zA-Z0-9\-]+$/)
          .max(63),
        DatabaseName: z
          .string()
          .regex(/^[\p{L}_][\p{L}\p{N}@$#_]+$/u)
          .max(127),
        PartnerName: z
          .string()
          .regex(/^[a-zA-Z0-9\-_]+$/)
          .max(255),
        Action: z.literal('AddPartner'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionAddPartner: oc
    .route({
      method: 'POST',
      path: '/#Action=AddPartner',
      description:
        'Adds a partner integration to a cluster. This operation authorizes a partner to push status updates for the specified database. To complete the integration, you also set up the integration on the partner website.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('AddPartner'), Version: z.literal('2012-12-01') })),
  getActionAssociateDataShareConsumer: oc
    .route({
      method: 'GET',
      path: '/#Action=AssociateDataShareConsumer',
      description:
        'From a datashare consumer account, associates a datashare with the account (AssociateEntireAccount) or the specified namespace (ConsumerArn). If you make this association, the consumer can consume the datashare.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DataShareArn: z.string().max(2147483647),
        AssociateEntireAccount: z.stringbool().exactOptional(),
        ConsumerArn: z.string().max(2147483647).exactOptional(),
        ConsumerRegion: z.string().max(2147483647).exactOptional(),
        Action: z.literal('AssociateDataShareConsumer'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionAssociateDataShareConsumer: oc
    .route({
      method: 'POST',
      path: '/#Action=AssociateDataShareConsumer',
      description:
        'From a datashare consumer account, associates a datashare with the account (AssociateEntireAccount) or the specified namespace (ConsumerArn). If you make this association, the consumer can consume the datashare.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('AssociateDataShareConsumer'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionAuthorizeClusterSecurityGroupIngress: oc
    .route({
      method: 'GET',
      path: '/#Action=AuthorizeClusterSecurityGroupIngress',
      description:
        '<p>Adds an inbound (ingress) rule to an Amazon Redshift security group. Depending on whether the application accessing your cluster is running on the Internet or an Amazon EC2 instance, you can authorize inbound access to either a Classless Interdomain Routing (CIDR)/Internet Protocol (IP) range or to an Amazon EC2 security group. You can add as many as 20 ingress rules to an Amazon Redshift security group.</p> <p>If you authorize access to an Amazon EC2 security group, specify <i>EC2SecurityGroupName</i> and <i>EC2SecurityGroupOwnerId</i>. The Amazon EC2 security group and Amazon Redshift cluster must be in the same Amazon Web Services Region. </p> <p>If you authorize access to a CIDR/IP address range, specify <i>CIDRIP</i>. For an overview of CIDR blocks, see the Wikipedia article on <a href="http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Classless Inter-Domain Routing</a>. </p> <p>You must also associate the security group with a cluster so that clients running on these IP addresses or the EC2 instance are authorized to connect to the cluster. For information about managing security groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-security-groups.html">Working with Security Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterSecurityGroupName: z.string().max(2147483647),
        CIDRIP: z.string().max(2147483647).exactOptional(),
        EC2SecurityGroupName: z.string().max(2147483647).exactOptional(),
        EC2SecurityGroupOwnerId: z.string().max(2147483647).exactOptional(),
        Action: z.literal('AuthorizeClusterSecurityGroupIngress'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionAuthorizeClusterSecurityGroupIngress: oc
    .route({
      method: 'POST',
      path: '/#Action=AuthorizeClusterSecurityGroupIngress',
      description:
        '<p>Adds an inbound (ingress) rule to an Amazon Redshift security group. Depending on whether the application accessing your cluster is running on the Internet or an Amazon EC2 instance, you can authorize inbound access to either a Classless Interdomain Routing (CIDR)/Internet Protocol (IP) range or to an Amazon EC2 security group. You can add as many as 20 ingress rules to an Amazon Redshift security group.</p> <p>If you authorize access to an Amazon EC2 security group, specify <i>EC2SecurityGroupName</i> and <i>EC2SecurityGroupOwnerId</i>. The Amazon EC2 security group and Amazon Redshift cluster must be in the same Amazon Web Services Region. </p> <p>If you authorize access to a CIDR/IP address range, specify <i>CIDRIP</i>. For an overview of CIDR blocks, see the Wikipedia article on <a href="http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Classless Inter-Domain Routing</a>. </p> <p>You must also associate the security group with a cluster so that clients running on these IP addresses or the EC2 instance are authorized to connect to the cluster. For information about managing security groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-security-groups.html">Working with Security Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('AuthorizeClusterSecurityGroupIngress'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionAuthorizeDataShare: oc
    .route({
      method: 'GET',
      path: '/#Action=AuthorizeDataShare',
      description:
        'From a data producer account, authorizes the sharing of a datashare with one or more consumer accounts or managing entities. To authorize a datashare for a data consumer, the producer account must have the correct access permissions.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DataShareArn: z.string().max(2147483647),
        ConsumerIdentifier: z.string().max(2147483647),
        Action: z.literal('AuthorizeDataShare'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionAuthorizeDataShare: oc
    .route({
      method: 'POST',
      path: '/#Action=AuthorizeDataShare',
      description:
        'From a data producer account, authorizes the sharing of a datashare with one or more consumer accounts or managing entities. To authorize a datashare for a data consumer, the producer account must have the correct access permissions.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('AuthorizeDataShare'), Version: z.literal('2012-12-01') })),
  getActionAuthorizeEndpointAccess: oc
    .route({
      method: 'GET',
      path: '/#Action=AuthorizeEndpointAccess',
      description: 'Grants access to a cluster.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647).exactOptional(),
        Account: z.string().max(2147483647),
        VpcIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('AuthorizeEndpointAccess'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionAuthorizeEndpointAccess: oc
    .route({
      method: 'POST',
      path: '/#Action=AuthorizeEndpointAccess',
      description: 'Grants access to a cluster.',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('AuthorizeEndpointAccess'), Version: z.literal('2012-12-01') }),
    ),
  getActionAuthorizeSnapshotAccess: oc
    .route({
      method: 'GET',
      path: '/#Action=AuthorizeSnapshotAccess',
      description:
        '<p>Authorizes the specified Amazon Web Services account to restore the specified snapshot.</p> <p> For more information about working with snapshots, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html">Amazon Redshift Snapshots</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SnapshotIdentifier: z.string().max(2147483647).exactOptional(),
        SnapshotArn: z.string().max(2147483647).exactOptional(),
        SnapshotClusterIdentifier: z.string().max(2147483647).exactOptional(),
        AccountWithRestoreAccess: z.string().max(2147483647),
        Action: z.literal('AuthorizeSnapshotAccess'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionAuthorizeSnapshotAccess: oc
    .route({
      method: 'POST',
      path: '/#Action=AuthorizeSnapshotAccess',
      description:
        '<p>Authorizes the specified Amazon Web Services account to restore the specified snapshot.</p> <p> For more information about working with snapshots, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html">Amazon Redshift Snapshots</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('AuthorizeSnapshotAccess'), Version: z.literal('2012-12-01') }),
    ),
  getActionBatchDeleteClusterSnapshots: oc
    .route({
      method: 'GET',
      path: '/#Action=BatchDeleteClusterSnapshots',
      description: 'Deletes a set of cluster snapshots.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Identifiers: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(DeleteClusterSnapshotMessageSchema, z.any())),
        ),
        Action: z.literal('BatchDeleteClusterSnapshots'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionBatchDeleteClusterSnapshots: oc
    .route({
      method: 'POST',
      path: '/#Action=BatchDeleteClusterSnapshots',
      description: 'Deletes a set of cluster snapshots.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('BatchDeleteClusterSnapshots'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionBatchModifyClusterSnapshots: oc
    .route({
      method: 'GET',
      path: '/#Action=BatchModifyClusterSnapshots',
      description: 'Modifies the settings for a set of cluster snapshots.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SnapshotIdentifierList: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        ),
        ManualSnapshotRetentionPeriod: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Force: z.stringbool().exactOptional(),
        Action: z.literal('BatchModifyClusterSnapshots'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionBatchModifyClusterSnapshots: oc
    .route({
      method: 'POST',
      path: '/#Action=BatchModifyClusterSnapshots',
      description: 'Modifies the settings for a set of cluster snapshots.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('BatchModifyClusterSnapshots'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionCancelResize: oc
    .route({
      method: 'GET',
      path: '/#Action=CancelResize',
      description: 'Cancels a resize operation for a cluster.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        Action: z.literal('CancelResize'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionCancelResize: oc
    .route({
      method: 'POST',
      path: '/#Action=CancelResize',
      description: 'Cancels a resize operation for a cluster.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('CancelResize'), Version: z.literal('2012-12-01') })),
  getActionCopyClusterSnapshot: oc
    .route({
      method: 'GET',
      path: '/#Action=CopyClusterSnapshot',
      description:
        '<p>Copies the specified automated cluster snapshot to a new manual cluster snapshot. The source must be an automated snapshot and it must be in the available state.</p> <p>When you delete a cluster, Amazon Redshift deletes any automated snapshots of the cluster. Also, when the retention period of the snapshot expires, Amazon Redshift automatically deletes it. If you want to keep an automated snapshot for a longer period, you can make a manual copy of the snapshot. Manual snapshots are retained until you delete them.</p> <p> For more information about working with snapshots, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html">Amazon Redshift Snapshots</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SourceSnapshotIdentifier: z.string().max(2147483647),
        SourceSnapshotClusterIdentifier: z.string().max(2147483647).exactOptional(),
        TargetSnapshotIdentifier: z.string().max(2147483647),
        ManualSnapshotRetentionPeriod: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Action: z.literal('CopyClusterSnapshot'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionCopyClusterSnapshot: oc
    .route({
      method: 'POST',
      path: '/#Action=CopyClusterSnapshot',
      description:
        '<p>Copies the specified automated cluster snapshot to a new manual cluster snapshot. The source must be an automated snapshot and it must be in the available state.</p> <p>When you delete a cluster, Amazon Redshift deletes any automated snapshots of the cluster. Also, when the retention period of the snapshot expires, Amazon Redshift automatically deletes it. If you want to keep an automated snapshot for a longer period, you can make a manual copy of the snapshot. Manual snapshots are retained until you delete them.</p> <p> For more information about working with snapshots, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html">Amazon Redshift Snapshots</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('CopyClusterSnapshot'), Version: z.literal('2012-12-01') }),
    ),
  getActionCreateAuthenticationProfile: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateAuthenticationProfile',
      description: 'Creates an authentication profile with the specified parameters.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        AuthenticationProfileName: z
          .string()
          .regex(/^[a-zA-Z0-9\-]+$/)
          .max(63),
        AuthenticationProfileContent: z.string().max(2147483647),
        Action: z.literal('CreateAuthenticationProfile'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionCreateAuthenticationProfile: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateAuthenticationProfile',
      description: 'Creates an authentication profile with the specified parameters.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('CreateAuthenticationProfile'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionCreateCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateCluster',
      description:
        '<p>Creates a new cluster with the specified parameters.</p> <p>To create a cluster in Virtual Private Cloud (VPC), you must provide a cluster subnet group name. The cluster subnet group identifies the subnets of your VPC that Amazon Redshift uses when creating the cluster. For more information about managing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html">Amazon Redshift Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DBName: z.string().max(2147483647).exactOptional(),
        ClusterIdentifier: z.string().max(2147483647),
        ClusterType: z.string().max(2147483647).exactOptional(),
        NodeType: z.string().max(2147483647),
        MasterUsername: z.string().max(2147483647),
        MasterUserPassword: z.string().max(2147483647),
        ClusterSecurityGroups: z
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
        ClusterSubnetGroupName: z.string().max(2147483647).exactOptional(),
        AvailabilityZone: z.string().max(2147483647).exactOptional(),
        PreferredMaintenanceWindow: z.string().max(2147483647).exactOptional(),
        ClusterParameterGroupName: z.string().max(2147483647).exactOptional(),
        AutomatedSnapshotRetentionPeriod: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ManualSnapshotRetentionPeriod: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Port: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ClusterVersion: z.string().max(2147483647).exactOptional(),
        AllowVersionUpgrade: z.stringbool().exactOptional(),
        NumberOfNodes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        PubliclyAccessible: z.stringbool().exactOptional(),
        Encrypted: z.stringbool().exactOptional(),
        HsmClientCertificateIdentifier: z.string().max(2147483647).exactOptional(),
        HsmConfigurationIdentifier: z.string().max(2147483647).exactOptional(),
        ElasticIp: z.string().max(2147483647).exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .exactOptional(),
        KmsKeyId: z.string().max(2147483647).exactOptional(),
        EnhancedVpcRouting: z.stringbool().exactOptional(),
        AdditionalInfo: z.string().max(2147483647).exactOptional(),
        IamRoles: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        MaintenanceTrackName: z.string().max(2147483647).exactOptional(),
        SnapshotScheduleIdentifier: z.string().max(2147483647).exactOptional(),
        AvailabilityZoneRelocation: z.stringbool().exactOptional(),
        AquaConfigurationStatus: z.enum(['enabled', 'disabled', 'auto']).exactOptional(),
        DefaultIamRoleArn: z.string().max(2147483647).exactOptional(),
        LoadSampleData: z.string().max(2147483647).exactOptional(),
        Action: z.literal('CreateCluster'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionCreateCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateCluster',
      description:
        '<p>Creates a new cluster with the specified parameters.</p> <p>To create a cluster in Virtual Private Cloud (VPC), you must provide a cluster subnet group name. The cluster subnet group identifies the subnets of your VPC that Amazon Redshift uses when creating the cluster. For more information about managing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html">Amazon Redshift Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('CreateCluster'), Version: z.literal('2012-12-01') })),
  getActionCreateClusterParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateClusterParameterGroup',
      description:
        '<p>Creates an Amazon Redshift parameter group.</p> <p>Creating parameter groups is independent of creating clusters. You can associate a cluster with a parameter group when you create the cluster. You can also associate an existing cluster with a parameter group after the cluster is created by using <a>ModifyCluster</a>. </p> <p>Parameters in the parameter group define specific behavior that applies to the databases you create on the cluster. For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ParameterGroupName: z.string().max(2147483647),
        ParameterGroupFamily: z.string().max(2147483647),
        Description: z.string().max(2147483647),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('CreateClusterParameterGroup'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionCreateClusterParameterGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateClusterParameterGroup',
      description:
        '<p>Creates an Amazon Redshift parameter group.</p> <p>Creating parameter groups is independent of creating clusters. You can associate a cluster with a parameter group when you create the cluster. You can also associate an existing cluster with a parameter group after the cluster is created by using <a>ModifyCluster</a>. </p> <p>Parameters in the parameter group define specific behavior that applies to the databases you create on the cluster. For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('CreateClusterParameterGroup'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionCreateClusterSecurityGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateClusterSecurityGroup',
      description:
        '<p>Creates a new Amazon Redshift security group. You use security groups to control access to non-VPC clusters.</p> <p> For information about managing security groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-security-groups.html">Amazon Redshift Cluster Security Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterSecurityGroupName: z.string().max(2147483647),
        Description: z.string().max(2147483647),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('CreateClusterSecurityGroup'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionCreateClusterSecurityGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateClusterSecurityGroup',
      description:
        '<p>Creates a new Amazon Redshift security group. You use security groups to control access to non-VPC clusters.</p> <p> For information about managing security groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-security-groups.html">Amazon Redshift Cluster Security Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('CreateClusterSecurityGroup'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionCreateClusterSnapshot: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateClusterSnapshot',
      description:
        '<p>Creates a manual snapshot of the specified cluster. The cluster must be in the <code>available</code> state. </p> <p> For more information about working with snapshots, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html">Amazon Redshift Snapshots</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SnapshotIdentifier: z.string().max(2147483647),
        ClusterIdentifier: z.string().max(2147483647),
        ManualSnapshotRetentionPeriod: z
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
        Action: z.literal('CreateClusterSnapshot'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionCreateClusterSnapshot: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateClusterSnapshot',
      description:
        '<p>Creates a manual snapshot of the specified cluster. The cluster must be in the <code>available</code> state. </p> <p> For more information about working with snapshots, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html">Amazon Redshift Snapshots</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('CreateClusterSnapshot'), Version: z.literal('2012-12-01') }),
    ),
  getActionCreateClusterSubnetGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateClusterSubnetGroup',
      description:
        '<p>Creates a new Amazon Redshift subnet group. You must provide a list of one or more subnets in your existing Amazon Virtual Private Cloud (Amazon VPC) when creating Amazon Redshift subnet group.</p> <p> For information about subnet groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-cluster-subnet-groups.html">Amazon Redshift Cluster Subnet Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterSubnetGroupName: z.string().max(2147483647),
        Description: z.string().max(2147483647),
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
        Action: z.literal('CreateClusterSubnetGroup'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionCreateClusterSubnetGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateClusterSubnetGroup',
      description:
        '<p>Creates a new Amazon Redshift subnet group. You must provide a list of one or more subnets in your existing Amazon Virtual Private Cloud (Amazon VPC) when creating Amazon Redshift subnet group.</p> <p> For information about subnet groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-cluster-subnet-groups.html">Amazon Redshift Cluster Subnet Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('CreateClusterSubnetGroup'), Version: z.literal('2012-12-01') }),
    ),
  getActionCreateEndpointAccess: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateEndpointAccess',
      description: 'Creates a Redshift-managed VPC endpoint.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647).exactOptional(),
        ResourceOwner: z.string().max(2147483647).exactOptional(),
        EndpointName: z.string().max(2147483647),
        SubnetGroupName: z.string().max(2147483647),
        VpcSecurityGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('CreateEndpointAccess'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionCreateEndpointAccess: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateEndpointAccess',
      description: 'Creates a Redshift-managed VPC endpoint.',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('CreateEndpointAccess'), Version: z.literal('2012-12-01') }),
    ),
  getActionCreateEventSubscription: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateEventSubscription',
      description:
        '<p>Creates an Amazon Redshift event notification subscription. This action requires an ARN (Amazon Resource Name) of an Amazon SNS topic created by either the Amazon Redshift console, the Amazon SNS console, or the Amazon SNS API. To obtain an ARN with Amazon SNS, you must create a topic in Amazon SNS and subscribe to the topic. The ARN is displayed in the SNS console.</p> <p>You can specify the source type, and lists of Amazon Redshift source IDs, event categories, and event severities. Notifications will be sent for all events you want that match those criteria. For example, you can specify source type = cluster, source ID = my-cluster-1 and mycluster2, event categories = Availability, Backup, and severity = ERROR. The subscription will only send notifications for those ERROR events in the Availability and Backup categories for the specified clusters.</p> <p>If you specify both the source type and source IDs, such as source type = cluster and source identifier = my-cluster-1, notifications will be sent for all the cluster events for my-cluster-1. If you specify a source type but do not specify a source identifier, you will receive notice of the events for the objects of that type in your Amazon Web Services account. If you do not specify either the SourceType nor the SourceIdentifier, you will be notified of events generated from all Amazon Redshift sources belonging to your Amazon Web Services account. You must specify a source type if you specify a source ID.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SubscriptionName: z.string().max(2147483647),
        SnsTopicArn: z.string().max(2147483647),
        SourceType: z.string().max(2147483647).exactOptional(),
        SourceIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        EventCategories: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Severity: z.string().max(2147483647).exactOptional(),
        Enabled: z.stringbool().exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('CreateEventSubscription'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionCreateEventSubscription: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateEventSubscription',
      description:
        '<p>Creates an Amazon Redshift event notification subscription. This action requires an ARN (Amazon Resource Name) of an Amazon SNS topic created by either the Amazon Redshift console, the Amazon SNS console, or the Amazon SNS API. To obtain an ARN with Amazon SNS, you must create a topic in Amazon SNS and subscribe to the topic. The ARN is displayed in the SNS console.</p> <p>You can specify the source type, and lists of Amazon Redshift source IDs, event categories, and event severities. Notifications will be sent for all events you want that match those criteria. For example, you can specify source type = cluster, source ID = my-cluster-1 and mycluster2, event categories = Availability, Backup, and severity = ERROR. The subscription will only send notifications for those ERROR events in the Availability and Backup categories for the specified clusters.</p> <p>If you specify both the source type and source IDs, such as source type = cluster and source identifier = my-cluster-1, notifications will be sent for all the cluster events for my-cluster-1. If you specify a source type but do not specify a source identifier, you will receive notice of the events for the objects of that type in your Amazon Web Services account. If you do not specify either the SourceType nor the SourceIdentifier, you will be notified of events generated from all Amazon Redshift sources belonging to your Amazon Web Services account. You must specify a source type if you specify a source ID.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('CreateEventSubscription'), Version: z.literal('2012-12-01') }),
    ),
  getActionCreateHsmClientCertificate: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateHsmClientCertificate',
      description:
        '<p>Creates an HSM client certificate that an Amazon Redshift cluster will use to connect to the client\'s HSM in order to store and retrieve the keys used to encrypt the cluster databases.</p> <p>The command returns a public key, which you must store in the HSM. In addition to creating the HSM certificate, you must create an Amazon Redshift HSM configuration that provides a cluster the information needed to store and use encryption keys in the HSM. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-db-encryption.html#working-with-HSM">Hardware Security Modules</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        HsmClientCertificateIdentifier: z.string().max(2147483647),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('CreateHsmClientCertificate'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionCreateHsmClientCertificate: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateHsmClientCertificate',
      description:
        '<p>Creates an HSM client certificate that an Amazon Redshift cluster will use to connect to the client\'s HSM in order to store and retrieve the keys used to encrypt the cluster databases.</p> <p>The command returns a public key, which you must store in the HSM. In addition to creating the HSM certificate, you must create an Amazon Redshift HSM configuration that provides a cluster the information needed to store and use encryption keys in the HSM. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-db-encryption.html#working-with-HSM">Hardware Security Modules</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('CreateHsmClientCertificate'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionCreateHsmConfiguration: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateHsmConfiguration',
      description:
        '<p>Creates an HSM configuration that contains the information required by an Amazon Redshift cluster to store and use database encryption keys in a Hardware Security Module (HSM). After creating the HSM configuration, you can specify it as a parameter when creating a cluster. The cluster will then store its encryption keys in the HSM.</p> <p>In addition to creating an HSM configuration, you must also create an HSM client certificate. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-HSM.html">Hardware Security Modules</a> in the Amazon Redshift Cluster Management Guide.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        HsmConfigurationIdentifier: z.string().max(2147483647),
        Description: z.string().max(2147483647),
        HsmIpAddress: z.string().max(2147483647),
        HsmPartitionName: z.string().max(2147483647),
        HsmPartitionPassword: z.string().max(2147483647),
        HsmServerPublicCertificate: z.string().max(2147483647),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('CreateHsmConfiguration'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionCreateHsmConfiguration: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateHsmConfiguration',
      description:
        '<p>Creates an HSM configuration that contains the information required by an Amazon Redshift cluster to store and use database encryption keys in a Hardware Security Module (HSM). After creating the HSM configuration, you can specify it as a parameter when creating a cluster. The cluster will then store its encryption keys in the HSM.</p> <p>In addition to creating an HSM configuration, you must also create an HSM client certificate. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-HSM.html">Hardware Security Modules</a> in the Amazon Redshift Cluster Management Guide.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('CreateHsmConfiguration'), Version: z.literal('2012-12-01') }),
    ),
  getActionCreateScheduledAction: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateScheduledAction',
      description:
        'Creates a scheduled action. A scheduled action contains a schedule and an Amazon Redshift API action. For example, you can create a schedule of when to run the <code>ResizeCluster</code> API operation. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ScheduledActionName: z.string().max(2147483647),
        TargetAction: z
          .object({
            ResizeCluster: z
              .intersection(
                ResizeClusterMessageSchema,
                z
                  .any()
                  .meta({
                    description: 'An action that runs a <code>ResizeCluster</code> API operation. ',
                  }),
              )
              .exactOptional(),
            PauseCluster: z
              .intersection(
                PauseClusterMessageSchema,
                z
                  .any()
                  .meta({
                    description: 'An action that runs a <code>PauseCluster</code> API operation. ',
                  }),
              )
              .exactOptional(),
            ResumeCluster: z
              .intersection(
                ResumeClusterMessageSchema,
                z
                  .any()
                  .meta({
                    description: 'An action that runs a <code>ResumeCluster</code> API operation. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The action type that specifies an Amazon Redshift API operation that is supported by the Amazon Redshift scheduler. ',
          }),
        Schedule: z.string().max(2147483647),
        IamRole: z.string().max(2147483647),
        ScheduledActionDescription: z.string().max(2147483647).exactOptional(),
        StartTime: z.iso.datetime({ offset: true }).exactOptional(),
        EndTime: z.iso.datetime({ offset: true }).exactOptional(),
        Enable: z.stringbool().exactOptional(),
        Action: z.literal('CreateScheduledAction'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionCreateScheduledAction: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateScheduledAction',
      description:
        'Creates a scheduled action. A scheduled action contains a schedule and an Amazon Redshift API action. For example, you can create a schedule of when to run the <code>ResizeCluster</code> API operation. ',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('CreateScheduledAction'), Version: z.literal('2012-12-01') }),
    ),
  getActionCreateSnapshotCopyGrant: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateSnapshotCopyGrant',
      description:
        '<p>Creates a snapshot copy grant that permits Amazon Redshift to use an encrypted symmetric key from Key Management Service (KMS) to encrypt copied snapshots in a destination region.</p> <p> For more information about managing snapshot copy grants, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-db-encryption.html">Amazon Redshift Database Encryption</a> in the <i>Amazon Redshift Cluster Management Guide</i>. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SnapshotCopyGrantName: z.string().max(2147483647),
        KmsKeyId: z.string().max(2147483647).exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('CreateSnapshotCopyGrant'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionCreateSnapshotCopyGrant: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateSnapshotCopyGrant',
      description:
        '<p>Creates a snapshot copy grant that permits Amazon Redshift to use an encrypted symmetric key from Key Management Service (KMS) to encrypt copied snapshots in a destination region.</p> <p> For more information about managing snapshot copy grants, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-db-encryption.html">Amazon Redshift Database Encryption</a> in the <i>Amazon Redshift Cluster Management Guide</i>. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('CreateSnapshotCopyGrant'), Version: z.literal('2012-12-01') }),
    ),
  getActionCreateSnapshotSchedule: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateSnapshotSchedule',
      description:
        'Create a snapshot schedule that can be associated to a cluster and which overrides the default system backup schedule. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ScheduleDefinitions: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        ScheduleIdentifier: z.string().max(2147483647).exactOptional(),
        ScheduleDescription: z.string().max(2147483647).exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        NextInvocations: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Action: z.literal('CreateSnapshotSchedule'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionCreateSnapshotSchedule: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateSnapshotSchedule',
      description:
        'Create a snapshot schedule that can be associated to a cluster and which overrides the default system backup schedule. ',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('CreateSnapshotSchedule'), Version: z.literal('2012-12-01') }),
    ),
  getActionCreateTags: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateTags',
      description:
        '<p>Adds tags to a cluster.</p> <p>A resource can have up to 50 tags. If you try to create more than 50 tags for a resource, you will receive an error and the attempt will fail.</p> <p>If you specify a key that already exists for the resource, the value for that key will be updated with the new value.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ResourceName: z.string().max(2147483647),
        Tags: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSchema, z.any())),
        ),
        Action: z.literal('CreateTags'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionCreateTags: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateTags',
      description:
        '<p>Adds tags to a cluster.</p> <p>A resource can have up to 50 tags. If you try to create more than 50 tags for a resource, you will receive an error and the attempt will fail.</p> <p>If you specify a key that already exists for the resource, the value for that key will be updated with the new value.</p>',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('CreateTags'), Version: z.literal('2012-12-01') })),
  getActionCreateUsageLimit: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateUsageLimit',
      description:
        'Creates a usage limit for a specified Amazon Redshift feature on a cluster. The usage limit is identified by the returned usage limit identifier.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        FeatureType: z.enum(['spectrum', 'concurrency-scaling', 'cross-region-datasharing']),
        LimitType: z.enum(['time', 'data-scanned']),
        Amount: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        Period: z.enum(['daily', 'weekly', 'monthly']).exactOptional(),
        BreachAction: z.enum(['log', 'emit-metric', 'disable']).exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(TagSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('CreateUsageLimit'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionCreateUsageLimit: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateUsageLimit',
      description:
        'Creates a usage limit for a specified Amazon Redshift feature on a cluster. The usage limit is identified by the returned usage limit identifier.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('CreateUsageLimit'), Version: z.literal('2012-12-01') })),
  getActionDeauthorizeDataShare: oc
    .route({
      method: 'GET',
      path: '/#Action=DeauthorizeDataShare',
      description:
        'From a datashare producer account, removes authorization from the specified datashare. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DataShareArn: z.string().max(2147483647),
        ConsumerIdentifier: z.string().max(2147483647),
        Action: z.literal('DeauthorizeDataShare'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDeauthorizeDataShare: oc
    .route({
      method: 'POST',
      path: '/#Action=DeauthorizeDataShare',
      description:
        'From a datashare producer account, removes authorization from the specified datashare. ',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('DeauthorizeDataShare'), Version: z.literal('2012-12-01') }),
    ),
  getActionDeleteAuthenticationProfile: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteAuthenticationProfile',
      description: 'Deletes an authentication profile.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        AuthenticationProfileName: z
          .string()
          .regex(/^[a-zA-Z0-9\-]+$/)
          .max(63),
        Action: z.literal('DeleteAuthenticationProfile'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDeleteAuthenticationProfile: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteAuthenticationProfile',
      description: 'Deletes an authentication profile.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('DeleteAuthenticationProfile'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionDeleteCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteCluster',
      description:
        '<p>Deletes a previously provisioned cluster without its final snapshot being created. A successful response from the web service indicates that the request was received correctly. Use <a>DescribeClusters</a> to monitor the status of the deletion. The delete operation cannot be canceled or reverted once submitted. For more information about managing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html">Amazon Redshift Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p> <p>If you want to shut down the cluster and retain it for future use, set <i>SkipFinalClusterSnapshot</i> to <code>false</code> and specify a name for <i>FinalClusterSnapshotIdentifier</i>. You can later restore this snapshot to resume using the cluster. If a final cluster snapshot is requested, the status of the cluster will be "final-snapshot" while the snapshot is being taken, then it\'s "deleting" once Amazon Redshift begins deleting the cluster. </p> <p> For more information about managing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html">Amazon Redshift Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        SkipFinalClusterSnapshot: z.stringbool().exactOptional(),
        FinalClusterSnapshotIdentifier: z.string().max(2147483647).exactOptional(),
        FinalClusterSnapshotRetentionPeriod: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Action: z.literal('DeleteCluster'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDeleteCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteCluster',
      description:
        '<p>Deletes a previously provisioned cluster without its final snapshot being created. A successful response from the web service indicates that the request was received correctly. Use <a>DescribeClusters</a> to monitor the status of the deletion. The delete operation cannot be canceled or reverted once submitted. For more information about managing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html">Amazon Redshift Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p> <p>If you want to shut down the cluster and retain it for future use, set <i>SkipFinalClusterSnapshot</i> to <code>false</code> and specify a name for <i>FinalClusterSnapshotIdentifier</i>. You can later restore this snapshot to resume using the cluster. If a final cluster snapshot is requested, the status of the cluster will be "final-snapshot" while the snapshot is being taken, then it\'s "deleting" once Amazon Redshift begins deleting the cluster. </p> <p> For more information about managing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html">Amazon Redshift Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('DeleteCluster'), Version: z.literal('2012-12-01') })),
  getActionDeleteClusterParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteClusterParameterGroup',
      description:
        '<p>Deletes a specified Amazon Redshift parameter group.</p> <note> <p>You cannot delete a parameter group if it is associated with a cluster.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ParameterGroupName: z.string().max(2147483647),
        Action: z.literal('DeleteClusterParameterGroup'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDeleteClusterParameterGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteClusterParameterGroup',
      description:
        '<p>Deletes a specified Amazon Redshift parameter group.</p> <note> <p>You cannot delete a parameter group if it is associated with a cluster.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('DeleteClusterParameterGroup'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionDeleteClusterSecurityGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteClusterSecurityGroup',
      description:
        '<p>Deletes an Amazon Redshift security group.</p> <note> <p>You cannot delete a security group that is associated with any clusters. You cannot delete the default security group.</p> </note> <p> For information about managing security groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-security-groups.html">Amazon Redshift Cluster Security Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterSecurityGroupName: z.string().max(2147483647),
        Action: z.literal('DeleteClusterSecurityGroup'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDeleteClusterSecurityGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteClusterSecurityGroup',
      description:
        '<p>Deletes an Amazon Redshift security group.</p> <note> <p>You cannot delete a security group that is associated with any clusters. You cannot delete the default security group.</p> </note> <p> For information about managing security groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-security-groups.html">Amazon Redshift Cluster Security Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('DeleteClusterSecurityGroup'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionDeleteClusterSnapshot: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteClusterSnapshot',
      description:
        '<p>Deletes the specified manual snapshot. The snapshot must be in the <code>available</code> state, with no other users authorized to access the snapshot. </p> <p>Unlike automated snapshots, manual snapshots are retained even after you delete your cluster. Amazon Redshift does not delete your manual snapshots. You must delete manual snapshot explicitly to avoid getting charged. If other accounts are authorized to access the snapshot, you must revoke all of the authorizations before you can delete the snapshot.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SnapshotIdentifier: z.string().max(2147483647),
        SnapshotClusterIdentifier: z.string().max(2147483647).exactOptional(),
        Action: z.literal('DeleteClusterSnapshot'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDeleteClusterSnapshot: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteClusterSnapshot',
      description:
        '<p>Deletes the specified manual snapshot. The snapshot must be in the <code>available</code> state, with no other users authorized to access the snapshot. </p> <p>Unlike automated snapshots, manual snapshots are retained even after you delete your cluster. Amazon Redshift does not delete your manual snapshots. You must delete manual snapshot explicitly to avoid getting charged. If other accounts are authorized to access the snapshot, you must revoke all of the authorizations before you can delete the snapshot.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('DeleteClusterSnapshot'), Version: z.literal('2012-12-01') }),
    ),
  getActionDeleteClusterSubnetGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteClusterSubnetGroup',
      description: 'Deletes the specified cluster subnet group.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterSubnetGroupName: z.string().max(2147483647),
        Action: z.literal('DeleteClusterSubnetGroup'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDeleteClusterSubnetGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteClusterSubnetGroup',
      description: 'Deletes the specified cluster subnet group.',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('DeleteClusterSubnetGroup'), Version: z.literal('2012-12-01') }),
    ),
  getActionDeleteEndpointAccess: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteEndpointAccess',
      description: 'Deletes a Redshift-managed VPC endpoint.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        EndpointName: z.string().max(2147483647),
        Action: z.literal('DeleteEndpointAccess'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDeleteEndpointAccess: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteEndpointAccess',
      description: 'Deletes a Redshift-managed VPC endpoint.',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('DeleteEndpointAccess'), Version: z.literal('2012-12-01') }),
    ),
  getActionDeleteEventSubscription: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteEventSubscription',
      description: 'Deletes an Amazon Redshift event notification subscription.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SubscriptionName: z.string().max(2147483647),
        Action: z.literal('DeleteEventSubscription'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDeleteEventSubscription: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteEventSubscription',
      description: 'Deletes an Amazon Redshift event notification subscription.',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('DeleteEventSubscription'), Version: z.literal('2012-12-01') }),
    ),
  getActionDeleteHsmClientCertificate: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteHsmClientCertificate',
      description: 'Deletes the specified HSM client certificate.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        HsmClientCertificateIdentifier: z.string().max(2147483647),
        Action: z.literal('DeleteHsmClientCertificate'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDeleteHsmClientCertificate: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteHsmClientCertificate',
      description: 'Deletes the specified HSM client certificate.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('DeleteHsmClientCertificate'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionDeleteHsmConfiguration: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteHsmConfiguration',
      description: 'Deletes the specified Amazon Redshift HSM configuration.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        HsmConfigurationIdentifier: z.string().max(2147483647),
        Action: z.literal('DeleteHsmConfiguration'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDeleteHsmConfiguration: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteHsmConfiguration',
      description: 'Deletes the specified Amazon Redshift HSM configuration.',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('DeleteHsmConfiguration'), Version: z.literal('2012-12-01') }),
    ),
  getActionDeletePartner: oc
    .route({
      method: 'GET',
      path: '/#Action=DeletePartner',
      description:
        "Deletes a partner integration from a cluster. Data can still flow to the cluster until the integration is deleted at the partner's website.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        AccountId: z
          .string()
          .regex(/^[0-9]+$/)
          .length(12),
        ClusterIdentifier: z
          .string()
          .regex(/^[a-zA-Z0-9\-]+$/)
          .max(63),
        DatabaseName: z
          .string()
          .regex(/^[\p{L}_][\p{L}\p{N}@$#_]+$/u)
          .max(127),
        PartnerName: z
          .string()
          .regex(/^[a-zA-Z0-9\-_]+$/)
          .max(255),
        Action: z.literal('DeletePartner'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDeletePartner: oc
    .route({
      method: 'POST',
      path: '/#Action=DeletePartner',
      description:
        "Deletes a partner integration from a cluster. Data can still flow to the cluster until the integration is deleted at the partner's website.",
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('DeletePartner'), Version: z.literal('2012-12-01') })),
  getActionDeleteScheduledAction: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteScheduledAction',
      description: 'Deletes a scheduled action. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ScheduledActionName: z.string().max(2147483647),
        Action: z.literal('DeleteScheduledAction'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDeleteScheduledAction: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteScheduledAction',
      description: 'Deletes a scheduled action. ',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('DeleteScheduledAction'), Version: z.literal('2012-12-01') }),
    ),
  getActionDeleteSnapshotCopyGrant: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteSnapshotCopyGrant',
      description: 'Deletes the specified snapshot copy grant.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SnapshotCopyGrantName: z.string().max(2147483647),
        Action: z.literal('DeleteSnapshotCopyGrant'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDeleteSnapshotCopyGrant: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteSnapshotCopyGrant',
      description: 'Deletes the specified snapshot copy grant.',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('DeleteSnapshotCopyGrant'), Version: z.literal('2012-12-01') }),
    ),
  getActionDeleteSnapshotSchedule: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteSnapshotSchedule',
      description: 'Deletes a snapshot schedule.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ScheduleIdentifier: z.string().max(2147483647),
        Action: z.literal('DeleteSnapshotSchedule'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDeleteSnapshotSchedule: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteSnapshotSchedule',
      description: 'Deletes a snapshot schedule.',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('DeleteSnapshotSchedule'), Version: z.literal('2012-12-01') }),
    ),
  getActionDeleteTags: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteTags',
      description:
        'Deletes tags from a resource. You must provide the ARN of the resource from which you want to delete the tag or tags.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ResourceName: z.string().max(2147483647),
        TagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        ),
        Action: z.literal('DeleteTags'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDeleteTags: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteTags',
      description:
        'Deletes tags from a resource. You must provide the ARN of the resource from which you want to delete the tag or tags.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('DeleteTags'), Version: z.literal('2012-12-01') })),
  getActionDeleteUsageLimit: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteUsageLimit',
      description: 'Deletes a usage limit from a cluster.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        UsageLimitId: z.string().max(2147483647),
        Action: z.literal('DeleteUsageLimit'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDeleteUsageLimit: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteUsageLimit',
      description: 'Deletes a usage limit from a cluster.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('DeleteUsageLimit'), Version: z.literal('2012-12-01') })),
  getActionDescribeAccountAttributes: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeAccountAttributes',
      description: 'Returns a list of attributes attached to an account',
      successDescription: 'Success',
    })
    .input(
      z.object({
        AttributeNames: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('DescribeAccountAttributes'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDescribeAccountAttributes: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeAccountAttributes',
      description: 'Returns a list of attributes attached to an account',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('DescribeAccountAttributes'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionDescribeAuthenticationProfiles: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeAuthenticationProfiles',
      description: 'Describes an authentication profile.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        AuthenticationProfileName: z
          .string()
          .regex(/^[a-zA-Z0-9\-]+$/)
          .max(63)
          .exactOptional(),
        Action: z.literal('DescribeAuthenticationProfiles'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDescribeAuthenticationProfiles: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeAuthenticationProfiles',
      description: 'Describes an authentication profile.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('DescribeAuthenticationProfiles'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionDescribeClusterDbRevisions: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeClusterDbRevisions',
      description: 'Returns an array of <code>ClusterDbRevision</code> objects.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647).exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        Action: z.literal('DescribeClusterDbRevisions'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDescribeClusterDbRevisions: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeClusterDbRevisions',
      description: 'Returns an array of <code>ClusterDbRevision</code> objects.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeClusterDbRevisions'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionDescribeClusterParameterGroups: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeClusterParameterGroups',
      description:
        '<p>Returns a list of Amazon Redshift parameter groups, including parameter groups you created and the default parameter group. For each parameter group, the response includes the parameter group name, description, and parameter group family name. You can optionally specify a name to retrieve the description of a specific parameter group.</p> <p> For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p> <p>If you specify both tag keys and tag values in the same request, Amazon Redshift returns all parameter groups that match any combination of the specified keys and values. For example, if you have <code>owner</code> and <code>environment</code> for tag keys, and <code>admin</code> and <code>test</code> for tag values, all parameter groups that have any combination of those values are returned.</p> <p>If both tag keys and values are omitted from the request, parameter groups are returned regardless of whether they have tag keys or values associated with them.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ParameterGroupName: z.string().max(2147483647).exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        TagKeys: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        TagValues: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('DescribeClusterParameterGroups'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDescribeClusterParameterGroups: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeClusterParameterGroups',
      description:
        '<p>Returns a list of Amazon Redshift parameter groups, including parameter groups you created and the default parameter group. For each parameter group, the response includes the parameter group name, description, and parameter group family name. You can optionally specify a name to retrieve the description of a specific parameter group.</p> <p> For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p> <p>If you specify both tag keys and tag values in the same request, Amazon Redshift returns all parameter groups that match any combination of the specified keys and values. For example, if you have <code>owner</code> and <code>environment</code> for tag keys, and <code>admin</code> and <code>test</code> for tag values, all parameter groups that have any combination of those values are returned.</p> <p>If both tag keys and values are omitted from the request, parameter groups are returned regardless of whether they have tag keys or values associated with them.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeClusterParameterGroups'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionDescribeClusterParameters: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeClusterParameters',
      description:
        '<p>Returns a detailed list of parameters contained within the specified Amazon Redshift parameter group. For each parameter the response includes information such as parameter name, description, data type, value, whether the parameter value is modifiable, and so on.</p> <p>You can specify <i>source</i> filter to retrieve parameters of only specific type. For example, to retrieve parameters that were modified by a user action such as from <a>ModifyClusterParameterGroup</a>, you can specify <i>source</i> equal to <i>user</i>.</p> <p> For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ParameterGroupName: z.string().max(2147483647),
        Source: z.string().max(2147483647).exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        Action: z.literal('DescribeClusterParameters'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDescribeClusterParameters: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeClusterParameters',
      description:
        '<p>Returns a detailed list of parameters contained within the specified Amazon Redshift parameter group. For each parameter the response includes information such as parameter name, description, data type, value, whether the parameter value is modifiable, and so on.</p> <p>You can specify <i>source</i> filter to retrieve parameters of only specific type. For example, to retrieve parameters that were modified by a user action such as from <a>ModifyClusterParameterGroup</a>, you can specify <i>source</i> equal to <i>user</i>.</p> <p> For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeClusterParameters'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionDescribeClusterSecurityGroups: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeClusterSecurityGroups',
      description:
        '<p>Returns information about Amazon Redshift security groups. If the name of a security group is specified, the response will contain only information about only that security group.</p> <p> For information about managing security groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-security-groups.html">Amazon Redshift Cluster Security Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p> <p>If you specify both tag keys and tag values in the same request, Amazon Redshift returns all security groups that match any combination of the specified keys and values. For example, if you have <code>owner</code> and <code>environment</code> for tag keys, and <code>admin</code> and <code>test</code> for tag values, all security groups that have any combination of those values are returned.</p> <p>If both tag keys and values are omitted from the request, security groups are returned regardless of whether they have tag keys or values associated with them.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterSecurityGroupName: z.string().max(2147483647).exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        TagKeys: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        TagValues: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('DescribeClusterSecurityGroups'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDescribeClusterSecurityGroups: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeClusterSecurityGroups',
      description:
        '<p>Returns information about Amazon Redshift security groups. If the name of a security group is specified, the response will contain only information about only that security group.</p> <p> For information about managing security groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-security-groups.html">Amazon Redshift Cluster Security Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p> <p>If you specify both tag keys and tag values in the same request, Amazon Redshift returns all security groups that match any combination of the specified keys and values. For example, if you have <code>owner</code> and <code>environment</code> for tag keys, and <code>admin</code> and <code>test</code> for tag values, all security groups that have any combination of those values are returned.</p> <p>If both tag keys and values are omitted from the request, security groups are returned regardless of whether they have tag keys or values associated with them.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeClusterSecurityGroups'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionDescribeClusterSnapshots: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeClusterSnapshots',
      description:
        '<p>Returns one or more snapshot objects, which contain metadata about your cluster snapshots. By default, this operation returns information about all snapshots of all clusters that are owned by your Amazon Web Services account. No information is returned for snapshots owned by inactive Amazon Web Services accounts.</p> <p>If you specify both tag keys and tag values in the same request, Amazon Redshift returns all snapshots that match any combination of the specified keys and values. For example, if you have <code>owner</code> and <code>environment</code> for tag keys, and <code>admin</code> and <code>test</code> for tag values, all snapshots that have any combination of those values are returned. Only snapshots that you own are returned in the response; shared snapshots are not returned with the tag key and tag value request parameters.</p> <p>If both tag keys and values are omitted from the request, snapshots are returned regardless of whether they have tag keys or values associated with them.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647).exactOptional(),
        SnapshotIdentifier: z.string().max(2147483647).exactOptional(),
        SnapshotArn: z.string().max(2147483647).exactOptional(),
        SnapshotType: z.string().max(2147483647).exactOptional(),
        StartTime: z.iso.datetime({ offset: true }).exactOptional(),
        EndTime: z.iso.datetime({ offset: true }).exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        OwnerAccount: z.string().max(2147483647).exactOptional(),
        TagKeys: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        TagValues: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        ClusterExists: z.stringbool().exactOptional(),
        SortingEntities: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(SnapshotSortingEntitySchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('DescribeClusterSnapshots'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDescribeClusterSnapshots: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeClusterSnapshots',
      description:
        '<p>Returns one or more snapshot objects, which contain metadata about your cluster snapshots. By default, this operation returns information about all snapshots of all clusters that are owned by your Amazon Web Services account. No information is returned for snapshots owned by inactive Amazon Web Services accounts.</p> <p>If you specify both tag keys and tag values in the same request, Amazon Redshift returns all snapshots that match any combination of the specified keys and values. For example, if you have <code>owner</code> and <code>environment</code> for tag keys, and <code>admin</code> and <code>test</code> for tag values, all snapshots that have any combination of those values are returned. Only snapshots that you own are returned in the response; shared snapshots are not returned with the tag key and tag value request parameters.</p> <p>If both tag keys and values are omitted from the request, snapshots are returned regardless of whether they have tag keys or values associated with them.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeClusterSnapshots'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionDescribeClusterSubnetGroups: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeClusterSubnetGroups',
      description:
        '<p>Returns one or more cluster subnet group objects, which contain metadata about your cluster subnet groups. By default, this operation returns information about all cluster subnet groups that are defined in your Amazon Web Services account.</p> <p>If you specify both tag keys and tag values in the same request, Amazon Redshift returns all subnet groups that match any combination of the specified keys and values. For example, if you have <code>owner</code> and <code>environment</code> for tag keys, and <code>admin</code> and <code>test</code> for tag values, all subnet groups that have any combination of those values are returned.</p> <p>If both tag keys and values are omitted from the request, subnet groups are returned regardless of whether they have tag keys or values associated with them.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterSubnetGroupName: z.string().max(2147483647).exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        TagKeys: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        TagValues: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('DescribeClusterSubnetGroups'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDescribeClusterSubnetGroups: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeClusterSubnetGroups',
      description:
        '<p>Returns one or more cluster subnet group objects, which contain metadata about your cluster subnet groups. By default, this operation returns information about all cluster subnet groups that are defined in your Amazon Web Services account.</p> <p>If you specify both tag keys and tag values in the same request, Amazon Redshift returns all subnet groups that match any combination of the specified keys and values. For example, if you have <code>owner</code> and <code>environment</code> for tag keys, and <code>admin</code> and <code>test</code> for tag values, all subnet groups that have any combination of those values are returned.</p> <p>If both tag keys and values are omitted from the request, subnet groups are returned regardless of whether they have tag keys or values associated with them.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeClusterSubnetGroups'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionDescribeClusterTracks: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeClusterTracks',
      description: 'Returns a list of all the available maintenance tracks.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaintenanceTrackName: z.string().max(2147483647).exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        Action: z.literal('DescribeClusterTracks'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDescribeClusterTracks: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeClusterTracks',
      description: 'Returns a list of all the available maintenance tracks.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeClusterTracks'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionDescribeClusterVersions: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeClusterVersions',
      description:
        'Returns descriptions of the available Amazon Redshift cluster versions. You can call this operation even before creating any clusters to learn more about the Amazon Redshift versions. For more information about managing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html">Amazon Redshift Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterVersion: z.string().max(2147483647).exactOptional(),
        ClusterParameterGroupFamily: z.string().max(2147483647).exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        Action: z.literal('DescribeClusterVersions'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDescribeClusterVersions: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeClusterVersions',
      description:
        'Returns descriptions of the available Amazon Redshift cluster versions. You can call this operation even before creating any clusters to learn more about the Amazon Redshift versions. For more information about managing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html">Amazon Redshift Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeClusterVersions'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionDescribeClusters: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeClusters',
      description:
        '<p>Returns properties of provisioned clusters including general cluster properties, cluster database properties, maintenance and backup properties, and security and access properties. This operation supports pagination. For more information about managing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html">Amazon Redshift Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p> <p>If you specify both tag keys and tag values in the same request, Amazon Redshift returns all clusters that match any combination of the specified keys and values. For example, if you have <code>owner</code> and <code>environment</code> for tag keys, and <code>admin</code> and <code>test</code> for tag values, all clusters that have any combination of those values are returned.</p> <p>If both tag keys and values are omitted from the request, clusters are returned regardless of whether they have tag keys or values associated with them.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647).exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        TagKeys: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        TagValues: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('DescribeClusters'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDescribeClusters: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeClusters',
      description:
        '<p>Returns properties of provisioned clusters including general cluster properties, cluster database properties, maintenance and backup properties, and security and access properties. This operation supports pagination. For more information about managing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html">Amazon Redshift Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p> <p>If you specify both tag keys and tag values in the same request, Amazon Redshift returns all clusters that match any combination of the specified keys and values. For example, if you have <code>owner</code> and <code>environment</code> for tag keys, and <code>admin</code> and <code>test</code> for tag values, all clusters that have any combination of those values are returned.</p> <p>If both tag keys and values are omitted from the request, clusters are returned regardless of whether they have tag keys or values associated with them.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeClusters'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionDescribeDataShares: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDataShares',
      description:
        'Shows the status of any inbound or outbound datashares available in the specified account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DataShareArn: z.string().max(2147483647).exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        Action: z.literal('DescribeDataShares'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDescribeDataShares: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeDataShares',
      description:
        'Shows the status of any inbound or outbound datashares available in the specified account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeDataShares'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionDescribeDataSharesForConsumer: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDataSharesForConsumer',
      description:
        'Returns a list of datashares where the account identifier being called is a consumer account identifier.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ConsumerArn: z.string().max(2147483647).exactOptional(),
        Status: z.enum(['ACTIVE', 'AVAILABLE']).exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        Action: z.literal('DescribeDataSharesForConsumer'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDescribeDataSharesForConsumer: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeDataSharesForConsumer',
      description:
        'Returns a list of datashares where the account identifier being called is a consumer account identifier.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeDataSharesForConsumer'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionDescribeDataSharesForProducer: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDataSharesForProducer',
      description:
        'Returns a list of datashares when the account identifier being called is a producer account identifier.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ProducerArn: z.string().max(2147483647).exactOptional(),
        Status: z
          .enum(['ACTIVE', 'AUTHORIZED', 'PENDING_AUTHORIZATION', 'DEAUTHORIZED', 'REJECTED'])
          .exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        Action: z.literal('DescribeDataSharesForProducer'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDescribeDataSharesForProducer: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeDataSharesForProducer',
      description:
        'Returns a list of datashares when the account identifier being called is a producer account identifier.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeDataSharesForProducer'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionDescribeDefaultClusterParameters: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeDefaultClusterParameters',
      description:
        '<p>Returns a list of parameter settings for the specified parameter group family.</p> <p> For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ParameterGroupFamily: z.string().max(2147483647),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        Action: z.literal('DescribeDefaultClusterParameters'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDescribeDefaultClusterParameters: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeDefaultClusterParameters',
      description:
        '<p>Returns a list of parameter settings for the specified parameter group family.</p> <p> For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeDefaultClusterParameters'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionDescribeEndpointAccess: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeEndpointAccess',
      description: 'Describes a Redshift-managed VPC endpoint.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647).exactOptional(),
        ResourceOwner: z.string().max(2147483647).exactOptional(),
        EndpointName: z.string().max(2147483647).exactOptional(),
        VpcId: z.string().max(2147483647).exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        Action: z.literal('DescribeEndpointAccess'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDescribeEndpointAccess: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeEndpointAccess',
      description: 'Describes a Redshift-managed VPC endpoint.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeEndpointAccess'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionDescribeEndpointAuthorization: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeEndpointAuthorization',
      description: 'Describes an endpoint authorization.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647).exactOptional(),
        Account: z.string().max(2147483647).exactOptional(),
        Grantee: z.stringbool().exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        Action: z.literal('DescribeEndpointAuthorization'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDescribeEndpointAuthorization: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeEndpointAuthorization',
      description: 'Describes an endpoint authorization.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeEndpointAuthorization'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionDescribeEventCategories: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeEventCategories',
      description:
        'Displays a list of event categories for all event source types, or for a specified source type. For a list of the event categories and source types, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-event-notifications.html">Amazon Redshift Event Notifications</a>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SourceType: z.string().max(2147483647).exactOptional(),
        Action: z.literal('DescribeEventCategories'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDescribeEventCategories: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeEventCategories',
      description:
        'Displays a list of event categories for all event source types, or for a specified source type. For a list of the event categories and source types, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-event-notifications.html">Amazon Redshift Event Notifications</a>.',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('DescribeEventCategories'), Version: z.literal('2012-12-01') }),
    ),
  getActionDescribeEventSubscriptions: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeEventSubscriptions',
      description:
        '<p>Lists descriptions of all the Amazon Redshift event notification subscriptions for a customer account. If you specify a subscription name, lists the description for that subscription.</p> <p>If you specify both tag keys and tag values in the same request, Amazon Redshift returns all event notification subscriptions that match any combination of the specified keys and values. For example, if you have <code>owner</code> and <code>environment</code> for tag keys, and <code>admin</code> and <code>test</code> for tag values, all subscriptions that have any combination of those values are returned.</p> <p>If both tag keys and values are omitted from the request, subscriptions are returned regardless of whether they have tag keys or values associated with them.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SubscriptionName: z.string().max(2147483647).exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        TagKeys: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        TagValues: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('DescribeEventSubscriptions'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDescribeEventSubscriptions: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeEventSubscriptions',
      description:
        '<p>Lists descriptions of all the Amazon Redshift event notification subscriptions for a customer account. If you specify a subscription name, lists the description for that subscription.</p> <p>If you specify both tag keys and tag values in the same request, Amazon Redshift returns all event notification subscriptions that match any combination of the specified keys and values. For example, if you have <code>owner</code> and <code>environment</code> for tag keys, and <code>admin</code> and <code>test</code> for tag values, all subscriptions that have any combination of those values are returned.</p> <p>If both tag keys and values are omitted from the request, subscriptions are returned regardless of whether they have tag keys or values associated with them.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeEventSubscriptions'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionDescribeEvents: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeEvents',
      description:
        'Returns events related to clusters, security groups, snapshots, and parameter groups for the past 14 days. Events specific to a particular cluster, security group, snapshot or parameter group can be obtained by providing the name as a parameter. By default, the past hour of events are returned.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SourceIdentifier: z.string().max(2147483647).exactOptional(),
        SourceType: z
          .enum([
            'cluster',
            'cluster-parameter-group',
            'cluster-security-group',
            'cluster-snapshot',
            'scheduled-action',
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
        Marker: z.string().max(2147483647).exactOptional(),
        Action: z.literal('DescribeEvents'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDescribeEvents: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeEvents',
      description:
        'Returns events related to clusters, security groups, snapshots, and parameter groups for the past 14 days. Events specific to a particular cluster, security group, snapshot or parameter group can be obtained by providing the name as a parameter. By default, the past hour of events are returned.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeEvents'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionDescribeHsmClientCertificates: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeHsmClientCertificates',
      description:
        '<p>Returns information about the specified HSM client certificate. If no certificate ID is specified, returns information about all the HSM certificates owned by your Amazon Web Services account.</p> <p>If you specify both tag keys and tag values in the same request, Amazon Redshift returns all HSM client certificates that match any combination of the specified keys and values. For example, if you have <code>owner</code> and <code>environment</code> for tag keys, and <code>admin</code> and <code>test</code> for tag values, all HSM client certificates that have any combination of those values are returned.</p> <p>If both tag keys and values are omitted from the request, HSM client certificates are returned regardless of whether they have tag keys or values associated with them.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        HsmClientCertificateIdentifier: z.string().max(2147483647).exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        TagKeys: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        TagValues: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('DescribeHsmClientCertificates'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDescribeHsmClientCertificates: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeHsmClientCertificates',
      description:
        '<p>Returns information about the specified HSM client certificate. If no certificate ID is specified, returns information about all the HSM certificates owned by your Amazon Web Services account.</p> <p>If you specify both tag keys and tag values in the same request, Amazon Redshift returns all HSM client certificates that match any combination of the specified keys and values. For example, if you have <code>owner</code> and <code>environment</code> for tag keys, and <code>admin</code> and <code>test</code> for tag values, all HSM client certificates that have any combination of those values are returned.</p> <p>If both tag keys and values are omitted from the request, HSM client certificates are returned regardless of whether they have tag keys or values associated with them.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeHsmClientCertificates'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionDescribeHsmConfigurations: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeHsmConfigurations',
      description:
        '<p>Returns information about the specified Amazon Redshift HSM configuration. If no configuration ID is specified, returns information about all the HSM configurations owned by your Amazon Web Services account.</p> <p>If you specify both tag keys and tag values in the same request, Amazon Redshift returns all HSM connections that match any combination of the specified keys and values. For example, if you have <code>owner</code> and <code>environment</code> for tag keys, and <code>admin</code> and <code>test</code> for tag values, all HSM connections that have any combination of those values are returned.</p> <p>If both tag keys and values are omitted from the request, HSM connections are returned regardless of whether they have tag keys or values associated with them.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        HsmConfigurationIdentifier: z.string().max(2147483647).exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        TagKeys: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        TagValues: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('DescribeHsmConfigurations'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDescribeHsmConfigurations: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeHsmConfigurations',
      description:
        '<p>Returns information about the specified Amazon Redshift HSM configuration. If no configuration ID is specified, returns information about all the HSM configurations owned by your Amazon Web Services account.</p> <p>If you specify both tag keys and tag values in the same request, Amazon Redshift returns all HSM connections that match any combination of the specified keys and values. For example, if you have <code>owner</code> and <code>environment</code> for tag keys, and <code>admin</code> and <code>test</code> for tag values, all HSM connections that have any combination of those values are returned.</p> <p>If both tag keys and values are omitted from the request, HSM connections are returned regardless of whether they have tag keys or values associated with them.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeHsmConfigurations'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionDescribeLoggingStatus: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeLoggingStatus',
      description:
        'Describes whether information, such as queries and connection attempts, is being logged for the specified Amazon Redshift cluster.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        Action: z.literal('DescribeLoggingStatus'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDescribeLoggingStatus: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeLoggingStatus',
      description:
        'Describes whether information, such as queries and connection attempts, is being logged for the specified Amazon Redshift cluster.',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('DescribeLoggingStatus'), Version: z.literal('2012-12-01') }),
    ),
  getActionDescribeNodeConfigurationOptions: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeNodeConfigurationOptions',
      description:
        'Returns properties of possible node configurations such as node type, number of nodes, and disk usage for the specified action type.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ActionType: z.enum(['restore-cluster', 'recommend-node-config', 'resize-cluster']),
        ClusterIdentifier: z.string().max(2147483647).exactOptional(),
        SnapshotIdentifier: z.string().max(2147483647).exactOptional(),
        SnapshotArn: z.string().max(2147483647).exactOptional(),
        OwnerAccount: z.string().max(2147483647).exactOptional(),
        Filter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(NodeConfigurationOptionsFilterSchema, z.any())),
          )
          .exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Action: z.literal('DescribeNodeConfigurationOptions'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDescribeNodeConfigurationOptions: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeNodeConfigurationOptions',
      description:
        'Returns properties of possible node configurations such as node type, number of nodes, and disk usage for the specified action type.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeNodeConfigurationOptions'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionDescribeOrderableClusterOptions: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeOrderableClusterOptions',
      description:
        'Returns a list of orderable cluster options. Before you create a new cluster you can use this operation to find what options are available, such as the EC2 Availability Zones (AZ) in the specific Amazon Web Services Region that you can specify, and the node types you can request. The node types differ by available storage, memory, CPU and price. With the cost involved you might want to obtain a list of cluster options in the specific region and specify values when creating a cluster. For more information about managing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html">Amazon Redshift Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterVersion: z.string().max(2147483647).exactOptional(),
        NodeType: z.string().max(2147483647).exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        Action: z.literal('DescribeOrderableClusterOptions'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDescribeOrderableClusterOptions: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeOrderableClusterOptions',
      description:
        'Returns a list of orderable cluster options. Before you create a new cluster you can use this operation to find what options are available, such as the EC2 Availability Zones (AZ) in the specific Amazon Web Services Region that you can specify, and the node types you can request. The node types differ by available storage, memory, CPU and price. With the cost involved you might want to obtain a list of cluster options in the specific region and specify values when creating a cluster. For more information about managing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html">Amazon Redshift Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeOrderableClusterOptions'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionDescribePartners: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribePartners',
      description: 'Returns information about the partner integrations defined for a cluster.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        AccountId: z
          .string()
          .regex(/^[0-9]+$/)
          .length(12),
        ClusterIdentifier: z
          .string()
          .regex(/^[a-zA-Z0-9\-]+$/)
          .max(63),
        DatabaseName: z
          .string()
          .regex(/^[\p{L}_][\p{L}\p{N}@$#_]+$/u)
          .max(127)
          .exactOptional(),
        PartnerName: z
          .string()
          .regex(/^[a-zA-Z0-9\-_]+$/)
          .max(255)
          .exactOptional(),
        Action: z.literal('DescribePartners'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDescribePartners: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribePartners',
      description: 'Returns information about the partner integrations defined for a cluster.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('DescribePartners'), Version: z.literal('2012-12-01') })),
  getActionDescribeReservedNodeExchangeStatus: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeReservedNodeExchangeStatus',
      description:
        'Returns exchange status details and associated metadata for a reserved-node exchange. Statuses include such values as in progress and requested.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ReservedNodeId: z.string().max(2147483647).exactOptional(),
        ReservedNodeExchangeRequestId: z.string().max(2147483647).exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        Action: z.literal('DescribeReservedNodeExchangeStatus'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDescribeReservedNodeExchangeStatus: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeReservedNodeExchangeStatus',
      description:
        'Returns exchange status details and associated metadata for a reserved-node exchange. Statuses include such values as in progress and requested.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeReservedNodeExchangeStatus'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionDescribeReservedNodeOfferings: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeReservedNodeOfferings',
      description:
        '<p>Returns a list of the available reserved node offerings by Amazon Redshift with their descriptions including the node type, the fixed and recurring costs of reserving the node and duration the node will be reserved for you. These descriptions help you determine which reserve node offering you want to purchase. You then use the unique offering ID in you call to <a>PurchaseReservedNodeOffering</a> to reserve one or more nodes for your Amazon Redshift cluster. </p> <p> For more information about reserved node offerings, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/purchase-reserved-node-instance.html">Purchasing Reserved Nodes</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ReservedNodeOfferingId: z.string().max(2147483647).exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        Action: z.literal('DescribeReservedNodeOfferings'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDescribeReservedNodeOfferings: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeReservedNodeOfferings',
      description:
        '<p>Returns a list of the available reserved node offerings by Amazon Redshift with their descriptions including the node type, the fixed and recurring costs of reserving the node and duration the node will be reserved for you. These descriptions help you determine which reserve node offering you want to purchase. You then use the unique offering ID in you call to <a>PurchaseReservedNodeOffering</a> to reserve one or more nodes for your Amazon Redshift cluster. </p> <p> For more information about reserved node offerings, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/purchase-reserved-node-instance.html">Purchasing Reserved Nodes</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeReservedNodeOfferings'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionDescribeReservedNodes: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeReservedNodes',
      description: 'Returns the descriptions of the reserved nodes.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ReservedNodeId: z.string().max(2147483647).exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        Action: z.literal('DescribeReservedNodes'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDescribeReservedNodes: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeReservedNodes',
      description: 'Returns the descriptions of the reserved nodes.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeReservedNodes'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionDescribeResize: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeResize',
      description:
        '<p>Returns information about the last resize operation for the specified cluster. If no resize operation has ever been initiated for the specified cluster, a <code>HTTP 404</code> error is returned. If a resize operation was initiated and completed, the status of the resize remains as <code>SUCCEEDED</code> until the next resize. </p> <p>A resize operation can be requested using <a>ModifyCluster</a> and specifying a different number or type of nodes for the cluster. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        Action: z.literal('DescribeResize'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDescribeResize: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeResize',
      description:
        '<p>Returns information about the last resize operation for the specified cluster. If no resize operation has ever been initiated for the specified cluster, a <code>HTTP 404</code> error is returned. If a resize operation was initiated and completed, the status of the resize remains as <code>SUCCEEDED</code> until the next resize. </p> <p>A resize operation can be requested using <a>ModifyCluster</a> and specifying a different number or type of nodes for the cluster. </p>',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('DescribeResize'), Version: z.literal('2012-12-01') })),
  getActionDescribeScheduledActions: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeScheduledActions',
      description: 'Describes properties of scheduled actions. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ScheduledActionName: z.string().max(2147483647).exactOptional(),
        TargetActionType: z
          .enum(['ResizeCluster', 'PauseCluster', 'ResumeCluster'])
          .exactOptional(),
        StartTime: z.iso.datetime({ offset: true }).exactOptional(),
        EndTime: z.iso.datetime({ offset: true }).exactOptional(),
        Active: z.stringbool().exactOptional(),
        Filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(ScheduledActionFilterSchema, z.any())),
          )
          .exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Action: z.literal('DescribeScheduledActions'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDescribeScheduledActions: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeScheduledActions',
      description: 'Describes properties of scheduled actions. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeScheduledActions'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionDescribeSnapshotCopyGrants: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeSnapshotCopyGrants',
      description:
        '<p>Returns a list of snapshot copy grants owned by the Amazon Web Services account in the destination region.</p> <p> For more information about managing snapshot copy grants, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-db-encryption.html">Amazon Redshift Database Encryption</a> in the <i>Amazon Redshift Cluster Management Guide</i>. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SnapshotCopyGrantName: z.string().max(2147483647).exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        TagKeys: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        TagValues: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('DescribeSnapshotCopyGrants'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDescribeSnapshotCopyGrants: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeSnapshotCopyGrants',
      description:
        '<p>Returns a list of snapshot copy grants owned by the Amazon Web Services account in the destination region.</p> <p> For more information about managing snapshot copy grants, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-db-encryption.html">Amazon Redshift Database Encryption</a> in the <i>Amazon Redshift Cluster Management Guide</i>. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeSnapshotCopyGrants'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionDescribeSnapshotSchedules: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeSnapshotSchedules',
      description: 'Returns a list of snapshot schedules. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647).exactOptional(),
        ScheduleIdentifier: z.string().max(2147483647).exactOptional(),
        TagKeys: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        TagValues: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Action: z.literal('DescribeSnapshotSchedules'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDescribeSnapshotSchedules: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeSnapshotSchedules',
      description: 'Returns a list of snapshot schedules. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeSnapshotSchedules'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionDescribeStorage: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeStorage',
      description: 'Returns account level backups storage size and provisional storage.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('DescribeStorage'), Version: z.literal('2012-12-01') })),
  postActionDescribeStorage: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeStorage',
      description: 'Returns account level backups storage size and provisional storage.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('DescribeStorage'), Version: z.literal('2012-12-01') })),
  getActionDescribeTableRestoreStatus: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeTableRestoreStatus',
      description:
        "Lists the status of one or more table restore requests made using the <a>RestoreTableFromClusterSnapshot</a> API action. If you don't specify a value for the <code>TableRestoreRequestId</code> parameter, then <code>DescribeTableRestoreStatus</code> returns the status of all table restore requests ordered by the date and time of the request in ascending order. Otherwise <code>DescribeTableRestoreStatus</code> returns the status of the table specified by <code>TableRestoreRequestId</code>.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647).exactOptional(),
        TableRestoreRequestId: z.string().max(2147483647).exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        Action: z.literal('DescribeTableRestoreStatus'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDescribeTableRestoreStatus: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeTableRestoreStatus',
      description:
        "Lists the status of one or more table restore requests made using the <a>RestoreTableFromClusterSnapshot</a> API action. If you don't specify a value for the <code>TableRestoreRequestId</code> parameter, then <code>DescribeTableRestoreStatus</code> returns the status of all table restore requests ordered by the date and time of the request in ascending order. Otherwise <code>DescribeTableRestoreStatus</code> returns the status of the table specified by <code>TableRestoreRequestId</code>.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeTableRestoreStatus'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionDescribeTags: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeTags',
      description:
        '<p>Returns a list of tags. You can return tags from a specific resource by specifying an ARN, or you can return all tags for a given type of resource, such as clusters, snapshots, and so on.</p> <p>The following are limitations for <code>DescribeTags</code>: </p> <ul> <li> <p>You cannot specify an ARN and a resource-type value together in the same request.</p> </li> <li> <p>You cannot use the <code>MaxRecords</code> and <code>Marker</code> parameters together with the ARN parameter.</p> </li> <li> <p>The <code>MaxRecords</code> parameter can be a range from 10 to 50 results to return in a request.</p> </li> </ul> <p>If you specify both tag keys and tag values in the same request, Amazon Redshift returns all resources that match any combination of the specified keys and values. For example, if you have <code>owner</code> and <code>environment</code> for tag keys, and <code>admin</code> and <code>test</code> for tag values, all resources that have any combination of those values are returned.</p> <p>If both tag keys and values are omitted from the request, resources are returned regardless of whether they have tag keys or values associated with them.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ResourceName: z.string().max(2147483647).exactOptional(),
        ResourceType: z.string().max(2147483647).exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        TagKeys: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        TagValues: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('DescribeTags'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDescribeTags: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeTags',
      description:
        '<p>Returns a list of tags. You can return tags from a specific resource by specifying an ARN, or you can return all tags for a given type of resource, such as clusters, snapshots, and so on.</p> <p>The following are limitations for <code>DescribeTags</code>: </p> <ul> <li> <p>You cannot specify an ARN and a resource-type value together in the same request.</p> </li> <li> <p>You cannot use the <code>MaxRecords</code> and <code>Marker</code> parameters together with the ARN parameter.</p> </li> <li> <p>The <code>MaxRecords</code> parameter can be a range from 10 to 50 results to return in a request.</p> </li> </ul> <p>If you specify both tag keys and tag values in the same request, Amazon Redshift returns all resources that match any combination of the specified keys and values. For example, if you have <code>owner</code> and <code>environment</code> for tag keys, and <code>admin</code> and <code>test</code> for tag values, all resources that have any combination of those values are returned.</p> <p>If both tag keys and values are omitted from the request, resources are returned regardless of whether they have tag keys or values associated with them.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeTags'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionDescribeUsageLimits: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeUsageLimits',
      description:
        '<p>Shows usage limits on a cluster. Results are filtered based on the combination of input usage limit identifier, cluster identifier, and feature type parameters:</p> <ul> <li> <p>If usage limit identifier, cluster identifier, and feature type are not provided, then all usage limit objects for the current account in the current region are returned.</p> </li> <li> <p>If usage limit identifier is provided, then the corresponding usage limit object is returned.</p> </li> <li> <p>If cluster identifier is provided, then all usage limit objects for the specified cluster are returned.</p> </li> <li> <p>If cluster identifier and feature type are provided, then all usage limit objects for the combination of cluster and feature are returned.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        UsageLimitId: z.string().max(2147483647).exactOptional(),
        ClusterIdentifier: z.string().max(2147483647).exactOptional(),
        FeatureType: z
          .enum(['spectrum', 'concurrency-scaling', 'cross-region-datasharing'])
          .exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        TagKeys: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        TagValues: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('DescribeUsageLimits'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDescribeUsageLimits: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeUsageLimits',
      description:
        '<p>Shows usage limits on a cluster. Results are filtered based on the combination of input usage limit identifier, cluster identifier, and feature type parameters:</p> <ul> <li> <p>If usage limit identifier, cluster identifier, and feature type are not provided, then all usage limit objects for the current account in the current region are returned.</p> </li> <li> <p>If usage limit identifier is provided, then the corresponding usage limit object is returned.</p> </li> <li> <p>If cluster identifier is provided, then all usage limit objects for the specified cluster are returned.</p> </li> <li> <p>If cluster identifier and feature type are provided, then all usage limit objects for the combination of cluster and feature are returned.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeUsageLimits'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionDisableLogging: oc
    .route({
      method: 'GET',
      path: '/#Action=DisableLogging',
      description:
        'Stops logging information, such as queries and connection attempts, for the specified Amazon Redshift cluster.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        Action: z.literal('DisableLogging'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDisableLogging: oc
    .route({
      method: 'POST',
      path: '/#Action=DisableLogging',
      description:
        'Stops logging information, such as queries and connection attempts, for the specified Amazon Redshift cluster.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('DisableLogging'), Version: z.literal('2012-12-01') })),
  getActionDisableSnapshotCopy: oc
    .route({
      method: 'GET',
      path: '/#Action=DisableSnapshotCopy',
      description:
        '<p>Disables the automatic copying of snapshots from one region to another region for a specified cluster.</p> <p>If your cluster and its snapshots are encrypted using an encrypted symmetric key from Key Management Service, use <a>DeleteSnapshotCopyGrant</a> to delete the grant that grants Amazon Redshift permission to the key in the destination region. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        Action: z.literal('DisableSnapshotCopy'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDisableSnapshotCopy: oc
    .route({
      method: 'POST',
      path: '/#Action=DisableSnapshotCopy',
      description:
        '<p>Disables the automatic copying of snapshots from one region to another region for a specified cluster.</p> <p>If your cluster and its snapshots are encrypted using an encrypted symmetric key from Key Management Service, use <a>DeleteSnapshotCopyGrant</a> to delete the grant that grants Amazon Redshift permission to the key in the destination region. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('DisableSnapshotCopy'), Version: z.literal('2012-12-01') }),
    ),
  getActionDisassociateDataShareConsumer: oc
    .route({
      method: 'GET',
      path: '/#Action=DisassociateDataShareConsumer',
      description:
        'From a datashare consumer account, remove association for the specified datashare. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DataShareArn: z.string().max(2147483647),
        DisassociateEntireAccount: z.stringbool().exactOptional(),
        ConsumerArn: z.string().max(2147483647).exactOptional(),
        ConsumerRegion: z.string().max(2147483647).exactOptional(),
        Action: z.literal('DisassociateDataShareConsumer'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionDisassociateDataShareConsumer: oc
    .route({
      method: 'POST',
      path: '/#Action=DisassociateDataShareConsumer',
      description:
        'From a datashare consumer account, remove association for the specified datashare. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('DisassociateDataShareConsumer'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionEnableLogging: oc
    .route({
      method: 'GET',
      path: '/#Action=EnableLogging',
      description:
        'Starts logging information, such as queries and connection attempts, for the specified Amazon Redshift cluster.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        BucketName: z.string().max(2147483647).exactOptional(),
        S3KeyPrefix: z.string().max(2147483647).exactOptional(),
        LogDestinationType: z.enum(['s3', 'cloudwatch']).exactOptional(),
        LogExports: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(StringSchema),
          )
          .exactOptional(),
        Action: z.literal('EnableLogging'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionEnableLogging: oc
    .route({
      method: 'POST',
      path: '/#Action=EnableLogging',
      description:
        'Starts logging information, such as queries and connection attempts, for the specified Amazon Redshift cluster.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('EnableLogging'), Version: z.literal('2012-12-01') })),
  getActionEnableSnapshotCopy: oc
    .route({
      method: 'GET',
      path: '/#Action=EnableSnapshotCopy',
      description:
        'Enables the automatic copy of snapshots from one region to another region for a specified cluster.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        DestinationRegion: z.string().max(2147483647),
        RetentionPeriod: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        SnapshotCopyGrantName: z.string().max(2147483647).exactOptional(),
        ManualSnapshotRetentionPeriod: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Action: z.literal('EnableSnapshotCopy'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionEnableSnapshotCopy: oc
    .route({
      method: 'POST',
      path: '/#Action=EnableSnapshotCopy',
      description:
        'Enables the automatic copy of snapshots from one region to another region for a specified cluster.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('EnableSnapshotCopy'), Version: z.literal('2012-12-01') })),
  getActionGetClusterCredentials: oc
    .route({
      method: 'GET',
      path: '/#Action=GetClusterCredentials',
      description:
        '<p>Returns a database user name and temporary password with temporary authorization to log on to an Amazon Redshift database. The action returns the database user name prefixed with <code>IAM:</code> if <code>AutoCreate</code> is <code>False</code> or <code>IAMA:</code> if <code>AutoCreate</code> is <code>True</code>. You can optionally specify one or more database user groups that the user will join at log on. By default, the temporary credentials expire in 900 seconds. You can optionally specify a duration between 900 seconds (15 minutes) and 3600 seconds (60 minutes). For more information, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/generating-user-credentials.html">Using IAM Authentication to Generate Database User Credentials</a> in the Amazon Redshift Cluster Management Guide.</p> <p>The Identity and Access Management (IAM) user or role that runs GetClusterCredentials must have an IAM policy attached that allows access to all necessary actions and resources. For more information about permissions, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/redshift-iam-access-control-identity-based.html#redshift-policy-resources.getclustercredentials-resources">Resource Policies for GetClusterCredentials</a> in the Amazon Redshift Cluster Management Guide.</p> <p>If the <code>DbGroups</code> parameter is specified, the IAM policy must allow the <code>redshift:JoinGroup</code> action with access to the listed <code>dbgroups</code>. </p> <p>In addition, if the <code>AutoCreate</code> parameter is set to <code>True</code>, then the policy must include the <code>redshift:CreateClusterUser</code> permission.</p> <p>If the <code>DbName</code> parameter is specified, the IAM policy must allow access to the resource <code>dbname</code> for the specified database name. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DbUser: z.string().max(2147483647),
        DbName: z.string().max(2147483647).exactOptional(),
        ClusterIdentifier: z.string().max(2147483647),
        DurationSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        AutoCreate: z.stringbool().exactOptional(),
        DbGroups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('GetClusterCredentials'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionGetClusterCredentials: oc
    .route({
      method: 'POST',
      path: '/#Action=GetClusterCredentials',
      description:
        '<p>Returns a database user name and temporary password with temporary authorization to log on to an Amazon Redshift database. The action returns the database user name prefixed with <code>IAM:</code> if <code>AutoCreate</code> is <code>False</code> or <code>IAMA:</code> if <code>AutoCreate</code> is <code>True</code>. You can optionally specify one or more database user groups that the user will join at log on. By default, the temporary credentials expire in 900 seconds. You can optionally specify a duration between 900 seconds (15 minutes) and 3600 seconds (60 minutes). For more information, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/generating-user-credentials.html">Using IAM Authentication to Generate Database User Credentials</a> in the Amazon Redshift Cluster Management Guide.</p> <p>The Identity and Access Management (IAM) user or role that runs GetClusterCredentials must have an IAM policy attached that allows access to all necessary actions and resources. For more information about permissions, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/redshift-iam-access-control-identity-based.html#redshift-policy-resources.getclustercredentials-resources">Resource Policies for GetClusterCredentials</a> in the Amazon Redshift Cluster Management Guide.</p> <p>If the <code>DbGroups</code> parameter is specified, the IAM policy must allow the <code>redshift:JoinGroup</code> action with access to the listed <code>dbgroups</code>. </p> <p>In addition, if the <code>AutoCreate</code> parameter is set to <code>True</code>, then the policy must include the <code>redshift:CreateClusterUser</code> permission.</p> <p>If the <code>DbName</code> parameter is specified, the IAM policy must allow access to the resource <code>dbname</code> for the specified database name. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('GetClusterCredentials'), Version: z.literal('2012-12-01') }),
    ),
  getActionGetClusterCredentialsWithIAM: oc
    .route({
      method: 'GET',
      path: '/#Action=GetClusterCredentialsWithIAM',
      description:
        '<p>Returns a database user name and temporary password with temporary authorization to log in to an Amazon Redshift database. The database user is mapped 1:1 to the source Identity and Access Management (IAM) identity. For more information about IAM identities, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id.html">IAM Identities (users, user groups, and roles)</a> in the Amazon Web Services Identity and Access Management User Guide.</p> <p>The Identity and Access Management (IAM) identity that runs this operation must have an IAM policy attached that allows access to all necessary actions and resources. For more information about permissions, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/redshift-iam-access-control-identity-based.html">Using identity-based policies (IAM policies)</a> in the Amazon Redshift Cluster Management Guide. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DbName: z.string().max(2147483647).exactOptional(),
        ClusterIdentifier: z.string().max(2147483647),
        DurationSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Action: z.literal('GetClusterCredentialsWithIAM'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionGetClusterCredentialsWithIAM: oc
    .route({
      method: 'POST',
      path: '/#Action=GetClusterCredentialsWithIAM',
      description:
        '<p>Returns a database user name and temporary password with temporary authorization to log in to an Amazon Redshift database. The database user is mapped 1:1 to the source Identity and Access Management (IAM) identity. For more information about IAM identities, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id.html">IAM Identities (users, user groups, and roles)</a> in the Amazon Web Services Identity and Access Management User Guide.</p> <p>The Identity and Access Management (IAM) identity that runs this operation must have an IAM policy attached that allows access to all necessary actions and resources. For more information about permissions, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/redshift-iam-access-control-identity-based.html">Using identity-based policies (IAM policies)</a> in the Amazon Redshift Cluster Management Guide. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('GetClusterCredentialsWithIAM'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionGetReservedNodeExchangeConfigurationOptions: oc
    .route({
      method: 'GET',
      path: '/#Action=GetReservedNodeExchangeConfigurationOptions',
      description:
        'Gets the configuration options for the reserved-node exchange. These options include information about the source reserved node and target reserved node offering. Details include the node type, the price, the node count, and the offering type.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ActionType: z.enum(['restore-cluster', 'resize-cluster']),
        ClusterIdentifier: z.string().max(2147483647).exactOptional(),
        SnapshotIdentifier: z.string().max(2147483647).exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        Action: z.literal('GetReservedNodeExchangeConfigurationOptions'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionGetReservedNodeExchangeConfigurationOptions: oc
    .route({
      method: 'POST',
      path: '/#Action=GetReservedNodeExchangeConfigurationOptions',
      description:
        'Gets the configuration options for the reserved-node exchange. These options include information about the source reserved node and target reserved node offering. Details include the node type, the price, the node count, and the offering type.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('GetReservedNodeExchangeConfigurationOptions'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionGetReservedNodeExchangeOfferings: oc
    .route({
      method: 'GET',
      path: '/#Action=GetReservedNodeExchangeOfferings',
      description:
        'Returns an array of DC2 ReservedNodeOfferings that matches the payment type, term, and usage price of the given DC1 reserved node.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ReservedNodeId: z.string().max(2147483647),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        Action: z.literal('GetReservedNodeExchangeOfferings'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionGetReservedNodeExchangeOfferings: oc
    .route({
      method: 'POST',
      path: '/#Action=GetReservedNodeExchangeOfferings',
      description:
        'Returns an array of DC2 ReservedNodeOfferings that matches the payment type, term, and usage price of the given DC1 reserved node.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('GetReservedNodeExchangeOfferings'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionModifyAquaConfiguration: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyAquaConfiguration',
      description:
        'This operation is retired. Calling this operation does not change AQUA configuration. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator). ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        AquaConfigurationStatus: z.enum(['enabled', 'disabled', 'auto']).exactOptional(),
        Action: z.literal('ModifyAquaConfiguration'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionModifyAquaConfiguration: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyAquaConfiguration',
      description:
        'This operation is retired. Calling this operation does not change AQUA configuration. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator). ',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('ModifyAquaConfiguration'), Version: z.literal('2012-12-01') }),
    ),
  getActionModifyAuthenticationProfile: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyAuthenticationProfile',
      description: 'Modifies an authentication profile.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        AuthenticationProfileName: z
          .string()
          .regex(/^[a-zA-Z0-9\-]+$/)
          .max(63),
        AuthenticationProfileContent: z.string().max(2147483647),
        Action: z.literal('ModifyAuthenticationProfile'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionModifyAuthenticationProfile: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyAuthenticationProfile',
      description: 'Modifies an authentication profile.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('ModifyAuthenticationProfile'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionModifyCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyCluster',
      description:
        '<p>Modifies the settings for a cluster.</p> <p>You can also change node type and the number of nodes to scale up or down the cluster. When resizing a cluster, you must specify both the number of nodes and the node type even if one of the parameters does not change.</p> <p>You can add another security or parameter group, or change the admin user password. Resetting a cluster password or modifying the security groups associated with a cluster do not need a reboot. However, modifying a parameter group requires a reboot for parameters to take effect. For more information about managing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html">Amazon Redshift Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        ClusterType: z.string().max(2147483647).exactOptional(),
        NodeType: z.string().max(2147483647).exactOptional(),
        NumberOfNodes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ClusterSecurityGroups: z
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
        MasterUserPassword: z.string().max(2147483647).exactOptional(),
        ClusterParameterGroupName: z.string().max(2147483647).exactOptional(),
        AutomatedSnapshotRetentionPeriod: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ManualSnapshotRetentionPeriod: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        PreferredMaintenanceWindow: z.string().max(2147483647).exactOptional(),
        ClusterVersion: z.string().max(2147483647).exactOptional(),
        AllowVersionUpgrade: z.stringbool().exactOptional(),
        HsmClientCertificateIdentifier: z.string().max(2147483647).exactOptional(),
        HsmConfigurationIdentifier: z.string().max(2147483647).exactOptional(),
        NewClusterIdentifier: z.string().max(2147483647).exactOptional(),
        PubliclyAccessible: z.stringbool().exactOptional(),
        ElasticIp: z.string().max(2147483647).exactOptional(),
        EnhancedVpcRouting: z.stringbool().exactOptional(),
        MaintenanceTrackName: z.string().max(2147483647).exactOptional(),
        Encrypted: z.stringbool().exactOptional(),
        KmsKeyId: z.string().max(2147483647).exactOptional(),
        AvailabilityZoneRelocation: z.stringbool().exactOptional(),
        AvailabilityZone: z.string().max(2147483647).exactOptional(),
        Port: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Action: z.literal('ModifyCluster'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionModifyCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyCluster',
      description:
        '<p>Modifies the settings for a cluster.</p> <p>You can also change node type and the number of nodes to scale up or down the cluster. When resizing a cluster, you must specify both the number of nodes and the node type even if one of the parameters does not change.</p> <p>You can add another security or parameter group, or change the admin user password. Resetting a cluster password or modifying the security groups associated with a cluster do not need a reboot. However, modifying a parameter group requires a reboot for parameters to take effect. For more information about managing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html">Amazon Redshift Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('ModifyCluster'), Version: z.literal('2012-12-01') })),
  getActionModifyClusterDbRevision: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyClusterDbRevision',
      description:
        'Modifies the database revision of a cluster. The database revision is a unique revision of the database running in a cluster.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        RevisionTarget: z.string().max(2147483647),
        Action: z.literal('ModifyClusterDbRevision'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionModifyClusterDbRevision: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyClusterDbRevision',
      description:
        'Modifies the database revision of a cluster. The database revision is a unique revision of the database running in a cluster.',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('ModifyClusterDbRevision'), Version: z.literal('2012-12-01') }),
    ),
  getActionModifyClusterIamRoles: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyClusterIamRoles',
      description:
        '<p>Modifies the list of Identity and Access Management (IAM) roles that can be used by the cluster to access other Amazon Web Services services.</p> <p>The maximum number of IAM roles that you can associate is subject to a quota. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/amazon-redshift-limits.html">Quotas and limits</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        AddIamRoles: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        RemoveIamRoles: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        DefaultIamRoleArn: z.string().max(2147483647).exactOptional(),
        Action: z.literal('ModifyClusterIamRoles'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionModifyClusterIamRoles: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyClusterIamRoles',
      description:
        '<p>Modifies the list of Identity and Access Management (IAM) roles that can be used by the cluster to access other Amazon Web Services services.</p> <p>The maximum number of IAM roles that you can associate is subject to a quota. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/amazon-redshift-limits.html">Quotas and limits</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('ModifyClusterIamRoles'), Version: z.literal('2012-12-01') }),
    ),
  getActionModifyClusterMaintenance: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyClusterMaintenance',
      description: 'Modifies the maintenance settings of a cluster.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        DeferMaintenance: z.stringbool().exactOptional(),
        DeferMaintenanceIdentifier: z.string().max(2147483647).exactOptional(),
        DeferMaintenanceStartTime: z.iso.datetime({ offset: true }).exactOptional(),
        DeferMaintenanceEndTime: z.iso.datetime({ offset: true }).exactOptional(),
        DeferMaintenanceDuration: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Action: z.literal('ModifyClusterMaintenance'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionModifyClusterMaintenance: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyClusterMaintenance',
      description: 'Modifies the maintenance settings of a cluster.',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('ModifyClusterMaintenance'), Version: z.literal('2012-12-01') }),
    ),
  getActionModifyClusterParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyClusterParameterGroup',
      description:
        '<p>Modifies the parameters of a parameter group. For the parameters parameter, it can\'t contain ASCII characters.</p> <p> For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ParameterGroupName: z.string().max(2147483647),
        Parameters: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(ParameterSchema, z.any())),
        ),
        Action: z.literal('ModifyClusterParameterGroup'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionModifyClusterParameterGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyClusterParameterGroup',
      description:
        '<p>Modifies the parameters of a parameter group. For the parameters parameter, it can\'t contain ASCII characters.</p> <p> For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('ModifyClusterParameterGroup'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionModifyClusterSnapshot: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyClusterSnapshot',
      description:
        '<p>Modifies the settings for a snapshot.</p> <p>This exanmple modifies the manual retention period setting for a cluster snapshot.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SnapshotIdentifier: z.string().max(2147483647),
        ManualSnapshotRetentionPeriod: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Force: z.stringbool().exactOptional(),
        Action: z.literal('ModifyClusterSnapshot'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionModifyClusterSnapshot: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyClusterSnapshot',
      description:
        '<p>Modifies the settings for a snapshot.</p> <p>This exanmple modifies the manual retention period setting for a cluster snapshot.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('ModifyClusterSnapshot'), Version: z.literal('2012-12-01') }),
    ),
  getActionModifyClusterSnapshotSchedule: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyClusterSnapshotSchedule',
      description: 'Modifies a snapshot schedule for a cluster.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        ScheduleIdentifier: z.string().max(2147483647).exactOptional(),
        DisassociateSchedule: z.stringbool().exactOptional(),
        Action: z.literal('ModifyClusterSnapshotSchedule'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionModifyClusterSnapshotSchedule: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyClusterSnapshotSchedule',
      description: 'Modifies a snapshot schedule for a cluster.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('ModifyClusterSnapshotSchedule'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionModifyClusterSubnetGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyClusterSubnetGroup',
      description:
        'Modifies a cluster subnet group to include the specified list of VPC subnets. The operation replaces the existing list of subnets with the new list of subnets.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterSubnetGroupName: z.string().max(2147483647),
        Description: z.string().max(2147483647).exactOptional(),
        SubnetIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        ),
        Action: z.literal('ModifyClusterSubnetGroup'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionModifyClusterSubnetGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyClusterSubnetGroup',
      description:
        'Modifies a cluster subnet group to include the specified list of VPC subnets. The operation replaces the existing list of subnets with the new list of subnets.',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('ModifyClusterSubnetGroup'), Version: z.literal('2012-12-01') }),
    ),
  getActionModifyEndpointAccess: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyEndpointAccess',
      description: 'Modifies a Redshift-managed VPC endpoint.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        EndpointName: z.string().max(2147483647),
        VpcSecurityGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('ModifyEndpointAccess'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionModifyEndpointAccess: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyEndpointAccess',
      description: 'Modifies a Redshift-managed VPC endpoint.',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('ModifyEndpointAccess'), Version: z.literal('2012-12-01') }),
    ),
  getActionModifyEventSubscription: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyEventSubscription',
      description: 'Modifies an existing Amazon Redshift event notification subscription.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SubscriptionName: z.string().max(2147483647),
        SnsTopicArn: z.string().max(2147483647).exactOptional(),
        SourceType: z.string().max(2147483647).exactOptional(),
        SourceIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        EventCategories: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Severity: z.string().max(2147483647).exactOptional(),
        Enabled: z.stringbool().exactOptional(),
        Action: z.literal('ModifyEventSubscription'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionModifyEventSubscription: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyEventSubscription',
      description: 'Modifies an existing Amazon Redshift event notification subscription.',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('ModifyEventSubscription'), Version: z.literal('2012-12-01') }),
    ),
  getActionModifyScheduledAction: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyScheduledAction',
      description: 'Modifies a scheduled action. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ScheduledActionName: z.string().max(2147483647),
        TargetAction: z
          .object({
            ResizeCluster: z
              .intersection(
                ResizeClusterMessageSchema,
                z
                  .any()
                  .meta({
                    description: 'An action that runs a <code>ResizeCluster</code> API operation. ',
                  }),
              )
              .exactOptional(),
            PauseCluster: z
              .intersection(
                PauseClusterMessageSchema,
                z
                  .any()
                  .meta({
                    description: 'An action that runs a <code>PauseCluster</code> API operation. ',
                  }),
              )
              .exactOptional(),
            ResumeCluster: z
              .intersection(
                ResumeClusterMessageSchema,
                z
                  .any()
                  .meta({
                    description: 'An action that runs a <code>ResumeCluster</code> API operation. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The action type that specifies an Amazon Redshift API operation that is supported by the Amazon Redshift scheduler. ',
          })
          .exactOptional(),
        Schedule: z.string().max(2147483647).exactOptional(),
        IamRole: z.string().max(2147483647).exactOptional(),
        ScheduledActionDescription: z.string().max(2147483647).exactOptional(),
        StartTime: z.iso.datetime({ offset: true }).exactOptional(),
        EndTime: z.iso.datetime({ offset: true }).exactOptional(),
        Enable: z.stringbool().exactOptional(),
        Action: z.literal('ModifyScheduledAction'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionModifyScheduledAction: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyScheduledAction',
      description: 'Modifies a scheduled action. ',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('ModifyScheduledAction'), Version: z.literal('2012-12-01') }),
    ),
  getActionModifySnapshotCopyRetentionPeriod: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifySnapshotCopyRetentionPeriod',
      description:
        'Modifies the number of days to retain snapshots in the destination Amazon Web Services Region after they are copied from the source Amazon Web Services Region. By default, this operation only changes the retention period of copied automated snapshots. The retention periods for both new and existing copied automated snapshots are updated with the new retention period. You can set the manual option to change only the retention periods of copied manual snapshots. If you set this option, only newly copied manual snapshots have the new retention period. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        RetentionPeriod: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        Manual: z.stringbool().exactOptional(),
        Action: z.literal('ModifySnapshotCopyRetentionPeriod'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionModifySnapshotCopyRetentionPeriod: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifySnapshotCopyRetentionPeriod',
      description:
        'Modifies the number of days to retain snapshots in the destination Amazon Web Services Region after they are copied from the source Amazon Web Services Region. By default, this operation only changes the retention period of copied automated snapshots. The retention periods for both new and existing copied automated snapshots are updated with the new retention period. You can set the manual option to change only the retention periods of copied manual snapshots. If you set this option, only newly copied manual snapshots have the new retention period. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('ModifySnapshotCopyRetentionPeriod'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionModifySnapshotSchedule: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifySnapshotSchedule',
      description:
        'Modifies a snapshot schedule. Any schedule associated with a cluster is modified asynchronously.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ScheduleIdentifier: z.string().max(2147483647),
        ScheduleDefinitions: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        ),
        Action: z.literal('ModifySnapshotSchedule'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionModifySnapshotSchedule: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifySnapshotSchedule',
      description:
        'Modifies a snapshot schedule. Any schedule associated with a cluster is modified asynchronously.',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('ModifySnapshotSchedule'), Version: z.literal('2012-12-01') }),
    ),
  getActionModifyUsageLimit: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyUsageLimit',
      description:
        "Modifies a usage limit in a cluster. You can't modify the feature type or period of a usage limit.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        UsageLimitId: z.string().max(2147483647),
        Amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        BreachAction: z.enum(['log', 'emit-metric', 'disable']).exactOptional(),
        Action: z.literal('ModifyUsageLimit'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionModifyUsageLimit: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyUsageLimit',
      description:
        "Modifies a usage limit in a cluster. You can't modify the feature type or period of a usage limit.",
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('ModifyUsageLimit'), Version: z.literal('2012-12-01') })),
  getActionPauseCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=PauseCluster',
      description: 'Pauses a cluster.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        Action: z.literal('PauseCluster'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionPauseCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=PauseCluster',
      description: 'Pauses a cluster.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('PauseCluster'), Version: z.literal('2012-12-01') })),
  getActionPurchaseReservedNodeOffering: oc
    .route({
      method: 'GET',
      path: '/#Action=PurchaseReservedNodeOffering',
      description:
        '<p>Allows you to purchase reserved nodes. Amazon Redshift offers a predefined set of reserved node offerings. You can purchase one or more of the offerings. You can call the <a>DescribeReservedNodeOfferings</a> API to obtain the available reserved node offerings. You can call this API by providing a specific reserved node offering and the number of nodes you want to reserve. </p> <p> For more information about reserved node offerings, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/purchase-reserved-node-instance.html">Purchasing Reserved Nodes</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ReservedNodeOfferingId: z.string().max(2147483647),
        NodeCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Action: z.literal('PurchaseReservedNodeOffering'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionPurchaseReservedNodeOffering: oc
    .route({
      method: 'POST',
      path: '/#Action=PurchaseReservedNodeOffering',
      description:
        '<p>Allows you to purchase reserved nodes. Amazon Redshift offers a predefined set of reserved node offerings. You can purchase one or more of the offerings. You can call the <a>DescribeReservedNodeOfferings</a> API to obtain the available reserved node offerings. You can call this API by providing a specific reserved node offering and the number of nodes you want to reserve. </p> <p> For more information about reserved node offerings, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/purchase-reserved-node-instance.html">Purchasing Reserved Nodes</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('PurchaseReservedNodeOffering'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionRebootCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=RebootCluster',
      description:
        'Reboots a cluster. This action is taken as soon as possible. It results in a momentary outage to the cluster, during which the cluster status is set to <code>rebooting</code>. A cluster event is created when the reboot is completed. Any pending cluster modifications (see <a>ModifyCluster</a>) are applied at this reboot. For more information about managing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html">Amazon Redshift Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        Action: z.literal('RebootCluster'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionRebootCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=RebootCluster',
      description:
        'Reboots a cluster. This action is taken as soon as possible. It results in a momentary outage to the cluster, during which the cluster status is set to <code>rebooting</code>. A cluster event is created when the reboot is completed. Any pending cluster modifications (see <a>ModifyCluster</a>) are applied at this reboot. For more information about managing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html">Amazon Redshift Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>. ',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('RebootCluster'), Version: z.literal('2012-12-01') })),
  getActionRejectDataShare: oc
    .route({
      method: 'GET',
      path: '/#Action=RejectDataShare',
      description: 'From a datashare consumer account, rejects the specified datashare.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DataShareArn: z.string().max(2147483647),
        Action: z.literal('RejectDataShare'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionRejectDataShare: oc
    .route({
      method: 'POST',
      path: '/#Action=RejectDataShare',
      description: 'From a datashare consumer account, rejects the specified datashare.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('RejectDataShare'), Version: z.literal('2012-12-01') })),
  getActionResetClusterParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=ResetClusterParameterGroup',
      description:
        'Sets one or more parameters of the specified parameter group to their default values and sets the source values of the parameters to "engine-default". To reset the entire parameter group specify the <i>ResetAllParameters</i> parameter. For parameter changes to take effect you must reboot any associated clusters. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ParameterGroupName: z.string().max(2147483647),
        ResetAllParameters: z.stringbool().exactOptional(),
        Parameters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(ParameterSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('ResetClusterParameterGroup'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionResetClusterParameterGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=ResetClusterParameterGroup',
      description:
        'Sets one or more parameters of the specified parameter group to their default values and sets the source values of the parameters to "engine-default". To reset the entire parameter group specify the <i>ResetAllParameters</i> parameter. For parameter changes to take effect you must reboot any associated clusters. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('ResetClusterParameterGroup'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionResizeCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=ResizeCluster',
      description:
        "<p>Changes the size of the cluster. You can change the cluster's type, or change the number or type of nodes. The default behavior is to use the elastic resize method. With an elastic resize, your cluster is available for read and write operations more quickly than with the classic resize method. </p> <p>Elastic resize operations have the following restrictions:</p> <ul> <li> <p>You can only resize clusters of the following types:</p> <ul> <li> <p>dc1.large (if your cluster is in a VPC)</p> </li> <li> <p>dc1.8xlarge (if your cluster is in a VPC)</p> </li> <li> <p>dc2.large</p> </li> <li> <p>dc2.8xlarge</p> </li> <li> <p>ds2.xlarge</p> </li> <li> <p>ds2.8xlarge</p> </li> <li> <p>ra3.xlplus</p> </li> <li> <p>ra3.4xlarge</p> </li> <li> <p>ra3.16xlarge</p> </li> </ul> </li> <li> <p>The type of nodes that you add must match the node type for the cluster.</p> </li> </ul>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        ClusterType: z.string().max(2147483647).exactOptional(),
        NodeType: z.string().max(2147483647).exactOptional(),
        NumberOfNodes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Classic: z.stringbool().exactOptional(),
        ReservedNodeId: z.string().max(2147483647).exactOptional(),
        TargetReservedNodeOfferingId: z.string().max(2147483647).exactOptional(),
        Action: z.literal('ResizeCluster'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionResizeCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=ResizeCluster',
      description:
        "<p>Changes the size of the cluster. You can change the cluster's type, or change the number or type of nodes. The default behavior is to use the elastic resize method. With an elastic resize, your cluster is available for read and write operations more quickly than with the classic resize method. </p> <p>Elastic resize operations have the following restrictions:</p> <ul> <li> <p>You can only resize clusters of the following types:</p> <ul> <li> <p>dc1.large (if your cluster is in a VPC)</p> </li> <li> <p>dc1.8xlarge (if your cluster is in a VPC)</p> </li> <li> <p>dc2.large</p> </li> <li> <p>dc2.8xlarge</p> </li> <li> <p>ds2.xlarge</p> </li> <li> <p>ds2.8xlarge</p> </li> <li> <p>ra3.xlplus</p> </li> <li> <p>ra3.4xlarge</p> </li> <li> <p>ra3.16xlarge</p> </li> </ul> </li> <li> <p>The type of nodes that you add must match the node type for the cluster.</p> </li> </ul>",
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('ResizeCluster'), Version: z.literal('2012-12-01') })),
  getActionRestoreFromClusterSnapshot: oc
    .route({
      method: 'GET',
      path: '/#Action=RestoreFromClusterSnapshot',
      description:
        '<p>Creates a new cluster from a snapshot. By default, Amazon Redshift creates the resulting cluster with the same configuration as the original cluster from which the snapshot was created, except that the new cluster is created with the default cluster security and parameter groups. After Amazon Redshift creates the cluster, you can use the <a>ModifyCluster</a> API to associate a different security group and different parameter group with the restored cluster. If you are using a DS node type, you can also choose to change to another DS node type of the same size during restore.</p> <p>If you restore a cluster into a VPC, you must provide a cluster subnet group where you want the cluster restored.</p> <p> For more information about working with snapshots, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html">Amazon Redshift Snapshots</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        SnapshotIdentifier: z.string().max(2147483647).exactOptional(),
        SnapshotArn: z.string().max(2147483647).exactOptional(),
        SnapshotClusterIdentifier: z.string().max(2147483647).exactOptional(),
        Port: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        AvailabilityZone: z.string().max(2147483647).exactOptional(),
        AllowVersionUpgrade: z.stringbool().exactOptional(),
        ClusterSubnetGroupName: z.string().max(2147483647).exactOptional(),
        PubliclyAccessible: z.stringbool().exactOptional(),
        OwnerAccount: z.string().max(2147483647).exactOptional(),
        HsmClientCertificateIdentifier: z.string().max(2147483647).exactOptional(),
        HsmConfigurationIdentifier: z.string().max(2147483647).exactOptional(),
        ElasticIp: z.string().max(2147483647).exactOptional(),
        ClusterParameterGroupName: z.string().max(2147483647).exactOptional(),
        ClusterSecurityGroups: z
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
        PreferredMaintenanceWindow: z.string().max(2147483647).exactOptional(),
        AutomatedSnapshotRetentionPeriod: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ManualSnapshotRetentionPeriod: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        KmsKeyId: z.string().max(2147483647).exactOptional(),
        NodeType: z.string().max(2147483647).exactOptional(),
        EnhancedVpcRouting: z.stringbool().exactOptional(),
        AdditionalInfo: z.string().max(2147483647).exactOptional(),
        IamRoles: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        MaintenanceTrackName: z.string().max(2147483647).exactOptional(),
        SnapshotScheduleIdentifier: z.string().max(2147483647).exactOptional(),
        NumberOfNodes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        AvailabilityZoneRelocation: z.stringbool().exactOptional(),
        AquaConfigurationStatus: z.enum(['enabled', 'disabled', 'auto']).exactOptional(),
        DefaultIamRoleArn: z.string().max(2147483647).exactOptional(),
        ReservedNodeId: z.string().max(2147483647).exactOptional(),
        TargetReservedNodeOfferingId: z.string().max(2147483647).exactOptional(),
        Encrypted: z.stringbool().exactOptional(),
        Action: z.literal('RestoreFromClusterSnapshot'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionRestoreFromClusterSnapshot: oc
    .route({
      method: 'POST',
      path: '/#Action=RestoreFromClusterSnapshot',
      description:
        '<p>Creates a new cluster from a snapshot. By default, Amazon Redshift creates the resulting cluster with the same configuration as the original cluster from which the snapshot was created, except that the new cluster is created with the default cluster security and parameter groups. After Amazon Redshift creates the cluster, you can use the <a>ModifyCluster</a> API to associate a different security group and different parameter group with the restored cluster. If you are using a DS node type, you can also choose to change to another DS node type of the same size during restore.</p> <p>If you restore a cluster into a VPC, you must provide a cluster subnet group where you want the cluster restored.</p> <p> For more information about working with snapshots, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html">Amazon Redshift Snapshots</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('RestoreFromClusterSnapshot'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionRestoreTableFromClusterSnapshot: oc
    .route({
      method: 'GET',
      path: '/#Action=RestoreTableFromClusterSnapshot',
      description:
        '<p>Creates a new table from a table in an Amazon Redshift cluster snapshot. You must create the new table within the Amazon Redshift cluster that the snapshot was taken from.</p> <p>You cannot use <code>RestoreTableFromClusterSnapshot</code> to restore a table with the same name as an existing table in an Amazon Redshift cluster. That is, you cannot overwrite an existing table in a cluster with a restored table. If you want to replace your original table with a new, restored table, then rename or drop your original table before you call <code>RestoreTableFromClusterSnapshot</code>. When you have renamed your original table, then you can pass the original name of the table as the <code>NewTableName</code> parameter value in the call to <code>RestoreTableFromClusterSnapshot</code>. This way, you can replace the original table with the table created from the snapshot.</p> <p>You can\'t use this operation to restore tables with <a href="https://docs.aws.amazon.com/redshift/latest/dg/t_Sorting_data.html#t_Sorting_data-interleaved">interleaved sort keys</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        SnapshotIdentifier: z.string().max(2147483647),
        SourceDatabaseName: z.string().max(2147483647),
        SourceSchemaName: z.string().max(2147483647).exactOptional(),
        SourceTableName: z.string().max(2147483647),
        TargetDatabaseName: z.string().max(2147483647).exactOptional(),
        TargetSchemaName: z.string().max(2147483647).exactOptional(),
        NewTableName: z.string().max(2147483647),
        EnableCaseSensitiveIdentifier: z.stringbool().exactOptional(),
        Action: z.literal('RestoreTableFromClusterSnapshot'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionRestoreTableFromClusterSnapshot: oc
    .route({
      method: 'POST',
      path: '/#Action=RestoreTableFromClusterSnapshot',
      description:
        '<p>Creates a new table from a table in an Amazon Redshift cluster snapshot. You must create the new table within the Amazon Redshift cluster that the snapshot was taken from.</p> <p>You cannot use <code>RestoreTableFromClusterSnapshot</code> to restore a table with the same name as an existing table in an Amazon Redshift cluster. That is, you cannot overwrite an existing table in a cluster with a restored table. If you want to replace your original table with a new, restored table, then rename or drop your original table before you call <code>RestoreTableFromClusterSnapshot</code>. When you have renamed your original table, then you can pass the original name of the table as the <code>NewTableName</code> parameter value in the call to <code>RestoreTableFromClusterSnapshot</code>. This way, you can replace the original table with the table created from the snapshot.</p> <p>You can\'t use this operation to restore tables with <a href="https://docs.aws.amazon.com/redshift/latest/dg/t_Sorting_data.html#t_Sorting_data-interleaved">interleaved sort keys</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('RestoreTableFromClusterSnapshot'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionResumeCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=ResumeCluster',
      description: 'Resumes a paused cluster.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        Action: z.literal('ResumeCluster'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionResumeCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=ResumeCluster',
      description: 'Resumes a paused cluster.',
      successDescription: 'Success',
    })
    .input(z.object({ Action: z.literal('ResumeCluster'), Version: z.literal('2012-12-01') })),
  getActionRevokeClusterSecurityGroupIngress: oc
    .route({
      method: 'GET',
      path: '/#Action=RevokeClusterSecurityGroupIngress',
      description:
        'Revokes an ingress rule in an Amazon Redshift security group for a previously authorized IP range or Amazon EC2 security group. To add an ingress rule, see <a>AuthorizeClusterSecurityGroupIngress</a>. For information about managing security groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-security-groups.html">Amazon Redshift Cluster Security Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterSecurityGroupName: z.string().max(2147483647),
        CIDRIP: z.string().max(2147483647).exactOptional(),
        EC2SecurityGroupName: z.string().max(2147483647).exactOptional(),
        EC2SecurityGroupOwnerId: z.string().max(2147483647).exactOptional(),
        Action: z.literal('RevokeClusterSecurityGroupIngress'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionRevokeClusterSecurityGroupIngress: oc
    .route({
      method: 'POST',
      path: '/#Action=RevokeClusterSecurityGroupIngress',
      description:
        'Revokes an ingress rule in an Amazon Redshift security group for a previously authorized IP range or Amazon EC2 security group. To add an ingress rule, see <a>AuthorizeClusterSecurityGroupIngress</a>. For information about managing security groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-security-groups.html">Amazon Redshift Cluster Security Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Action: z.literal('RevokeClusterSecurityGroupIngress'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  getActionRevokeEndpointAccess: oc
    .route({
      method: 'GET',
      path: '/#Action=RevokeEndpointAccess',
      description: 'Revokes access to a cluster.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647).exactOptional(),
        Account: z.string().max(2147483647).exactOptional(),
        VpcIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Force: z.stringbool().exactOptional(),
        Action: z.literal('RevokeEndpointAccess'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionRevokeEndpointAccess: oc
    .route({
      method: 'POST',
      path: '/#Action=RevokeEndpointAccess',
      description: 'Revokes access to a cluster.',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('RevokeEndpointAccess'), Version: z.literal('2012-12-01') }),
    ),
  getActionRevokeSnapshotAccess: oc
    .route({
      method: 'GET',
      path: '/#Action=RevokeSnapshotAccess',
      description:
        '<p>Removes the ability of the specified Amazon Web Services account to restore the specified snapshot. If the account is currently restoring the snapshot, the restore will run to completion.</p> <p> For more information about working with snapshots, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html">Amazon Redshift Snapshots</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SnapshotIdentifier: z.string().max(2147483647).exactOptional(),
        SnapshotArn: z.string().max(2147483647).exactOptional(),
        SnapshotClusterIdentifier: z.string().max(2147483647).exactOptional(),
        AccountWithRestoreAccess: z.string().max(2147483647),
        Action: z.literal('RevokeSnapshotAccess'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionRevokeSnapshotAccess: oc
    .route({
      method: 'POST',
      path: '/#Action=RevokeSnapshotAccess',
      description:
        '<p>Removes the ability of the specified Amazon Web Services account to restore the specified snapshot. If the account is currently restoring the snapshot, the restore will run to completion.</p> <p> For more information about working with snapshots, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html">Amazon Redshift Snapshots</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('RevokeSnapshotAccess'), Version: z.literal('2012-12-01') }),
    ),
  getActionRotateEncryptionKey: oc
    .route({
      method: 'GET',
      path: '/#Action=RotateEncryptionKey',
      description: 'Rotates the encryption keys for a cluster.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        Action: z.literal('RotateEncryptionKey'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionRotateEncryptionKey: oc
    .route({
      method: 'POST',
      path: '/#Action=RotateEncryptionKey',
      description: 'Rotates the encryption keys for a cluster.',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('RotateEncryptionKey'), Version: z.literal('2012-12-01') }),
    ),
  getActionUpdatePartnerStatus: oc
    .route({
      method: 'GET',
      path: '/#Action=UpdatePartnerStatus',
      description: 'Updates the status of a partner integration.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        AccountId: z
          .string()
          .regex(/^[0-9]+$/)
          .length(12),
        ClusterIdentifier: z
          .string()
          .regex(/^[a-zA-Z0-9\-]+$/)
          .max(63),
        DatabaseName: z
          .string()
          .regex(/^[\p{L}_][\p{L}\p{N}@$#_]+$/u)
          .max(127),
        PartnerName: z
          .string()
          .regex(/^[a-zA-Z0-9\-_]+$/)
          .max(255),
        Status: z.enum(['Active', 'Inactive', 'RuntimeFailure', 'ConnectionFailure']),
        StatusMessage: z
          .string()
          .regex(/^[\x20-\x7E]+$/)
          .max(262144)
          .exactOptional(),
        Action: z.literal('UpdatePartnerStatus'),
        Version: z.literal('2012-12-01'),
      }),
    ),
  postActionUpdatePartnerStatus: oc
    .route({
      method: 'POST',
      path: '/#Action=UpdatePartnerStatus',
      description: 'Updates the status of a partner integration.',
      successDescription: 'Success',
    })
    .input(
      z.object({ Action: z.literal('UpdatePartnerStatus'), Version: z.literal('2012-12-01') }),
    ),
}
