import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        ReservedNodeId: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        TargetReservedNodeOfferingId: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'AcceptReservedNodeExchange'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'AcceptReservedNodeExchange'"), Version: type("'2012-12-01'") })),
  getActionAddPartner: oc
    .route({
      method: 'GET',
      path: '/#Action=AddPartner',
      description:
        'Adds a partner integration to a cluster. This operation authorizes a partner to push status updates for the specified database. To complete the integration, you also set up the integration on the partner website.',
      successDescription: 'Success',
    })
    .input(
      type({
        AccountId: type('string')
          .and(/^[0-9]+$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        ClusterIdentifier: type('string')
          .and(/^[a-zA-Z0-9\-]+$/)
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        DatabaseName: type('string')
          .and(/^[\p{L}_][\p{L}\p{N}@$#_]+$/u)
          .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters')),
        PartnerName: type('string')
          .and(/^[a-zA-Z0-9\-_]+$/)
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        Action: type("'AddPartner'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'AddPartner'"), Version: type("'2012-12-01'") })),
  getActionAssociateDataShareConsumer: oc
    .route({
      method: 'GET',
      path: '/#Action=AssociateDataShareConsumer',
      description:
        'From a datashare consumer account, associates a datashare with the account (AssociateEntireAccount) or the specified namespace (ConsumerArn). If you make this association, the consumer can consume the datashare.',
      successDescription: 'Success',
    })
    .input(
      type({
        DataShareArn: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'AssociateEntireAccount?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'ConsumerArn?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ConsumerRegion?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'AssociateDataShareConsumer'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'AssociateDataShareConsumer'"), Version: type("'2012-12-01'") })),
  getActionAuthorizeClusterSecurityGroupIngress: oc
    .route({
      method: 'GET',
      path: '/#Action=AuthorizeClusterSecurityGroupIngress',
      description:
        '<p>Adds an inbound (ingress) rule to an Amazon Redshift security group. Depending on whether the application accessing your cluster is running on the Internet or an Amazon EC2 instance, you can authorize inbound access to either a Classless Interdomain Routing (CIDR)/Internet Protocol (IP) range or to an Amazon EC2 security group. You can add as many as 20 ingress rules to an Amazon Redshift security group.</p> <p>If you authorize access to an Amazon EC2 security group, specify <i>EC2SecurityGroupName</i> and <i>EC2SecurityGroupOwnerId</i>. The Amazon EC2 security group and Amazon Redshift cluster must be in the same Amazon Web Services Region. </p> <p>If you authorize access to a CIDR/IP address range, specify <i>CIDRIP</i>. For an overview of CIDR blocks, see the Wikipedia article on <a href="http://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing">Classless Inter-Domain Routing</a>. </p> <p>You must also associate the security group with a cluster so that clients running on these IP addresses or the EC2 instance are authorized to connect to the cluster. For information about managing security groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-security-groups.html">Working with Security Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        ClusterSecurityGroupName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'CIDRIP?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'EC2SecurityGroupName?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'EC2SecurityGroupOwnerId?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'AuthorizeClusterSecurityGroupIngress'"),
        Version: type("'2012-12-01'"),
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
      type({
        Action: type("'AuthorizeClusterSecurityGroupIngress'"),
        Version: type("'2012-12-01'"),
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
      type({
        DataShareArn: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        ConsumerIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'AuthorizeDataShare'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'AuthorizeDataShare'"), Version: type("'2012-12-01'") })),
  getActionAuthorizeEndpointAccess: oc
    .route({
      method: 'GET',
      path: '/#Action=AuthorizeEndpointAccess',
      description: 'Grants access to a cluster.',
      successDescription: 'Success',
    })
    .input(
      type({
        'ClusterIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Account: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'VpcIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        Action: type("'AuthorizeEndpointAccess'"),
        Version: type("'2012-12-01'"),
      }),
    ),
  postActionAuthorizeEndpointAccess: oc
    .route({
      method: 'POST',
      path: '/#Action=AuthorizeEndpointAccess',
      description: 'Grants access to a cluster.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'AuthorizeEndpointAccess'"), Version: type("'2012-12-01'") })),
  getActionAuthorizeSnapshotAccess: oc
    .route({
      method: 'GET',
      path: '/#Action=AuthorizeSnapshotAccess',
      description:
        '<p>Authorizes the specified Amazon Web Services account to restore the specified snapshot.</p> <p> For more information about working with snapshots, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html">Amazon Redshift Snapshots</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        'SnapshotIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'SnapshotArn?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'SnapshotClusterIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        AccountWithRestoreAccess: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'AuthorizeSnapshotAccess'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'AuthorizeSnapshotAccess'"), Version: type("'2012-12-01'") })),
  getActionBatchDeleteClusterSnapshots: oc
    .route({
      method: 'GET',
      path: '/#Action=BatchDeleteClusterSnapshots',
      description: 'Deletes a set of cluster snapshots.',
      successDescription: 'Success',
    })
    .input(
      type({
        Identifiers: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(DeleteClusterSnapshotMessageSchema).and('unknown')).array(),
        ),
        Action: type("'BatchDeleteClusterSnapshots'"),
        Version: type("'2012-12-01'"),
      }),
    ),
  postActionBatchDeleteClusterSnapshots: oc
    .route({
      method: 'POST',
      path: '/#Action=BatchDeleteClusterSnapshots',
      description: 'Deletes a set of cluster snapshots.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'BatchDeleteClusterSnapshots'"), Version: type("'2012-12-01'") })),
  getActionBatchModifyClusterSnapshots: oc
    .route({
      method: 'GET',
      path: '/#Action=BatchModifyClusterSnapshots',
      description: 'Modifies the settings for a set of cluster snapshots.',
      successDescription: 'Success',
    })
    .input(
      type({
        SnapshotIdentifierList: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'ManualSnapshotRetentionPeriod?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: type("'BatchModifyClusterSnapshots'"),
        Version: type("'2012-12-01'"),
      }),
    ),
  postActionBatchModifyClusterSnapshots: oc
    .route({
      method: 'POST',
      path: '/#Action=BatchModifyClusterSnapshots',
      description: 'Modifies the settings for a set of cluster snapshots.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'BatchModifyClusterSnapshots'"), Version: type("'2012-12-01'") })),
  getActionCancelResize: oc
    .route({
      method: 'GET',
      path: '/#Action=CancelResize',
      description: 'Cancels a resize operation for a cluster.',
      successDescription: 'Success',
    })
    .input(
      type({
        ClusterIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'CancelResize'"),
        Version: type("'2012-12-01'"),
      }),
    ),
  postActionCancelResize: oc
    .route({
      method: 'POST',
      path: '/#Action=CancelResize',
      description: 'Cancels a resize operation for a cluster.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'CancelResize'"), Version: type("'2012-12-01'") })),
  getActionCopyClusterSnapshot: oc
    .route({
      method: 'GET',
      path: '/#Action=CopyClusterSnapshot',
      description:
        '<p>Copies the specified automated cluster snapshot to a new manual cluster snapshot. The source must be an automated snapshot and it must be in the available state.</p> <p>When you delete a cluster, Amazon Redshift deletes any automated snapshots of the cluster. Also, when the retention period of the snapshot expires, Amazon Redshift automatically deletes it. If you want to keep an automated snapshot for a longer period, you can make a manual copy of the snapshot. Manual snapshots are retained until you delete them.</p> <p> For more information about working with snapshots, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html">Amazon Redshift Snapshots</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        SourceSnapshotIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'SourceSnapshotClusterIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        TargetSnapshotIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ManualSnapshotRetentionPeriod?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        Action: type("'CopyClusterSnapshot'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'CopyClusterSnapshot'"), Version: type("'2012-12-01'") })),
  getActionCreateAuthenticationProfile: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateAuthenticationProfile',
      description: 'Creates an authentication profile with the specified parameters.',
      successDescription: 'Success',
    })
    .input(
      type({
        AuthenticationProfileName: type('string')
          .and(/^[a-zA-Z0-9\-]+$/)
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        AuthenticationProfileContent: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'CreateAuthenticationProfile'"),
        Version: type("'2012-12-01'"),
      }),
    ),
  postActionCreateAuthenticationProfile: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateAuthenticationProfile',
      description: 'Creates an authentication profile with the specified parameters.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'CreateAuthenticationProfile'"), Version: type("'2012-12-01'") })),
  getActionCreateCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateCluster',
      description:
        '<p>Creates a new cluster with the specified parameters.</p> <p>To create a cluster in Virtual Private Cloud (VPC), you must provide a cluster subnet group name. The cluster subnet group identifies the subnets of your VPC that Amazon Redshift uses when creating the cluster. For more information about managing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html">Amazon Redshift Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        'DBName?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        ClusterIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ClusterType?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        NodeType: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        MasterUsername: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        MasterUserPassword: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ClusterSecurityGroups?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'VpcSecurityGroupIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'ClusterSubnetGroupName?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'AvailabilityZone?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'PreferredMaintenanceWindow?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ClusterParameterGroupName?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'AutomatedSnapshotRetentionPeriod?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ManualSnapshotRetentionPeriod?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Port?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ClusterVersion?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'AllowVersionUpgrade?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'NumberOfNodes?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'PubliclyAccessible?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'Encrypted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'HsmClientCertificateIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'HsmConfigurationIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ElasticIp?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        'KmsKeyId?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'EnhancedVpcRouting?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'AdditionalInfo?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'IamRoles?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'MaintenanceTrackName?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'SnapshotScheduleIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'AvailabilityZoneRelocation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'AquaConfigurationStatus?': type("'enabled' | 'disabled' | 'auto'"),
        'DefaultIamRoleArn?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'LoadSampleData?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'CreateCluster'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'CreateCluster'"), Version: type("'2012-12-01'") })),
  getActionCreateClusterParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateClusterParameterGroup',
      description:
        '<p>Creates an Amazon Redshift parameter group.</p> <p>Creating parameter groups is independent of creating clusters. You can associate a cluster with a parameter group when you create the cluster. You can also associate an existing cluster with a parameter group after the cluster is created by using <a>ModifyCluster</a>. </p> <p>Parameters in the parameter group define specific behavior that applies to the databases you create on the cluster. For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        ParameterGroupName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        ParameterGroupFamily: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Description: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        Action: type("'CreateClusterParameterGroup'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'CreateClusterParameterGroup'"), Version: type("'2012-12-01'") })),
  getActionCreateClusterSecurityGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateClusterSecurityGroup',
      description:
        '<p>Creates a new Amazon Redshift security group. You use security groups to control access to non-VPC clusters.</p> <p> For information about managing security groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-security-groups.html">Amazon Redshift Cluster Security Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        ClusterSecurityGroupName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Description: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        Action: type("'CreateClusterSecurityGroup'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'CreateClusterSecurityGroup'"), Version: type("'2012-12-01'") })),
  getActionCreateClusterSnapshot: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateClusterSnapshot',
      description:
        '<p>Creates a manual snapshot of the specified cluster. The cluster must be in the <code>available</code> state. </p> <p> For more information about working with snapshots, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html">Amazon Redshift Snapshots</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        SnapshotIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        ClusterIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ManualSnapshotRetentionPeriod?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        Action: type("'CreateClusterSnapshot'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'CreateClusterSnapshot'"), Version: type("'2012-12-01'") })),
  getActionCreateClusterSubnetGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateClusterSubnetGroup',
      description:
        '<p>Creates a new Amazon Redshift subnet group. You must provide a list of one or more subnets in your existing Amazon Virtual Private Cloud (Amazon VPC) when creating Amazon Redshift subnet group.</p> <p> For information about subnet groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-cluster-subnet-groups.html">Amazon Redshift Cluster Subnet Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        ClusterSubnetGroupName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Description: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        SubnetIds: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        Action: type("'CreateClusterSubnetGroup'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'CreateClusterSubnetGroup'"), Version: type("'2012-12-01'") })),
  getActionCreateEndpointAccess: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateEndpointAccess',
      description: 'Creates a Redshift-managed VPC endpoint.',
      successDescription: 'Success',
    })
    .input(
      type({
        'ClusterIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ResourceOwner?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        EndpointName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        SubnetGroupName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'VpcSecurityGroupIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        Action: type("'CreateEndpointAccess'"),
        Version: type("'2012-12-01'"),
      }),
    ),
  postActionCreateEndpointAccess: oc
    .route({
      method: 'POST',
      path: '/#Action=CreateEndpointAccess',
      description: 'Creates a Redshift-managed VPC endpoint.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'CreateEndpointAccess'"), Version: type("'2012-12-01'") })),
  getActionCreateEventSubscription: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateEventSubscription',
      description:
        '<p>Creates an Amazon Redshift event notification subscription. This action requires an ARN (Amazon Resource Name) of an Amazon SNS topic created by either the Amazon Redshift console, the Amazon SNS console, or the Amazon SNS API. To obtain an ARN with Amazon SNS, you must create a topic in Amazon SNS and subscribe to the topic. The ARN is displayed in the SNS console.</p> <p>You can specify the source type, and lists of Amazon Redshift source IDs, event categories, and event severities. Notifications will be sent for all events you want that match those criteria. For example, you can specify source type = cluster, source ID = my-cluster-1 and mycluster2, event categories = Availability, Backup, and severity = ERROR. The subscription will only send notifications for those ERROR events in the Availability and Backup categories for the specified clusters.</p> <p>If you specify both the source type and source IDs, such as source type = cluster and source identifier = my-cluster-1, notifications will be sent for all the cluster events for my-cluster-1. If you specify a source type but do not specify a source identifier, you will receive notice of the events for the objects of that type in your Amazon Web Services account. If you do not specify either the SourceType nor the SourceIdentifier, you will be notified of events generated from all Amazon Redshift sources belonging to your Amazon Web Services account. You must specify a source type if you specify a source ID.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        SubscriptionName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        SnsTopicArn: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'SourceType?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'SourceIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'EventCategories?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'Severity?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'Enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        Action: type("'CreateEventSubscription'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'CreateEventSubscription'"), Version: type("'2012-12-01'") })),
  getActionCreateHsmClientCertificate: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateHsmClientCertificate',
      description:
        '<p>Creates an HSM client certificate that an Amazon Redshift cluster will use to connect to the client\'s HSM in order to store and retrieve the keys used to encrypt the cluster databases.</p> <p>The command returns a public key, which you must store in the HSM. In addition to creating the HSM certificate, you must create an Amazon Redshift HSM configuration that provides a cluster the information needed to store and use encryption keys in the HSM. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-db-encryption.html#working-with-HSM">Hardware Security Modules</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        HsmClientCertificateIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        Action: type("'CreateHsmClientCertificate'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'CreateHsmClientCertificate'"), Version: type("'2012-12-01'") })),
  getActionCreateHsmConfiguration: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateHsmConfiguration',
      description:
        '<p>Creates an HSM configuration that contains the information required by an Amazon Redshift cluster to store and use database encryption keys in a Hardware Security Module (HSM). After creating the HSM configuration, you can specify it as a parameter when creating a cluster. The cluster will then store its encryption keys in the HSM.</p> <p>In addition to creating an HSM configuration, you must also create an HSM client certificate. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-HSM.html">Hardware Security Modules</a> in the Amazon Redshift Cluster Management Guide.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        HsmConfigurationIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Description: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        HsmIpAddress: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        HsmPartitionName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        HsmPartitionPassword: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        HsmServerPublicCertificate: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        Action: type("'CreateHsmConfiguration'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'CreateHsmConfiguration'"), Version: type("'2012-12-01'") })),
  getActionCreateScheduledAction: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateScheduledAction',
      description:
        'Creates a scheduled action. A scheduled action contains a schedule and an Amazon Redshift API action. For example, you can create a schedule of when to run the <code>ResizeCluster</code> API operation. ',
      successDescription: 'Success',
    })
    .input(
      type({
        ScheduledActionName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        TargetAction: type({
          'ResizeCluster?': type(ResizeClusterMessageSchema).and(
            type('unknown').describe(
              'An action that runs a <code>ResizeCluster</code> API operation. ',
            ),
          ),
          'PauseCluster?': type(PauseClusterMessageSchema).and(
            type('unknown').describe(
              'An action that runs a <code>PauseCluster</code> API operation. ',
            ),
          ),
          'ResumeCluster?': type(ResumeClusterMessageSchema).and(
            type('unknown').describe(
              'An action that runs a <code>ResumeCluster</code> API operation. ',
            ),
          ),
        }).describe(
          'The action type that specifies an Amazon Redshift API operation that is supported by the Amazon Redshift scheduler. ',
        ),
        Schedule: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        IamRole: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ScheduledActionDescription?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'StartTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'EndTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'Enable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: type("'CreateScheduledAction'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'CreateScheduledAction'"), Version: type("'2012-12-01'") })),
  getActionCreateSnapshotCopyGrant: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateSnapshotCopyGrant',
      description:
        '<p>Creates a snapshot copy grant that permits Amazon Redshift to use an encrypted symmetric key from Key Management Service (KMS) to encrypt copied snapshots in a destination region.</p> <p> For more information about managing snapshot copy grants, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-db-encryption.html">Amazon Redshift Database Encryption</a> in the <i>Amazon Redshift Cluster Management Guide</i>. </p>',
      successDescription: 'Success',
    })
    .input(
      type({
        SnapshotCopyGrantName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'KmsKeyId?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        Action: type("'CreateSnapshotCopyGrant'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'CreateSnapshotCopyGrant'"), Version: type("'2012-12-01'") })),
  getActionCreateSnapshotSchedule: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateSnapshotSchedule',
      description:
        'Create a snapshot schedule that can be associated to a cluster and which overrides the default system backup schedule. ',
      successDescription: 'Success',
    })
    .input(
      type({
        'ScheduleDefinitions?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'ScheduleIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ScheduleDescription?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'NextInvocations?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        Action: type("'CreateSnapshotSchedule'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'CreateSnapshotSchedule'"), Version: type("'2012-12-01'") })),
  getActionCreateTags: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateTags',
      description:
        '<p>Adds tags to a cluster.</p> <p>A resource can have up to 50 tags. If you try to create more than 50 tags for a resource, you will receive an error and the attempt will fail.</p> <p>If you specify a key that already exists for the resource, the value for that key will be updated with the new value.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        ResourceName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Tags: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        Action: type("'CreateTags'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'CreateTags'"), Version: type("'2012-12-01'") })),
  getActionCreateUsageLimit: oc
    .route({
      method: 'GET',
      path: '/#Action=CreateUsageLimit',
      description:
        'Creates a usage limit for a specified Amazon Redshift feature on a cluster. The usage limit is identified by the returned usage limit identifier.',
      successDescription: 'Success',
    })
    .input(
      type({
        ClusterIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        FeatureType: type("'spectrum' | 'concurrency-scaling' | 'cross-region-datasharing'"),
        LimitType: type("'time' | 'data-scanned'"),
        Amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Period?': type("'daily' | 'weekly' | 'monthly'"),
        'BreachAction?': type("'log' | 'emit-metric' | 'disable'"),
        'Tags?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagSchema).and('unknown')).array(),
        ),
        Action: type("'CreateUsageLimit'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'CreateUsageLimit'"), Version: type("'2012-12-01'") })),
  getActionDeauthorizeDataShare: oc
    .route({
      method: 'GET',
      path: '/#Action=DeauthorizeDataShare',
      description:
        'From a datashare producer account, removes authorization from the specified datashare. ',
      successDescription: 'Success',
    })
    .input(
      type({
        DataShareArn: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        ConsumerIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'DeauthorizeDataShare'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'DeauthorizeDataShare'"), Version: type("'2012-12-01'") })),
  getActionDeleteAuthenticationProfile: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteAuthenticationProfile',
      description: 'Deletes an authentication profile.',
      successDescription: 'Success',
    })
    .input(
      type({
        AuthenticationProfileName: type('string')
          .and(/^[a-zA-Z0-9\-]+$/)
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        Action: type("'DeleteAuthenticationProfile'"),
        Version: type("'2012-12-01'"),
      }),
    ),
  postActionDeleteAuthenticationProfile: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteAuthenticationProfile',
      description: 'Deletes an authentication profile.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'DeleteAuthenticationProfile'"), Version: type("'2012-12-01'") })),
  getActionDeleteCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteCluster',
      description:
        '<p>Deletes a previously provisioned cluster without its final snapshot being created. A successful response from the web service indicates that the request was received correctly. Use <a>DescribeClusters</a> to monitor the status of the deletion. The delete operation cannot be canceled or reverted once submitted. For more information about managing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html">Amazon Redshift Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p> <p>If you want to shut down the cluster and retain it for future use, set <i>SkipFinalClusterSnapshot</i> to <code>false</code> and specify a name for <i>FinalClusterSnapshotIdentifier</i>. You can later restore this snapshot to resume using the cluster. If a final cluster snapshot is requested, the status of the cluster will be "final-snapshot" while the snapshot is being taken, then it\'s "deleting" once Amazon Redshift begins deleting the cluster. </p> <p> For more information about managing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html">Amazon Redshift Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        ClusterIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'SkipFinalClusterSnapshot?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'FinalClusterSnapshotIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'FinalClusterSnapshotRetentionPeriod?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        Action: type("'DeleteCluster'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'DeleteCluster'"), Version: type("'2012-12-01'") })),
  getActionDeleteClusterParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteClusterParameterGroup',
      description:
        '<p>Deletes a specified Amazon Redshift parameter group.</p> <note> <p>You cannot delete a parameter group if it is associated with a cluster.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      type({
        ParameterGroupName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'DeleteClusterParameterGroup'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'DeleteClusterParameterGroup'"), Version: type("'2012-12-01'") })),
  getActionDeleteClusterSecurityGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteClusterSecurityGroup',
      description:
        '<p>Deletes an Amazon Redshift security group.</p> <note> <p>You cannot delete a security group that is associated with any clusters. You cannot delete the default security group.</p> </note> <p> For information about managing security groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-security-groups.html">Amazon Redshift Cluster Security Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        ClusterSecurityGroupName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'DeleteClusterSecurityGroup'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'DeleteClusterSecurityGroup'"), Version: type("'2012-12-01'") })),
  getActionDeleteClusterSnapshot: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteClusterSnapshot',
      description:
        '<p>Deletes the specified manual snapshot. The snapshot must be in the <code>available</code> state, with no other users authorized to access the snapshot. </p> <p>Unlike automated snapshots, manual snapshots are retained even after you delete your cluster. Amazon Redshift does not delete your manual snapshots. You must delete manual snapshot explicitly to avoid getting charged. If other accounts are authorized to access the snapshot, you must revoke all of the authorizations before you can delete the snapshot.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        SnapshotIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'SnapshotClusterIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'DeleteClusterSnapshot'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'DeleteClusterSnapshot'"), Version: type("'2012-12-01'") })),
  getActionDeleteClusterSubnetGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteClusterSubnetGroup',
      description: 'Deletes the specified cluster subnet group.',
      successDescription: 'Success',
    })
    .input(
      type({
        ClusterSubnetGroupName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'DeleteClusterSubnetGroup'"),
        Version: type("'2012-12-01'"),
      }),
    ),
  postActionDeleteClusterSubnetGroup: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteClusterSubnetGroup',
      description: 'Deletes the specified cluster subnet group.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'DeleteClusterSubnetGroup'"), Version: type("'2012-12-01'") })),
  getActionDeleteEndpointAccess: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteEndpointAccess',
      description: 'Deletes a Redshift-managed VPC endpoint.',
      successDescription: 'Success',
    })
    .input(
      type({
        EndpointName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'DeleteEndpointAccess'"),
        Version: type("'2012-12-01'"),
      }),
    ),
  postActionDeleteEndpointAccess: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteEndpointAccess',
      description: 'Deletes a Redshift-managed VPC endpoint.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'DeleteEndpointAccess'"), Version: type("'2012-12-01'") })),
  getActionDeleteEventSubscription: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteEventSubscription',
      description: 'Deletes an Amazon Redshift event notification subscription.',
      successDescription: 'Success',
    })
    .input(
      type({
        SubscriptionName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'DeleteEventSubscription'"),
        Version: type("'2012-12-01'"),
      }),
    ),
  postActionDeleteEventSubscription: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteEventSubscription',
      description: 'Deletes an Amazon Redshift event notification subscription.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'DeleteEventSubscription'"), Version: type("'2012-12-01'") })),
  getActionDeleteHsmClientCertificate: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteHsmClientCertificate',
      description: 'Deletes the specified HSM client certificate.',
      successDescription: 'Success',
    })
    .input(
      type({
        HsmClientCertificateIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'DeleteHsmClientCertificate'"),
        Version: type("'2012-12-01'"),
      }),
    ),
  postActionDeleteHsmClientCertificate: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteHsmClientCertificate',
      description: 'Deletes the specified HSM client certificate.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'DeleteHsmClientCertificate'"), Version: type("'2012-12-01'") })),
  getActionDeleteHsmConfiguration: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteHsmConfiguration',
      description: 'Deletes the specified Amazon Redshift HSM configuration.',
      successDescription: 'Success',
    })
    .input(
      type({
        HsmConfigurationIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'DeleteHsmConfiguration'"),
        Version: type("'2012-12-01'"),
      }),
    ),
  postActionDeleteHsmConfiguration: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteHsmConfiguration',
      description: 'Deletes the specified Amazon Redshift HSM configuration.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'DeleteHsmConfiguration'"), Version: type("'2012-12-01'") })),
  getActionDeletePartner: oc
    .route({
      method: 'GET',
      path: '/#Action=DeletePartner',
      description:
        "Deletes a partner integration from a cluster. Data can still flow to the cluster until the integration is deleted at the partner's website.",
      successDescription: 'Success',
    })
    .input(
      type({
        AccountId: type('string')
          .and(/^[0-9]+$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        ClusterIdentifier: type('string')
          .and(/^[a-zA-Z0-9\-]+$/)
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        DatabaseName: type('string')
          .and(/^[\p{L}_][\p{L}\p{N}@$#_]+$/u)
          .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters')),
        PartnerName: type('string')
          .and(/^[a-zA-Z0-9\-_]+$/)
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        Action: type("'DeletePartner'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'DeletePartner'"), Version: type("'2012-12-01'") })),
  getActionDeleteScheduledAction: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteScheduledAction',
      description: 'Deletes a scheduled action. ',
      successDescription: 'Success',
    })
    .input(
      type({
        ScheduledActionName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'DeleteScheduledAction'"),
        Version: type("'2012-12-01'"),
      }),
    ),
  postActionDeleteScheduledAction: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteScheduledAction',
      description: 'Deletes a scheduled action. ',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'DeleteScheduledAction'"), Version: type("'2012-12-01'") })),
  getActionDeleteSnapshotCopyGrant: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteSnapshotCopyGrant',
      description: 'Deletes the specified snapshot copy grant.',
      successDescription: 'Success',
    })
    .input(
      type({
        SnapshotCopyGrantName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'DeleteSnapshotCopyGrant'"),
        Version: type("'2012-12-01'"),
      }),
    ),
  postActionDeleteSnapshotCopyGrant: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteSnapshotCopyGrant',
      description: 'Deletes the specified snapshot copy grant.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'DeleteSnapshotCopyGrant'"), Version: type("'2012-12-01'") })),
  getActionDeleteSnapshotSchedule: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteSnapshotSchedule',
      description: 'Deletes a snapshot schedule.',
      successDescription: 'Success',
    })
    .input(
      type({
        ScheduleIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'DeleteSnapshotSchedule'"),
        Version: type("'2012-12-01'"),
      }),
    ),
  postActionDeleteSnapshotSchedule: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteSnapshotSchedule',
      description: 'Deletes a snapshot schedule.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'DeleteSnapshotSchedule'"), Version: type("'2012-12-01'") })),
  getActionDeleteTags: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteTags',
      description:
        'Deletes tags from a resource. You must provide the ARN of the resource from which you want to delete the tag or tags.',
      successDescription: 'Success',
    })
    .input(
      type({
        ResourceName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        TagKeys: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        Action: type("'DeleteTags'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'DeleteTags'"), Version: type("'2012-12-01'") })),
  getActionDeleteUsageLimit: oc
    .route({
      method: 'GET',
      path: '/#Action=DeleteUsageLimit',
      description: 'Deletes a usage limit from a cluster.',
      successDescription: 'Success',
    })
    .input(
      type({
        UsageLimitId: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'DeleteUsageLimit'"),
        Version: type("'2012-12-01'"),
      }),
    ),
  postActionDeleteUsageLimit: oc
    .route({
      method: 'POST',
      path: '/#Action=DeleteUsageLimit',
      description: 'Deletes a usage limit from a cluster.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'DeleteUsageLimit'"), Version: type("'2012-12-01'") })),
  getActionDescribeAccountAttributes: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeAccountAttributes',
      description: 'Returns a list of attributes attached to an account',
      successDescription: 'Success',
    })
    .input(
      type({
        'AttributeNames?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        Action: type("'DescribeAccountAttributes'"),
        Version: type("'2012-12-01'"),
      }),
    ),
  postActionDescribeAccountAttributes: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeAccountAttributes',
      description: 'Returns a list of attributes attached to an account',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'DescribeAccountAttributes'"), Version: type("'2012-12-01'") })),
  getActionDescribeAuthenticationProfiles: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeAuthenticationProfiles',
      description: 'Describes an authentication profile.',
      successDescription: 'Success',
    })
    .input(
      type({
        'AuthenticationProfileName?': type('string')
          .and(/^[a-zA-Z0-9\-]+$/)
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        Action: type("'DescribeAuthenticationProfiles'"),
        Version: type("'2012-12-01'"),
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
      type({ Action: type("'DescribeAuthenticationProfiles'"), Version: type("'2012-12-01'") }),
    ),
  getActionDescribeClusterDbRevisions: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeClusterDbRevisions',
      description: 'Returns an array of <code>ClusterDbRevision</code> objects.',
      successDescription: 'Success',
    })
    .input(
      type({
        'ClusterIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'DescribeClusterDbRevisions'"),
        Version: type("'2012-12-01'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeClusterDbRevisions'"),
        Version: type("'2012-12-01'"),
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
      type({
        'ParameterGroupName?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'TagKeys?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'TagValues?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        Action: type("'DescribeClusterParameterGroups'"),
        Version: type("'2012-12-01'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeClusterParameterGroups'"),
        Version: type("'2012-12-01'"),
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
      type({
        ParameterGroupName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'Source?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'DescribeClusterParameters'"),
        Version: type("'2012-12-01'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeClusterParameters'"),
        Version: type("'2012-12-01'"),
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
      type({
        'ClusterSecurityGroupName?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'TagKeys?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'TagValues?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        Action: type("'DescribeClusterSecurityGroups'"),
        Version: type("'2012-12-01'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeClusterSecurityGroups'"),
        Version: type("'2012-12-01'"),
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
      type({
        'ClusterIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'SnapshotIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'SnapshotArn?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'SnapshotType?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'StartTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'EndTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'OwnerAccount?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'TagKeys?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'TagValues?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'ClusterExists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'SortingEntities?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(SnapshotSortingEntitySchema).and('unknown')).array(),
        ),
        Action: type("'DescribeClusterSnapshots'"),
        Version: type("'2012-12-01'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeClusterSnapshots'"),
        Version: type("'2012-12-01'"),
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
      type({
        'ClusterSubnetGroupName?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'TagKeys?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'TagValues?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        Action: type("'DescribeClusterSubnetGroups'"),
        Version: type("'2012-12-01'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeClusterSubnetGroups'"),
        Version: type("'2012-12-01'"),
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
      type({
        'MaintenanceTrackName?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'DescribeClusterTracks'"),
        Version: type("'2012-12-01'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeClusterTracks'"),
        Version: type("'2012-12-01'"),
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
      type({
        'ClusterVersion?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ClusterParameterGroupFamily?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'DescribeClusterVersions'"),
        Version: type("'2012-12-01'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeClusterVersions'"),
        Version: type("'2012-12-01'"),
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
      type({
        'ClusterIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'TagKeys?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'TagValues?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        Action: type("'DescribeClusters'"),
        Version: type("'2012-12-01'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeClusters'"),
        Version: type("'2012-12-01'"),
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
      type({
        'DataShareArn?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'DescribeDataShares'"),
        Version: type("'2012-12-01'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeDataShares'"),
        Version: type("'2012-12-01'"),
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
      type({
        'ConsumerArn?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'Status?': type("'ACTIVE' | 'AVAILABLE'"),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'DescribeDataSharesForConsumer'"),
        Version: type("'2012-12-01'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeDataSharesForConsumer'"),
        Version: type("'2012-12-01'"),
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
      type({
        'ProducerArn?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'Status?': type(
          "'ACTIVE' | 'AUTHORIZED' | 'PENDING_AUTHORIZATION' | 'DEAUTHORIZED' | 'REJECTED'",
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'DescribeDataSharesForProducer'"),
        Version: type("'2012-12-01'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeDataSharesForProducer'"),
        Version: type("'2012-12-01'"),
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
      type({
        ParameterGroupFamily: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'DescribeDefaultClusterParameters'"),
        Version: type("'2012-12-01'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeDefaultClusterParameters'"),
        Version: type("'2012-12-01'"),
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
      type({
        'ClusterIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ResourceOwner?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'EndpointName?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'VpcId?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'DescribeEndpointAccess'"),
        Version: type("'2012-12-01'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeEndpointAccess'"),
        Version: type("'2012-12-01'"),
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
      type({
        'ClusterIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'Account?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'Grantee?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'DescribeEndpointAuthorization'"),
        Version: type("'2012-12-01'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeEndpointAuthorization'"),
        Version: type("'2012-12-01'"),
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
      type({
        'SourceType?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'DescribeEventCategories'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'DescribeEventCategories'"), Version: type("'2012-12-01'") })),
  getActionDescribeEventSubscriptions: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeEventSubscriptions',
      description:
        '<p>Lists descriptions of all the Amazon Redshift event notification subscriptions for a customer account. If you specify a subscription name, lists the description for that subscription.</p> <p>If you specify both tag keys and tag values in the same request, Amazon Redshift returns all event notification subscriptions that match any combination of the specified keys and values. For example, if you have <code>owner</code> and <code>environment</code> for tag keys, and <code>admin</code> and <code>test</code> for tag values, all subscriptions that have any combination of those values are returned.</p> <p>If both tag keys and values are omitted from the request, subscriptions are returned regardless of whether they have tag keys or values associated with them.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        'SubscriptionName?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'TagKeys?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'TagValues?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        Action: type("'DescribeEventSubscriptions'"),
        Version: type("'2012-12-01'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeEventSubscriptions'"),
        Version: type("'2012-12-01'"),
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
      type({
        'SourceIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'SourceType?': type(
          "'cluster' | 'cluster-parameter-group' | 'cluster-security-group' | 'cluster-snapshot' | 'scheduled-action'",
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
        'Marker?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'DescribeEvents'"),
        Version: type("'2012-12-01'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeEvents'"),
        Version: type("'2012-12-01'"),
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
      type({
        'HsmClientCertificateIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'TagKeys?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'TagValues?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        Action: type("'DescribeHsmClientCertificates'"),
        Version: type("'2012-12-01'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeHsmClientCertificates'"),
        Version: type("'2012-12-01'"),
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
      type({
        'HsmConfigurationIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'TagKeys?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'TagValues?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        Action: type("'DescribeHsmConfigurations'"),
        Version: type("'2012-12-01'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeHsmConfigurations'"),
        Version: type("'2012-12-01'"),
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
      type({
        ClusterIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'DescribeLoggingStatus'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'DescribeLoggingStatus'"), Version: type("'2012-12-01'") })),
  getActionDescribeNodeConfigurationOptions: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeNodeConfigurationOptions',
      description:
        'Returns properties of possible node configurations such as node type, number of nodes, and disk usage for the specified action type.',
      successDescription: 'Success',
    })
    .input(
      type({
        ActionType: type("'restore-cluster' | 'recommend-node-config' | 'resize-cluster'"),
        'ClusterIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'SnapshotIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'SnapshotArn?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'OwnerAccount?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'Filter?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(NodeConfigurationOptionsFilterSchema).and('unknown')).array(),
        ),
        'Marker?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        Action: type("'DescribeNodeConfigurationOptions'"),
        Version: type("'2012-12-01'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeNodeConfigurationOptions'"),
        Version: type("'2012-12-01'"),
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
      type({
        'ClusterVersion?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'NodeType?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'DescribeOrderableClusterOptions'"),
        Version: type("'2012-12-01'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeOrderableClusterOptions'"),
        Version: type("'2012-12-01'"),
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
      type({
        AccountId: type('string')
          .and(/^[0-9]+$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        ClusterIdentifier: type('string')
          .and(/^[a-zA-Z0-9\-]+$/)
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        'DatabaseName?': type('string')
          .and(/^[\p{L}_][\p{L}\p{N}@$#_]+$/u)
          .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters')),
        'PartnerName?': type('string')
          .and(/^[a-zA-Z0-9\-_]+$/)
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        Action: type("'DescribePartners'"),
        Version: type("'2012-12-01'"),
      }),
    ),
  postActionDescribePartners: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribePartners',
      description: 'Returns information about the partner integrations defined for a cluster.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'DescribePartners'"), Version: type("'2012-12-01'") })),
  getActionDescribeReservedNodeExchangeStatus: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeReservedNodeExchangeStatus',
      description:
        'Returns exchange status details and associated metadata for a reserved-node exchange. Statuses include such values as in progress and requested.',
      successDescription: 'Success',
    })
    .input(
      type({
        'ReservedNodeId?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ReservedNodeExchangeRequestId?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'DescribeReservedNodeExchangeStatus'"),
        Version: type("'2012-12-01'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeReservedNodeExchangeStatus'"),
        Version: type("'2012-12-01'"),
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
      type({
        'ReservedNodeOfferingId?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'DescribeReservedNodeOfferings'"),
        Version: type("'2012-12-01'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeReservedNodeOfferings'"),
        Version: type("'2012-12-01'"),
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
      type({
        'ReservedNodeId?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'DescribeReservedNodes'"),
        Version: type("'2012-12-01'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeReservedNodes'"),
        Version: type("'2012-12-01'"),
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
      type({
        ClusterIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'DescribeResize'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'DescribeResize'"), Version: type("'2012-12-01'") })),
  getActionDescribeScheduledActions: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeScheduledActions',
      description: 'Describes properties of scheduled actions. ',
      successDescription: 'Success',
    })
    .input(
      type({
        'ScheduledActionName?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'TargetActionType?': type("'ResizeCluster' | 'PauseCluster' | 'ResumeCluster'"),
        'StartTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'EndTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'Active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'Filters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ScheduledActionFilterSchema).and('unknown')).array(),
        ),
        'Marker?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        Action: type("'DescribeScheduledActions'"),
        Version: type("'2012-12-01'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeScheduledActions'"),
        Version: type("'2012-12-01'"),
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
      type({
        'SnapshotCopyGrantName?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'TagKeys?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'TagValues?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        Action: type("'DescribeSnapshotCopyGrants'"),
        Version: type("'2012-12-01'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeSnapshotCopyGrants'"),
        Version: type("'2012-12-01'"),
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
      type({
        'ClusterIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ScheduleIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'TagKeys?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'TagValues?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'Marker?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        Action: type("'DescribeSnapshotSchedules'"),
        Version: type("'2012-12-01'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeSnapshotSchedules'"),
        Version: type("'2012-12-01'"),
      }),
    ),
  getActionDescribeStorage: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeStorage',
      description: 'Returns account level backups storage size and provisional storage.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'DescribeStorage'"), Version: type("'2012-12-01'") })),
  postActionDescribeStorage: oc
    .route({
      method: 'POST',
      path: '/#Action=DescribeStorage',
      description: 'Returns account level backups storage size and provisional storage.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'DescribeStorage'"), Version: type("'2012-12-01'") })),
  getActionDescribeTableRestoreStatus: oc
    .route({
      method: 'GET',
      path: '/#Action=DescribeTableRestoreStatus',
      description:
        "Lists the status of one or more table restore requests made using the <a>RestoreTableFromClusterSnapshot</a> API action. If you don't specify a value for the <code>TableRestoreRequestId</code> parameter, then <code>DescribeTableRestoreStatus</code> returns the status of all table restore requests ordered by the date and time of the request in ascending order. Otherwise <code>DescribeTableRestoreStatus</code> returns the status of the table specified by <code>TableRestoreRequestId</code>.",
      successDescription: 'Success',
    })
    .input(
      type({
        'ClusterIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'TableRestoreRequestId?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'DescribeTableRestoreStatus'"),
        Version: type("'2012-12-01'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeTableRestoreStatus'"),
        Version: type("'2012-12-01'"),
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
      type({
        'ResourceName?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ResourceType?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'TagKeys?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'TagValues?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        Action: type("'DescribeTags'"),
        Version: type("'2012-12-01'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeTags'"),
        Version: type("'2012-12-01'"),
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
      type({
        'UsageLimitId?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ClusterIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'FeatureType?': type("'spectrum' | 'concurrency-scaling' | 'cross-region-datasharing'"),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'TagKeys?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'TagValues?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        Action: type("'DescribeUsageLimits'"),
        Version: type("'2012-12-01'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'DescribeUsageLimits'"),
        Version: type("'2012-12-01'"),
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
      type({
        ClusterIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'DisableLogging'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'DisableLogging'"), Version: type("'2012-12-01'") })),
  getActionDisableSnapshotCopy: oc
    .route({
      method: 'GET',
      path: '/#Action=DisableSnapshotCopy',
      description:
        '<p>Disables the automatic copying of snapshots from one region to another region for a specified cluster.</p> <p>If your cluster and its snapshots are encrypted using an encrypted symmetric key from Key Management Service, use <a>DeleteSnapshotCopyGrant</a> to delete the grant that grants Amazon Redshift permission to the key in the destination region. </p>',
      successDescription: 'Success',
    })
    .input(
      type({
        ClusterIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'DisableSnapshotCopy'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'DisableSnapshotCopy'"), Version: type("'2012-12-01'") })),
  getActionDisassociateDataShareConsumer: oc
    .route({
      method: 'GET',
      path: '/#Action=DisassociateDataShareConsumer',
      description:
        'From a datashare consumer account, remove association for the specified datashare. ',
      successDescription: 'Success',
    })
    .input(
      type({
        DataShareArn: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'DisassociateEntireAccount?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'ConsumerArn?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ConsumerRegion?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'DisassociateDataShareConsumer'"),
        Version: type("'2012-12-01'"),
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
      type({ Action: type("'DisassociateDataShareConsumer'"), Version: type("'2012-12-01'") }),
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
      type({
        ClusterIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'BucketName?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'S3KeyPrefix?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'LogDestinationType?': type("'s3' | 'cloudwatch'"),
        'LogExports?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
        ),
        Action: type("'EnableLogging'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'EnableLogging'"), Version: type("'2012-12-01'") })),
  getActionEnableSnapshotCopy: oc
    .route({
      method: 'GET',
      path: '/#Action=EnableSnapshotCopy',
      description:
        'Enables the automatic copy of snapshots from one region to another region for a specified cluster.',
      successDescription: 'Success',
    })
    .input(
      type({
        ClusterIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        DestinationRegion: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'RetentionPeriod?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'SnapshotCopyGrantName?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ManualSnapshotRetentionPeriod?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        Action: type("'EnableSnapshotCopy'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'EnableSnapshotCopy'"), Version: type("'2012-12-01'") })),
  getActionGetClusterCredentials: oc
    .route({
      method: 'GET',
      path: '/#Action=GetClusterCredentials',
      description:
        '<p>Returns a database user name and temporary password with temporary authorization to log on to an Amazon Redshift database. The action returns the database user name prefixed with <code>IAM:</code> if <code>AutoCreate</code> is <code>False</code> or <code>IAMA:</code> if <code>AutoCreate</code> is <code>True</code>. You can optionally specify one or more database user groups that the user will join at log on. By default, the temporary credentials expire in 900 seconds. You can optionally specify a duration between 900 seconds (15 minutes) and 3600 seconds (60 minutes). For more information, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/generating-user-credentials.html">Using IAM Authentication to Generate Database User Credentials</a> in the Amazon Redshift Cluster Management Guide.</p> <p>The Identity and Access Management (IAM) user or role that runs GetClusterCredentials must have an IAM policy attached that allows access to all necessary actions and resources. For more information about permissions, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/redshift-iam-access-control-identity-based.html#redshift-policy-resources.getclustercredentials-resources">Resource Policies for GetClusterCredentials</a> in the Amazon Redshift Cluster Management Guide.</p> <p>If the <code>DbGroups</code> parameter is specified, the IAM policy must allow the <code>redshift:JoinGroup</code> action with access to the listed <code>dbgroups</code>. </p> <p>In addition, if the <code>AutoCreate</code> parameter is set to <code>True</code>, then the policy must include the <code>redshift:CreateClusterUser</code> permission.</p> <p>If the <code>DbName</code> parameter is specified, the IAM policy must allow access to the resource <code>dbname</code> for the specified database name. </p>',
      successDescription: 'Success',
    })
    .input(
      type({
        DbUser: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'DbName?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        ClusterIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'DurationSeconds?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'AutoCreate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'DbGroups?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        Action: type("'GetClusterCredentials'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'GetClusterCredentials'"), Version: type("'2012-12-01'") })),
  getActionGetClusterCredentialsWithIAM: oc
    .route({
      method: 'GET',
      path: '/#Action=GetClusterCredentialsWithIAM',
      description:
        '<p>Returns a database user name and temporary password with temporary authorization to log in to an Amazon Redshift database. The database user is mapped 1:1 to the source Identity and Access Management (IAM) identity. For more information about IAM identities, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id.html">IAM Identities (users, user groups, and roles)</a> in the Amazon Web Services Identity and Access Management User Guide.</p> <p>The Identity and Access Management (IAM) identity that runs this operation must have an IAM policy attached that allows access to all necessary actions and resources. For more information about permissions, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/redshift-iam-access-control-identity-based.html">Using identity-based policies (IAM policies)</a> in the Amazon Redshift Cluster Management Guide. </p>',
      successDescription: 'Success',
    })
    .input(
      type({
        'DbName?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        ClusterIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'DurationSeconds?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        Action: type("'GetClusterCredentialsWithIAM'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'GetClusterCredentialsWithIAM'"), Version: type("'2012-12-01'") })),
  getActionGetReservedNodeExchangeConfigurationOptions: oc
    .route({
      method: 'GET',
      path: '/#Action=GetReservedNodeExchangeConfigurationOptions',
      description:
        'Gets the configuration options for the reserved-node exchange. These options include information about the source reserved node and target reserved node offering. Details include the node type, the price, the node count, and the offering type.',
      successDescription: 'Success',
    })
    .input(
      type({
        ActionType: type("'restore-cluster' | 'resize-cluster'"),
        'ClusterIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'SnapshotIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'GetReservedNodeExchangeConfigurationOptions'"),
        Version: type("'2012-12-01'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'GetReservedNodeExchangeConfigurationOptions'"),
        Version: type("'2012-12-01'"),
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
      type({
        ReservedNodeId: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'GetReservedNodeExchangeOfferings'"),
        Version: type("'2012-12-01'"),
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
      type({
        'MaxRecords?': type('string'),
        'Marker?': type('string'),
        Action: type("'GetReservedNodeExchangeOfferings'"),
        Version: type("'2012-12-01'"),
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
      type({
        ClusterIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'AquaConfigurationStatus?': type("'enabled' | 'disabled' | 'auto'"),
        Action: type("'ModifyAquaConfiguration'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'ModifyAquaConfiguration'"), Version: type("'2012-12-01'") })),
  getActionModifyAuthenticationProfile: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyAuthenticationProfile',
      description: 'Modifies an authentication profile.',
      successDescription: 'Success',
    })
    .input(
      type({
        AuthenticationProfileName: type('string')
          .and(/^[a-zA-Z0-9\-]+$/)
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        AuthenticationProfileContent: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'ModifyAuthenticationProfile'"),
        Version: type("'2012-12-01'"),
      }),
    ),
  postActionModifyAuthenticationProfile: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyAuthenticationProfile',
      description: 'Modifies an authentication profile.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'ModifyAuthenticationProfile'"), Version: type("'2012-12-01'") })),
  getActionModifyCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyCluster',
      description:
        '<p>Modifies the settings for a cluster.</p> <p>You can also change node type and the number of nodes to scale up or down the cluster. When resizing a cluster, you must specify both the number of nodes and the node type even if one of the parameters does not change.</p> <p>You can add another security or parameter group, or change the admin user password. Resetting a cluster password or modifying the security groups associated with a cluster do not need a reboot. However, modifying a parameter group requires a reboot for parameters to take effect. For more information about managing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html">Amazon Redshift Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        ClusterIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ClusterType?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'NodeType?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'NumberOfNodes?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ClusterSecurityGroups?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'VpcSecurityGroupIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'MasterUserPassword?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ClusterParameterGroupName?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'AutomatedSnapshotRetentionPeriod?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ManualSnapshotRetentionPeriod?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'PreferredMaintenanceWindow?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ClusterVersion?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'AllowVersionUpgrade?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'HsmClientCertificateIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'HsmConfigurationIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'NewClusterIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'PubliclyAccessible?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'ElasticIp?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'EnhancedVpcRouting?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'MaintenanceTrackName?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'Encrypted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'KmsKeyId?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'AvailabilityZoneRelocation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'AvailabilityZone?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'Port?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        Action: type("'ModifyCluster'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'ModifyCluster'"), Version: type("'2012-12-01'") })),
  getActionModifyClusterDbRevision: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyClusterDbRevision',
      description:
        'Modifies the database revision of a cluster. The database revision is a unique revision of the database running in a cluster.',
      successDescription: 'Success',
    })
    .input(
      type({
        ClusterIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        RevisionTarget: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'ModifyClusterDbRevision'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'ModifyClusterDbRevision'"), Version: type("'2012-12-01'") })),
  getActionModifyClusterIamRoles: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyClusterIamRoles',
      description:
        '<p>Modifies the list of Identity and Access Management (IAM) roles that can be used by the cluster to access other Amazon Web Services services.</p> <p>The maximum number of IAM roles that you can associate is subject to a quota. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/amazon-redshift-limits.html">Quotas and limits</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        ClusterIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'AddIamRoles?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'RemoveIamRoles?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'DefaultIamRoleArn?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'ModifyClusterIamRoles'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'ModifyClusterIamRoles'"), Version: type("'2012-12-01'") })),
  getActionModifyClusterMaintenance: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyClusterMaintenance',
      description: 'Modifies the maintenance settings of a cluster.',
      successDescription: 'Success',
    })
    .input(
      type({
        ClusterIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'DeferMaintenance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'DeferMaintenanceIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'DeferMaintenanceStartTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'DeferMaintenanceEndTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'DeferMaintenanceDuration?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        Action: type("'ModifyClusterMaintenance'"),
        Version: type("'2012-12-01'"),
      }),
    ),
  postActionModifyClusterMaintenance: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyClusterMaintenance',
      description: 'Modifies the maintenance settings of a cluster.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'ModifyClusterMaintenance'"), Version: type("'2012-12-01'") })),
  getActionModifyClusterParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyClusterParameterGroup',
      description:
        '<p>Modifies the parameters of a parameter group. For the parameters parameter, it can\'t contain ASCII characters.</p> <p> For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        ParameterGroupName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Parameters: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ParameterSchema).and('unknown')).array(),
        ),
        Action: type("'ModifyClusterParameterGroup'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'ModifyClusterParameterGroup'"), Version: type("'2012-12-01'") })),
  getActionModifyClusterSnapshot: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyClusterSnapshot',
      description:
        '<p>Modifies the settings for a snapshot.</p> <p>This exanmple modifies the manual retention period setting for a cluster snapshot.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        SnapshotIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ManualSnapshotRetentionPeriod?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: type("'ModifyClusterSnapshot'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'ModifyClusterSnapshot'"), Version: type("'2012-12-01'") })),
  getActionModifyClusterSnapshotSchedule: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyClusterSnapshotSchedule',
      description: 'Modifies a snapshot schedule for a cluster.',
      successDescription: 'Success',
    })
    .input(
      type({
        ClusterIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ScheduleIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'DisassociateSchedule?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        Action: type("'ModifyClusterSnapshotSchedule'"),
        Version: type("'2012-12-01'"),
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
      type({ Action: type("'ModifyClusterSnapshotSchedule'"), Version: type("'2012-12-01'") }),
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
      type({
        ClusterSubnetGroupName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'Description?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        SubnetIds: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        Action: type("'ModifyClusterSubnetGroup'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'ModifyClusterSubnetGroup'"), Version: type("'2012-12-01'") })),
  getActionModifyEndpointAccess: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyEndpointAccess',
      description: 'Modifies a Redshift-managed VPC endpoint.',
      successDescription: 'Success',
    })
    .input(
      type({
        EndpointName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'VpcSecurityGroupIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        Action: type("'ModifyEndpointAccess'"),
        Version: type("'2012-12-01'"),
      }),
    ),
  postActionModifyEndpointAccess: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyEndpointAccess',
      description: 'Modifies a Redshift-managed VPC endpoint.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'ModifyEndpointAccess'"), Version: type("'2012-12-01'") })),
  getActionModifyEventSubscription: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyEventSubscription',
      description: 'Modifies an existing Amazon Redshift event notification subscription.',
      successDescription: 'Success',
    })
    .input(
      type({
        SubscriptionName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'SnsTopicArn?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'SourceType?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'SourceIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'EventCategories?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'Severity?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'Enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: type("'ModifyEventSubscription'"),
        Version: type("'2012-12-01'"),
      }),
    ),
  postActionModifyEventSubscription: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyEventSubscription',
      description: 'Modifies an existing Amazon Redshift event notification subscription.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'ModifyEventSubscription'"), Version: type("'2012-12-01'") })),
  getActionModifyScheduledAction: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyScheduledAction',
      description: 'Modifies a scheduled action. ',
      successDescription: 'Success',
    })
    .input(
      type({
        ScheduledActionName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'TargetAction?': type({
          'ResizeCluster?': type(ResizeClusterMessageSchema).and(
            type('unknown').describe(
              'An action that runs a <code>ResizeCluster</code> API operation. ',
            ),
          ),
          'PauseCluster?': type(PauseClusterMessageSchema).and(
            type('unknown').describe(
              'An action that runs a <code>PauseCluster</code> API operation. ',
            ),
          ),
          'ResumeCluster?': type(ResumeClusterMessageSchema).and(
            type('unknown').describe(
              'An action that runs a <code>ResumeCluster</code> API operation. ',
            ),
          ),
        }).describe(
          'The action type that specifies an Amazon Redshift API operation that is supported by the Amazon Redshift scheduler. ',
        ),
        'Schedule?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'IamRole?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ScheduledActionDescription?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'StartTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'EndTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'Enable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: type("'ModifyScheduledAction'"),
        Version: type("'2012-12-01'"),
      }),
    ),
  postActionModifyScheduledAction: oc
    .route({
      method: 'POST',
      path: '/#Action=ModifyScheduledAction',
      description: 'Modifies a scheduled action. ',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'ModifyScheduledAction'"), Version: type("'2012-12-01'") })),
  getActionModifySnapshotCopyRetentionPeriod: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifySnapshotCopyRetentionPeriod',
      description:
        'Modifies the number of days to retain snapshots in the destination Amazon Web Services Region after they are copied from the source Amazon Web Services Region. By default, this operation only changes the retention period of copied automated snapshots. The retention periods for both new and existing copied automated snapshots are updated with the new retention period. You can set the manual option to change only the retention periods of copied manual snapshots. If you set this option, only newly copied manual snapshots have the new retention period. ',
      successDescription: 'Success',
    })
    .input(
      type({
        ClusterIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        RetentionPeriod: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Manual?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: type("'ModifySnapshotCopyRetentionPeriod'"),
        Version: type("'2012-12-01'"),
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
      type({ Action: type("'ModifySnapshotCopyRetentionPeriod'"), Version: type("'2012-12-01'") }),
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
      type({
        ScheduleIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        ScheduleDefinitions: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        Action: type("'ModifySnapshotSchedule'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'ModifySnapshotSchedule'"), Version: type("'2012-12-01'") })),
  getActionModifyUsageLimit: oc
    .route({
      method: 'GET',
      path: '/#Action=ModifyUsageLimit',
      description:
        "Modifies a usage limit in a cluster. You can't modify the feature type or period of a usage limit.",
      successDescription: 'Success',
    })
    .input(
      type({
        UsageLimitId: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'Amount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'BreachAction?': type("'log' | 'emit-metric' | 'disable'"),
        Action: type("'ModifyUsageLimit'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'ModifyUsageLimit'"), Version: type("'2012-12-01'") })),
  getActionPauseCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=PauseCluster',
      description: 'Pauses a cluster.',
      successDescription: 'Success',
    })
    .input(
      type({
        ClusterIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'PauseCluster'"),
        Version: type("'2012-12-01'"),
      }),
    ),
  postActionPauseCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=PauseCluster',
      description: 'Pauses a cluster.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'PauseCluster'"), Version: type("'2012-12-01'") })),
  getActionPurchaseReservedNodeOffering: oc
    .route({
      method: 'GET',
      path: '/#Action=PurchaseReservedNodeOffering',
      description:
        '<p>Allows you to purchase reserved nodes. Amazon Redshift offers a predefined set of reserved node offerings. You can purchase one or more of the offerings. You can call the <a>DescribeReservedNodeOfferings</a> API to obtain the available reserved node offerings. You can call this API by providing a specific reserved node offering and the number of nodes you want to reserve. </p> <p> For more information about reserved node offerings, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/purchase-reserved-node-instance.html">Purchasing Reserved Nodes</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        ReservedNodeOfferingId: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'NodeCount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        Action: type("'PurchaseReservedNodeOffering'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'PurchaseReservedNodeOffering'"), Version: type("'2012-12-01'") })),
  getActionRebootCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=RebootCluster',
      description:
        'Reboots a cluster. This action is taken as soon as possible. It results in a momentary outage to the cluster, during which the cluster status is set to <code>rebooting</code>. A cluster event is created when the reboot is completed. Any pending cluster modifications (see <a>ModifyCluster</a>) are applied at this reboot. For more information about managing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html">Amazon Redshift Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>. ',
      successDescription: 'Success',
    })
    .input(
      type({
        ClusterIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'RebootCluster'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'RebootCluster'"), Version: type("'2012-12-01'") })),
  getActionRejectDataShare: oc
    .route({
      method: 'GET',
      path: '/#Action=RejectDataShare',
      description: 'From a datashare consumer account, rejects the specified datashare.',
      successDescription: 'Success',
    })
    .input(
      type({
        DataShareArn: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'RejectDataShare'"),
        Version: type("'2012-12-01'"),
      }),
    ),
  postActionRejectDataShare: oc
    .route({
      method: 'POST',
      path: '/#Action=RejectDataShare',
      description: 'From a datashare consumer account, rejects the specified datashare.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'RejectDataShare'"), Version: type("'2012-12-01'") })),
  getActionResetClusterParameterGroup: oc
    .route({
      method: 'GET',
      path: '/#Action=ResetClusterParameterGroup',
      description:
        'Sets one or more parameters of the specified parameter group to their default values and sets the source values of the parameters to "engine-default". To reset the entire parameter group specify the <i>ResetAllParameters</i> parameter. For parameter changes to take effect you must reboot any associated clusters. ',
      successDescription: 'Success',
    })
    .input(
      type({
        ParameterGroupName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ResetAllParameters?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'Parameters?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ParameterSchema).and('unknown')).array(),
        ),
        Action: type("'ResetClusterParameterGroup'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'ResetClusterParameterGroup'"), Version: type("'2012-12-01'") })),
  getActionResizeCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=ResizeCluster',
      description:
        "<p>Changes the size of the cluster. You can change the cluster's type, or change the number or type of nodes. The default behavior is to use the elastic resize method. With an elastic resize, your cluster is available for read and write operations more quickly than with the classic resize method. </p> <p>Elastic resize operations have the following restrictions:</p> <ul> <li> <p>You can only resize clusters of the following types:</p> <ul> <li> <p>dc1.large (if your cluster is in a VPC)</p> </li> <li> <p>dc1.8xlarge (if your cluster is in a VPC)</p> </li> <li> <p>dc2.large</p> </li> <li> <p>dc2.8xlarge</p> </li> <li> <p>ds2.xlarge</p> </li> <li> <p>ds2.8xlarge</p> </li> <li> <p>ra3.xlplus</p> </li> <li> <p>ra3.4xlarge</p> </li> <li> <p>ra3.16xlarge</p> </li> </ul> </li> <li> <p>The type of nodes that you add must match the node type for the cluster.</p> </li> </ul>",
      successDescription: 'Success',
    })
    .input(
      type({
        ClusterIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ClusterType?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'NodeType?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'NumberOfNodes?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Classic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ReservedNodeId?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'TargetReservedNodeOfferingId?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'ResizeCluster'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'ResizeCluster'"), Version: type("'2012-12-01'") })),
  getActionRestoreFromClusterSnapshot: oc
    .route({
      method: 'GET',
      path: '/#Action=RestoreFromClusterSnapshot',
      description:
        '<p>Creates a new cluster from a snapshot. By default, Amazon Redshift creates the resulting cluster with the same configuration as the original cluster from which the snapshot was created, except that the new cluster is created with the default cluster security and parameter groups. After Amazon Redshift creates the cluster, you can use the <a>ModifyCluster</a> API to associate a different security group and different parameter group with the restored cluster. If you are using a DS node type, you can also choose to change to another DS node type of the same size during restore.</p> <p>If you restore a cluster into a VPC, you must provide a cluster subnet group where you want the cluster restored.</p> <p> For more information about working with snapshots, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html">Amazon Redshift Snapshots</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        ClusterIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'SnapshotIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'SnapshotArn?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'SnapshotClusterIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'Port?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'AvailabilityZone?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'AllowVersionUpgrade?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'ClusterSubnetGroupName?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'PubliclyAccessible?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'OwnerAccount?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'HsmClientCertificateIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'HsmConfigurationIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ElasticIp?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ClusterParameterGroupName?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ClusterSecurityGroups?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'VpcSecurityGroupIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'PreferredMaintenanceWindow?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'AutomatedSnapshotRetentionPeriod?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ManualSnapshotRetentionPeriod?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'KmsKeyId?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'NodeType?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'EnhancedVpcRouting?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'AdditionalInfo?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'IamRoles?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'MaintenanceTrackName?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'SnapshotScheduleIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'NumberOfNodes?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'AvailabilityZoneRelocation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'AquaConfigurationStatus?': type("'enabled' | 'disabled' | 'auto'"),
        'DefaultIamRoleArn?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ReservedNodeId?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'TargetReservedNodeOfferingId?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'Encrypted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: type("'RestoreFromClusterSnapshot'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'RestoreFromClusterSnapshot'"), Version: type("'2012-12-01'") })),
  getActionRestoreTableFromClusterSnapshot: oc
    .route({
      method: 'GET',
      path: '/#Action=RestoreTableFromClusterSnapshot',
      description:
        '<p>Creates a new table from a table in an Amazon Redshift cluster snapshot. You must create the new table within the Amazon Redshift cluster that the snapshot was taken from.</p> <p>You cannot use <code>RestoreTableFromClusterSnapshot</code> to restore a table with the same name as an existing table in an Amazon Redshift cluster. That is, you cannot overwrite an existing table in a cluster with a restored table. If you want to replace your original table with a new, restored table, then rename or drop your original table before you call <code>RestoreTableFromClusterSnapshot</code>. When you have renamed your original table, then you can pass the original name of the table as the <code>NewTableName</code> parameter value in the call to <code>RestoreTableFromClusterSnapshot</code>. This way, you can replace the original table with the table created from the snapshot.</p> <p>You can\'t use this operation to restore tables with <a href="https://docs.aws.amazon.com/redshift/latest/dg/t_Sorting_data.html#t_Sorting_data-interleaved">interleaved sort keys</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        ClusterIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        SnapshotIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        SourceDatabaseName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'SourceSchemaName?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        SourceTableName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'TargetDatabaseName?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'TargetSchemaName?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        NewTableName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'EnableCaseSensitiveIdentifier?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        Action: type("'RestoreTableFromClusterSnapshot'"),
        Version: type("'2012-12-01'"),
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
      type({ Action: type("'RestoreTableFromClusterSnapshot'"), Version: type("'2012-12-01'") }),
    ),
  getActionResumeCluster: oc
    .route({
      method: 'GET',
      path: '/#Action=ResumeCluster',
      description: 'Resumes a paused cluster.',
      successDescription: 'Success',
    })
    .input(
      type({
        ClusterIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'ResumeCluster'"),
        Version: type("'2012-12-01'"),
      }),
    ),
  postActionResumeCluster: oc
    .route({
      method: 'POST',
      path: '/#Action=ResumeCluster',
      description: 'Resumes a paused cluster.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'ResumeCluster'"), Version: type("'2012-12-01'") })),
  getActionRevokeClusterSecurityGroupIngress: oc
    .route({
      method: 'GET',
      path: '/#Action=RevokeClusterSecurityGroupIngress',
      description:
        'Revokes an ingress rule in an Amazon Redshift security group for a previously authorized IP range or Amazon EC2 security group. To add an ingress rule, see <a>AuthorizeClusterSecurityGroupIngress</a>. For information about managing security groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-security-groups.html">Amazon Redshift Cluster Security Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>. ',
      successDescription: 'Success',
    })
    .input(
      type({
        ClusterSecurityGroupName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'CIDRIP?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'EC2SecurityGroupName?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'EC2SecurityGroupOwnerId?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'RevokeClusterSecurityGroupIngress'"),
        Version: type("'2012-12-01'"),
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
      type({ Action: type("'RevokeClusterSecurityGroupIngress'"), Version: type("'2012-12-01'") }),
    ),
  getActionRevokeEndpointAccess: oc
    .route({
      method: 'GET',
      path: '/#Action=RevokeEndpointAccess',
      description: 'Revokes access to a cluster.',
      successDescription: 'Success',
    })
    .input(
      type({
        'ClusterIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'Account?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'VpcIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'Force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: type("'RevokeEndpointAccess'"),
        Version: type("'2012-12-01'"),
      }),
    ),
  postActionRevokeEndpointAccess: oc
    .route({
      method: 'POST',
      path: '/#Action=RevokeEndpointAccess',
      description: 'Revokes access to a cluster.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'RevokeEndpointAccess'"), Version: type("'2012-12-01'") })),
  getActionRevokeSnapshotAccess: oc
    .route({
      method: 'GET',
      path: '/#Action=RevokeSnapshotAccess',
      description:
        '<p>Removes the ability of the specified Amazon Web Services account to restore the specified snapshot. If the account is currently restoring the snapshot, the restore will run to completion.</p> <p> For more information about working with snapshots, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html">Amazon Redshift Snapshots</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      type({
        'SnapshotIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'SnapshotArn?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'SnapshotClusterIdentifier?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        AccountWithRestoreAccess: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'RevokeSnapshotAccess'"),
        Version: type("'2012-12-01'"),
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
    .input(type({ Action: type("'RevokeSnapshotAccess'"), Version: type("'2012-12-01'") })),
  getActionRotateEncryptionKey: oc
    .route({
      method: 'GET',
      path: '/#Action=RotateEncryptionKey',
      description: 'Rotates the encryption keys for a cluster.',
      successDescription: 'Success',
    })
    .input(
      type({
        ClusterIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: type("'RotateEncryptionKey'"),
        Version: type("'2012-12-01'"),
      }),
    ),
  postActionRotateEncryptionKey: oc
    .route({
      method: 'POST',
      path: '/#Action=RotateEncryptionKey',
      description: 'Rotates the encryption keys for a cluster.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'RotateEncryptionKey'"), Version: type("'2012-12-01'") })),
  getActionUpdatePartnerStatus: oc
    .route({
      method: 'GET',
      path: '/#Action=UpdatePartnerStatus',
      description: 'Updates the status of a partner integration.',
      successDescription: 'Success',
    })
    .input(
      type({
        AccountId: type('string')
          .and(/^[0-9]+$/)
          .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
        ClusterIdentifier: type('string')
          .and(/^[a-zA-Z0-9\-]+$/)
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
        DatabaseName: type('string')
          .and(/^[\p{L}_][\p{L}\p{N}@$#_]+$/u)
          .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters')),
        PartnerName: type('string')
          .and(/^[a-zA-Z0-9\-_]+$/)
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        Status: type("'Active' | 'Inactive' | 'RuntimeFailure' | 'ConnectionFailure'"),
        'StatusMessage?': type('string')
          .and(/^[\x20-\x7E]+$/)
          .narrow(
            (data, ctx) => [...data].length <= 262144 || ctx.mustBe('at most 262144 characters'),
          ),
        Action: type("'UpdatePartnerStatus'"),
        Version: type("'2012-12-01'"),
      }),
    ),
  postActionUpdatePartnerStatus: oc
    .route({
      method: 'POST',
      path: '/#Action=UpdatePartnerStatus',
      description: 'Updates the status of a partner integration.',
      successDescription: 'Success',
    })
    .input(type({ Action: type("'UpdatePartnerStatus'"), Version: type("'2012-12-01'") })),
}
