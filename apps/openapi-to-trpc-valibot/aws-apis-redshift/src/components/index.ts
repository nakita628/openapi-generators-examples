import * as v from 'valibot'

export const StringSchema = v.pipe(v.string(), v.maxCodePoints(2147483647))

export type StringSchema = v.InferOutput<typeof StringSchema>

export const TStampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TStampSchema = v.InferOutput<typeof TStampSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type IntegerSchema = v.InferOutput<typeof IntegerSchema>

export const DoubleSchema = v.number()

export type DoubleSchema = v.InferOutput<typeof DoubleSchema>

export const RecurringChargeSchema = v.pipe(
  v.partial(
    v.object({
      RecurringChargeAmount: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount charged per the period of time specified by the recurring charge frequency.',
          ),
        ),
      ]),
      RecurringChargeFrequency: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The frequency at which the recurring charge amount is applied.'),
        ),
      ]),
    }),
  ),
  v.description('Describes a recurring charge.'),
)

export type RecurringChargeSchema = v.InferOutput<typeof RecurringChargeSchema>

export const RecurringChargeListSchema = v.array(v.intersect([RecurringChargeSchema, v.any()]))

export type RecurringChargeListSchema = v.InferOutput<typeof RecurringChargeListSchema>

export const ReservedNodeOfferingTypeSchema = v.picklist(['Regular', 'Upgradable'])

export type ReservedNodeOfferingTypeSchema = v.InferOutput<typeof ReservedNodeOfferingTypeSchema>

export const ReservedNodeSchema = v.pipe(
  v.partial(
    v.object({
      ReservedNodeId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique identifier for the reservation.')),
      ]),
      ReservedNodeOfferingId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier for the reserved node offering.')),
      ]),
      NodeType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The node type of the reserved node.')),
      ]),
      StartTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time the reservation started. You purchase a reserved node offering for a duration. This is the start time of that duration.',
          ),
        ),
      ]),
      Duration: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The duration of the node reservation in seconds.')),
      ]),
      FixedPrice: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description('The fixed cost Amazon Redshift charges you for this reserved node.'),
        ),
      ]),
      UsagePrice: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description('The hourly rate Amazon Redshift charges you for this reserved node.'),
        ),
      ]),
      CurrencyCode: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The currency code for the reserved cluster.')),
      ]),
      NodeCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of reserved compute nodes.')),
      ]),
      State: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The state of the reserved compute node.</p> <p>Possible Values:</p> <ul> <li> <p>pending-payment-This reserved node has recently been purchased, and the sale has been approved, but payment has not yet been confirmed.</p> </li> <li> <p>active-This reserved node is owned by the caller and is available for use.</p> </li> <li> <p>payment-failed-Payment failed for the purchase attempt.</p> </li> <li> <p>retired-The reserved node is no longer available. </p> </li> <li> <p>exchanging-The owner is exchanging the reserved node for another reserved node.</p> </li> </ul>',
          ),
        ),
      ]),
      OfferingType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The anticipated utilization of the reserved node, as defined in the reserved node offering.',
          ),
        ),
      ]),
      RecurringCharges: v.intersect([
        RecurringChargeListSchema,
        v.pipe(v.any(), v.description('The recurring charges for the reserved node.')),
      ]),
      ReservedNodeOfferingType: v.intersect([
        ReservedNodeOfferingTypeSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
    }),
  ),
  v.description(
    'Describes a reserved node. You can call the <a>DescribeReservedNodeOfferings</a> API to obtain the available reserved node offerings. ',
  ),
)

export type ReservedNodeSchema = v.InferOutput<typeof ReservedNodeSchema>

export const AcceptReservedNodeExchangeOutputMessageSchema = v.partial(
  v.object({
    ExchangedReservedNode: v.intersect([
      ReservedNodeSchema,
      v.pipe(v.any(), v.description('<p/>')),
    ]),
  }),
)

export type AcceptReservedNodeExchangeOutputMessageSchema = v.InferOutput<
  typeof AcceptReservedNodeExchangeOutputMessageSchema
>

export const ReservedNodeNotFoundFaultSchema = v.any()

export type ReservedNodeNotFoundFaultSchema = v.InferOutput<typeof ReservedNodeNotFoundFaultSchema>

export const InvalidReservedNodeStateFaultSchema = v.any()

export type InvalidReservedNodeStateFaultSchema = v.InferOutput<
  typeof InvalidReservedNodeStateFaultSchema
>

export const ReservedNodeAlreadyMigratedFaultSchema = v.any()

export type ReservedNodeAlreadyMigratedFaultSchema = v.InferOutput<
  typeof ReservedNodeAlreadyMigratedFaultSchema
>

export const ReservedNodeOfferingNotFoundFaultSchema = v.any()

export type ReservedNodeOfferingNotFoundFaultSchema = v.InferOutput<
  typeof ReservedNodeOfferingNotFoundFaultSchema
>

export const UnsupportedOperationFaultSchema = v.any()

export type UnsupportedOperationFaultSchema = v.InferOutput<typeof UnsupportedOperationFaultSchema>

export const DependentServiceUnavailableFaultSchema = v.any()

export type DependentServiceUnavailableFaultSchema = v.InferOutput<
  typeof DependentServiceUnavailableFaultSchema
>

export const ReservedNodeAlreadyExistsFaultSchema = v.any()

export type ReservedNodeAlreadyExistsFaultSchema = v.InferOutput<
  typeof ReservedNodeAlreadyExistsFaultSchema
>

export const PartnerIntegrationDatabaseNameSchema = v.pipe(
  v.string(),
  v.regex(/^[\p{L}_][\p{L}\p{N}@$#_]+$/u),
  v.maxCodePoints(127),
)

export type PartnerIntegrationDatabaseNameSchema = v.InferOutput<
  typeof PartnerIntegrationDatabaseNameSchema
>

export const PartnerIntegrationPartnerNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9\-_]+$/),
  v.maxCodePoints(255),
)

export type PartnerIntegrationPartnerNameSchema = v.InferOutput<
  typeof PartnerIntegrationPartnerNameSchema
>

export const PartnerIntegrationOutputMessageSchema = v.partial(
  v.object({
    DatabaseName: v.intersect([
      PartnerIntegrationDatabaseNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the database that receives data from the partner.'),
      ),
    ]),
    PartnerName: v.intersect([
      PartnerIntegrationPartnerNameSchema,
      v.pipe(v.any(), v.description('The name of the partner that is authorized to send data.')),
    ]),
  }),
)

export type PartnerIntegrationOutputMessageSchema = v.InferOutput<
  typeof PartnerIntegrationOutputMessageSchema
>

export const PartnerNotFoundFaultSchema = v.any()

export type PartnerNotFoundFaultSchema = v.InferOutput<typeof PartnerNotFoundFaultSchema>

export const ClusterNotFoundFaultSchema = v.any()

export type ClusterNotFoundFaultSchema = v.InferOutput<typeof ClusterNotFoundFaultSchema>

export const UnauthorizedPartnerIntegrationFaultSchema = v.any()

export type UnauthorizedPartnerIntegrationFaultSchema = v.InferOutput<
  typeof UnauthorizedPartnerIntegrationFaultSchema
>

export const BooleanSchema = v.boolean()

export type BooleanSchema = v.InferOutput<typeof BooleanSchema>

export const DataShareStatusSchema = v.picklist([
  'ACTIVE',
  'PENDING_AUTHORIZATION',
  'AUTHORIZED',
  'DEAUTHORIZED',
  'REJECTED',
  'AVAILABLE',
])

export type DataShareStatusSchema = v.InferOutput<typeof DataShareStatusSchema>

export const DataShareAssociationSchema = v.pipe(
  v.partial(
    v.object({
      ConsumerIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the consumer accounts that have an association with a producer datashare.',
          ),
        ),
      ]),
      Status: v.intersect([
        DataShareStatusSchema,
        v.pipe(v.any(), v.description('The status of the datashare that is associated.')),
      ]),
      ConsumerRegion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services Region of the consumer accounts that have an association with a producer datashare.',
          ),
        ),
      ]),
      CreatedDate: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The creation date of the datashare that is associated.')),
      ]),
      StatusChangeDate: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description('The status change data of the datashare that is associated.'),
        ),
      ]),
    }),
  ),
  v.description('The association of a datashare from a producer account with a data consumer. '),
)

export type DataShareAssociationSchema = v.InferOutput<typeof DataShareAssociationSchema>

export const DataShareAssociationListSchema = v.array(DataShareAssociationSchema)

export type DataShareAssociationListSchema = v.InferOutput<typeof DataShareAssociationListSchema>

export const DataShareSchema = v.partial(
  v.object({
    DataShareArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An Amazon Resource Name (ARN) that references the datashare that is owned by a specific namespace of the producer cluster. A datashare ARN is in the <code>arn:aws:redshift:{region}:{account-id}:{datashare}:{namespace-guid}/{datashare-name}</code> format.',
        ),
      ),
    ]),
    ProducerArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the producer.')),
    ]),
    AllowPubliclyAccessibleConsumers: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'A value that specifies whether the datashare can be shared to a publicly accessible cluster.',
        ),
      ),
    ]),
    DataShareAssociations: v.intersect([
      DataShareAssociationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A value that specifies when the datashare has an association between producer and data consumers.',
        ),
      ),
    ]),
    ManagedBy: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The identifier of a datashare to show its managing entity.')),
    ]),
  }),
)

export type DataShareSchema = v.InferOutput<typeof DataShareSchema>

export const InvalidDataShareFaultSchema = v.any()

export type InvalidDataShareFaultSchema = v.InferOutput<typeof InvalidDataShareFaultSchema>

export const InvalidNamespaceFaultSchema = v.any()

export type InvalidNamespaceFaultSchema = v.InferOutput<typeof InvalidNamespaceFaultSchema>

export const TagSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The key, or name, for the resource tag.')),
      ]),
      Value: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The value for the resource tag.')),
      ]),
    }),
  ),
  v.description('A tag consisting of a name/value pair for a resource.'),
)

export type TagSchema = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.array(v.intersect([TagSchema, v.any()]))

export type TagListSchema = v.InferOutput<typeof TagListSchema>

export const EC2SecurityGroupSchema = v.pipe(
  v.partial(
    v.object({
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status of the EC2 security group.')),
      ]),
      EC2SecurityGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the EC2 Security Group.')),
      ]),
      EC2SecurityGroupOwnerId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services account ID of the owner of the EC2 security group specified in the <code>EC2SecurityGroupName</code> field. ',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The list of tags for the EC2 security group.')),
      ]),
    }),
  ),
  v.description('Describes an Amazon EC2 security group.'),
)

export type EC2SecurityGroupSchema = v.InferOutput<typeof EC2SecurityGroupSchema>

export const EC2SecurityGroupListSchema = v.array(v.intersect([EC2SecurityGroupSchema, v.any()]))

export type EC2SecurityGroupListSchema = v.InferOutput<typeof EC2SecurityGroupListSchema>

export const IPRangeSchema = v.pipe(
  v.partial(
    v.object({
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status of the IP range, for example, "authorized".')),
      ]),
      CIDRIP: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The IP range in Classless Inter-Domain Routing (CIDR) notation.'),
        ),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The list of tags for the IP range.')),
      ]),
    }),
  ),
  v.description('Describes an IP range used in a security group.'),
)

export type IPRangeSchema = v.InferOutput<typeof IPRangeSchema>

export const IPRangeListSchema = v.array(v.intersect([IPRangeSchema, v.any()]))

export type IPRangeListSchema = v.InferOutput<typeof IPRangeListSchema>

export const ClusterSecurityGroupSchema = v.pipe(
  v.partial(
    v.object({
      ClusterSecurityGroupName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the cluster security group to which the operation was applied.',
          ),
        ),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A description of the security group.')),
      ]),
      EC2SecurityGroups: v.intersect([
        EC2SecurityGroupListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of EC2 security groups that are permitted to access clusters associated with this cluster security group.',
          ),
        ),
      ]),
      IPRanges: v.intersect([
        IPRangeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of IP ranges (CIDR blocks) that are permitted to access clusters associated with this cluster security group.',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The list of tags for the cluster security group.')),
      ]),
    }),
  ),
  v.description('Describes a security group.'),
)

export type ClusterSecurityGroupSchema = v.InferOutput<typeof ClusterSecurityGroupSchema>

export const AuthorizeClusterSecurityGroupIngressResultSchema = v.partial(
  v.object({ ClusterSecurityGroup: ClusterSecurityGroupSchema }),
)

export type AuthorizeClusterSecurityGroupIngressResultSchema = v.InferOutput<
  typeof AuthorizeClusterSecurityGroupIngressResultSchema
>

export const ClusterSecurityGroupNotFoundFaultSchema = v.any()

export type ClusterSecurityGroupNotFoundFaultSchema = v.InferOutput<
  typeof ClusterSecurityGroupNotFoundFaultSchema
>

export const InvalidClusterSecurityGroupStateFaultSchema = v.any()

export type InvalidClusterSecurityGroupStateFaultSchema = v.InferOutput<
  typeof InvalidClusterSecurityGroupStateFaultSchema
>

export const AuthorizationAlreadyExistsFaultSchema = v.any()

export type AuthorizationAlreadyExistsFaultSchema = v.InferOutput<
  typeof AuthorizationAlreadyExistsFaultSchema
>

export const AuthorizationQuotaExceededFaultSchema = v.any()

export type AuthorizationQuotaExceededFaultSchema = v.InferOutput<
  typeof AuthorizationQuotaExceededFaultSchema
>

export const AuthorizationStatusSchema = v.picklist(['Authorized', 'Revoking'])

export type AuthorizationStatusSchema = v.InferOutput<typeof AuthorizationStatusSchema>

export const VpcIdentifierListSchema = v.array(v.intersect([StringSchema, v.any()]))

export type VpcIdentifierListSchema = v.InferOutput<typeof VpcIdentifierListSchema>

export const EndpointAuthorizationSchema = v.pipe(
  v.partial(
    v.object({
      Grantor: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Web Services account ID of the cluster owner.')),
      ]),
      Grantee: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Web Services account ID of the grantee of the cluster.'),
        ),
      ]),
      ClusterIdentifier: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The cluster identifier.')),
      ]),
      AuthorizeTime: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The time (UTC) when the authorization was created.')),
      ]),
      ClusterStatus: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status of the cluster.')),
      ]),
      Status: v.intersect([
        AuthorizationStatusSchema,
        v.pipe(v.any(), v.description('The status of the authorization action.')),
      ]),
      AllowedAllVPCs: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether all VPCs in the grantee account are allowed access to the cluster.',
          ),
        ),
      ]),
      AllowedVPCs: v.intersect([
        VpcIdentifierListSchema,
        v.pipe(v.any(), v.description('The VPCs allowed access to the cluster.')),
      ]),
      EndpointCount: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of Redshift-managed VPC endpoints created for the authorization.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes an endpoint authorization for authorizing Redshift-managed VPC endpoint access to a cluster across Amazon Web Services accounts.',
  ),
)

export type EndpointAuthorizationSchema = v.InferOutput<typeof EndpointAuthorizationSchema>

export const EndpointAuthorizationsPerClusterLimitExceededFaultSchema = v.any()

export type EndpointAuthorizationsPerClusterLimitExceededFaultSchema = v.InferOutput<
  typeof EndpointAuthorizationsPerClusterLimitExceededFaultSchema
>

export const EndpointAuthorizationAlreadyExistsFaultSchema = v.any()

export type EndpointAuthorizationAlreadyExistsFaultSchema = v.InferOutput<
  typeof EndpointAuthorizationAlreadyExistsFaultSchema
>

export const InvalidAuthorizationStateFaultSchema = v.any()

export type InvalidAuthorizationStateFaultSchema = v.InferOutput<
  typeof InvalidAuthorizationStateFaultSchema
>

export const InvalidClusterStateFaultSchema = v.any()

export type InvalidClusterStateFaultSchema = v.InferOutput<typeof InvalidClusterStateFaultSchema>

export const AccountWithRestoreAccessSchema = v.pipe(
  v.partial(
    v.object({
      AccountId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of an Amazon Web Services account authorized to restore a snapshot.',
          ),
        ),
      ]),
      AccountAlias: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of an Amazon Web Services support account authorized to restore a snapshot. For Amazon Web Services Support, the identifier is <code>amazon-redshift-support</code>. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes an Amazon Web Services account authorized to restore a snapshot.'),
)

export type AccountWithRestoreAccessSchema = v.InferOutput<typeof AccountWithRestoreAccessSchema>

export const AccountsWithRestoreAccessListSchema = v.array(
  v.intersect([AccountWithRestoreAccessSchema, v.any()]),
)

export type AccountsWithRestoreAccessListSchema = v.InferOutput<
  typeof AccountsWithRestoreAccessListSchema
>

export const LongSchema = v.pipe(v.number(), v.integer())

export type LongSchema = v.InferOutput<typeof LongSchema>

export const RestorableNodeTypeListSchema = v.array(v.intersect([StringSchema, v.any()]))

export type RestorableNodeTypeListSchema = v.InferOutput<typeof RestorableNodeTypeListSchema>

export const IntegerOptionalSchema = v.pipe(v.number(), v.integer())

export type IntegerOptionalSchema = v.InferOutput<typeof IntegerOptionalSchema>

export const SnapshotSchema = v.pipe(
  v.partial(
    v.object({
      SnapshotIdentifier: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The snapshot identifier that is provided in the request.')),
      ]),
      ClusterIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the cluster for which the snapshot was taken.'),
        ),
      ]),
      SnapshotCreateTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time (in UTC format) when Amazon Redshift began the snapshot. A snapshot contains a copy of the cluster data as of this exact time.',
          ),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The snapshot status. The value of the status depends on the API operation used: </p> <ul> <li> <p> <a>CreateClusterSnapshot</a> and <a>CopyClusterSnapshot</a> returns status as "creating". </p> </li> <li> <p> <a>DescribeClusterSnapshots</a> returns status as "creating", "available", "final snapshot", or "failed".</p> </li> <li> <p> <a>DeleteClusterSnapshot</a> returns status as "deleted".</p> </li> </ul>',
          ),
        ),
      ]),
      Port: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The port that the cluster is listening on.')),
      ]),
      AvailabilityZone: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Availability Zone in which the cluster was created.')),
      ]),
      ClusterCreateTime: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The time (UTC) when the cluster was originally created.')),
      ]),
      MasterUsername: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The admin user name for the cluster.')),
      ]),
      ClusterVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version ID of the Amazon Redshift engine that is running on the cluster.',
          ),
        ),
      ]),
      EngineFullVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The cluster version of the cluster used to create the snapshot. For example, 1.0.15503. ',
          ),
        ),
      ]),
      SnapshotType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The snapshot type. Snapshots created using <a>CreateClusterSnapshot</a> and <a>CopyClusterSnapshot</a> are of type "manual". ',
          ),
        ),
      ]),
      NodeType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The node type of the nodes in the cluster.')),
      ]),
      NumberOfNodes: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of nodes in the cluster.')),
      ]),
      DBName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the database that was created when the cluster was created.'),
        ),
      ]),
      VpcId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The VPC identifier of the cluster if the snapshot is from a cluster in a VPC. Otherwise, this field is not in the output.',
          ),
        ),
      ]),
      Encrypted: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('If <code>true</code>, the data in the snapshot is encrypted at rest.'),
        ),
      ]),
      KmsKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Key Management Service (KMS) key ID of the encryption key that was used to encrypt data in the cluster from which the snapshot was taken.',
          ),
        ),
      ]),
      EncryptedWithHSM: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A boolean that indicates whether the snapshot data is encrypted using the HSM keys of the source cluster. <code>true</code> indicates that the data is encrypted using HSM keys.',
          ),
        ),
      ]),
      AccountsWithRestoreAccess: v.intersect([
        AccountsWithRestoreAccessListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the Amazon Web Services accounts authorized to restore the snapshot. Returns <code>null</code> if no accounts are authorized. Visible only to the snapshot owner. ',
          ),
        ),
      ]),
      OwnerAccount: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'For manual snapshots, the Amazon Web Services account used to create or copy the snapshot. For automatic snapshots, the owner of the cluster. The owner can perform all snapshot actions, such as sharing a manual snapshot.',
          ),
        ),
      ]),
      TotalBackupSizeInMegaBytes: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The size of the complete set of backup data that would be used to restore the cluster.',
          ),
        ),
      ]),
      ActualIncrementalBackupSizeInMegaBytes: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The size of the incremental backup.')),
      ]),
      BackupProgressInMegaBytes: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of megabytes that have been transferred to the snapshot backup.',
          ),
        ),
      ]),
      CurrentBackupRateInMegaBytesPerSecond: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of megabytes per second being transferred to the snapshot backup. Returns <code>0</code> for a completed backup. ',
          ),
        ),
      ]),
      EstimatedSecondsToCompletion: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The estimate of the time remaining before the snapshot backup will complete. Returns <code>0</code> for a completed backup. ',
          ),
        ),
      ]),
      ElapsedTimeInSeconds: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of time an in-progress snapshot backup has been running, or the amount of time it took a completed backup to finish.',
          ),
        ),
      ]),
      SourceRegion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The source region from which the snapshot was copied.')),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The list of tags for the cluster snapshot.')),
      ]),
      RestorableNodeTypes: v.intersect([
        RestorableNodeTypeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of node types that this cluster snapshot is able to restore into.',
          ),
        ),
      ]),
      EnhancedVpcRouting: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An option that specifies whether to create the cluster with enhanced VPC routing enabled. To create a cluster that uses enhanced VPC routing, the cluster must be in a VPC. For more information, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/enhanced-vpc-routing.html">Enhanced VPC Routing</a> in the Amazon Redshift Cluster Management Guide.</p> <p>If this option is <code>true</code>, enhanced VPC routing is enabled. </p> <p>Default: false</p>',
          ),
        ),
      ]),
      MaintenanceTrackName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the maintenance track for the snapshot.')),
      ]),
      ManualSnapshotRetentionPeriod: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of days that a manual snapshot is retained. If the value is -1, the manual snapshot is retained indefinitely. </p> <p>The value must be either -1 or an integer between 1 and 3,653.</p>',
          ),
        ),
      ]),
      ManualSnapshotRemainingDays: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of days until a manual snapshot will pass its retention period.',
          ),
        ),
      ]),
      SnapshotRetentionStartTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'A timestamp representing the start of the retention period for the snapshot.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a snapshot.'),
)

export type SnapshotSchema = v.InferOutput<typeof SnapshotSchema>

export const AuthorizeSnapshotAccessResultSchema = v.partial(v.object({ Snapshot: SnapshotSchema }))

export type AuthorizeSnapshotAccessResultSchema = v.InferOutput<
  typeof AuthorizeSnapshotAccessResultSchema
>

export const ClusterSnapshotNotFoundFaultSchema = v.any()

export type ClusterSnapshotNotFoundFaultSchema = v.InferOutput<
  typeof ClusterSnapshotNotFoundFaultSchema
>

export const DependentServiceRequestThrottlingFaultSchema = v.any()

export type DependentServiceRequestThrottlingFaultSchema = v.InferOutput<
  typeof DependentServiceRequestThrottlingFaultSchema
>

export const InvalidClusterSnapshotStateFaultSchema = v.any()

export type InvalidClusterSnapshotStateFaultSchema = v.InferOutput<
  typeof InvalidClusterSnapshotStateFaultSchema
>

export const LimitExceededFaultSchema = v.any()

export type LimitExceededFaultSchema = v.InferOutput<typeof LimitExceededFaultSchema>

export const SnapshotIdentifierListSchema = v.array(v.intersect([StringSchema, v.any()]))

export type SnapshotIdentifierListSchema = v.InferOutput<typeof SnapshotIdentifierListSchema>

export const SnapshotErrorMessageSchema = v.pipe(
  v.partial(
    v.object({
      SnapshotIdentifier: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A unique identifier for the snapshot returning the error.')),
      ]),
      SnapshotClusterIdentifier: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A unique identifier for the cluster.')),
      ]),
      FailureCode: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The failure code for the error.')),
      ]),
      FailureReason: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The text message describing the error.')),
      ]),
    }),
  ),
  v.description('Describes the errors returned by a snapshot.'),
)

export type SnapshotErrorMessageSchema = v.InferOutput<typeof SnapshotErrorMessageSchema>

export const BatchSnapshotOperationErrorListSchema = v.array(
  v.intersect([SnapshotErrorMessageSchema, v.any()]),
)

export type BatchSnapshotOperationErrorListSchema = v.InferOutput<
  typeof BatchSnapshotOperationErrorListSchema
>

export const BatchDeleteClusterSnapshotsResultSchema = v.partial(
  v.object({
    Resources: v.intersect([
      SnapshotIdentifierListSchema,
      v.pipe(v.any(), v.description('A list of the snapshot identifiers that were deleted. ')),
    ]),
    Errors: v.intersect([
      BatchSnapshotOperationErrorListSchema,
      v.pipe(v.any(), v.description('A list of any errors returned.')),
    ]),
  }),
)

export type BatchDeleteClusterSnapshotsResultSchema = v.InferOutput<
  typeof BatchDeleteClusterSnapshotsResultSchema
>

export const DeleteClusterSnapshotMessageSchema = v.pipe(
  v.object({
    SnapshotIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unique identifier of the manual snapshot to be deleted.</p> <p>Constraints: Must be the name of an existing snapshot that is in the <code>available</code>, <code>failed</code>, or <code>cancelled</code> state.</p>',
        ),
      ),
    ]),
    SnapshotClusterIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The unique identifier of the cluster the snapshot was created from. This parameter is required if your IAM user or role has a policy containing a snapshot resource element that specifies anything other than * for the cluster name.</p> <p>Constraints: Must be the name of valid cluster.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type DeleteClusterSnapshotMessageSchema = v.InferOutput<
  typeof DeleteClusterSnapshotMessageSchema
>

export const BatchDeleteRequestSizeExceededFaultSchema = v.any()

export type BatchDeleteRequestSizeExceededFaultSchema = v.InferOutput<
  typeof BatchDeleteRequestSizeExceededFaultSchema
>

export const BatchSnapshotOperationErrorsSchema = v.array(
  v.intersect([SnapshotErrorMessageSchema, v.any()]),
)

export type BatchSnapshotOperationErrorsSchema = v.InferOutput<
  typeof BatchSnapshotOperationErrorsSchema
>

export const BatchModifyClusterSnapshotsOutputMessageSchema = v.partial(
  v.object({
    Resources: v.intersect([
      SnapshotIdentifierListSchema,
      v.pipe(v.any(), v.description('A list of the snapshots that were modified.')),
    ]),
    Errors: v.intersect([
      BatchSnapshotOperationErrorsSchema,
      v.pipe(v.any(), v.description('A list of any errors returned.')),
    ]),
  }),
)

export type BatchModifyClusterSnapshotsOutputMessageSchema = v.InferOutput<
  typeof BatchModifyClusterSnapshotsOutputMessageSchema
>

export const InvalidRetentionPeriodFaultSchema = v.any()

export type InvalidRetentionPeriodFaultSchema = v.InferOutput<
  typeof InvalidRetentionPeriodFaultSchema
>

export const BatchModifyClusterSnapshotsLimitExceededFaultSchema = v.any()

export type BatchModifyClusterSnapshotsLimitExceededFaultSchema = v.InferOutput<
  typeof BatchModifyClusterSnapshotsLimitExceededFaultSchema
>

export const ImportTablesCompletedSchema = v.array(StringSchema)

export type ImportTablesCompletedSchema = v.InferOutput<typeof ImportTablesCompletedSchema>

export const ImportTablesInProgressSchema = v.array(StringSchema)

export type ImportTablesInProgressSchema = v.InferOutput<typeof ImportTablesInProgressSchema>

export const ImportTablesNotStartedSchema = v.array(StringSchema)

export type ImportTablesNotStartedSchema = v.InferOutput<typeof ImportTablesNotStartedSchema>

export const DoubleOptionalSchema = v.number()

export type DoubleOptionalSchema = v.InferOutput<typeof DoubleOptionalSchema>

export const LongOptionalSchema = v.pipe(v.number(), v.integer())

export type LongOptionalSchema = v.InferOutput<typeof LongOptionalSchema>

export const ResizeProgressMessageSchema = v.pipe(
  v.partial(
    v.object({
      TargetNodeType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The node type that the cluster will have after the resize operation is complete.',
          ),
        ),
      ]),
      TargetNumberOfNodes: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of nodes that the cluster will have after the resize operation is complete.',
          ),
        ),
      ]),
      TargetClusterType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The cluster type after the resize operation is complete.</p> <p>Valid Values: <code>multi-node</code> | <code>single-node</code> </p>',
          ),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the resize operation.</p> <p>Valid Values: <code>NONE</code> | <code>IN_PROGRESS</code> | <code>FAILED</code> | <code>SUCCEEDED</code> | <code>CANCELLING</code> </p>',
          ),
        ),
      ]),
      ImportTablesCompleted: v.intersect([
        ImportTablesCompletedSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The names of tables that have been completely imported .</p> <p>Valid Values: List of table names.</p>',
          ),
        ),
      ]),
      ImportTablesInProgress: v.intersect([
        ImportTablesInProgressSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The names of tables that are being currently imported.</p> <p>Valid Values: List of table names.</p>',
          ),
        ),
      ]),
      ImportTablesNotStarted: v.intersect([
        ImportTablesNotStartedSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The names of tables that have not been yet imported.</p> <p>Valid Values: List of table names</p>',
          ),
        ),
      ]),
      AvgResizeRateInMegaBytesPerSecond: v.intersect([
        DoubleOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The average rate of the resize operation over the last few minutes, measured in megabytes per second. After the resize operation completes, this value shows the average rate of the entire resize operation.',
          ),
        ),
      ]),
      TotalResizeDataInMegaBytes: v.intersect([
        LongOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The estimated total amount of data, in megabytes, on the cluster before the resize operation began.',
          ),
        ),
      ]),
      ProgressInMegaBytes: v.intersect([
        LongOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'While the resize operation is in progress, this value shows the current amount of data, in megabytes, that has been processed so far. When the resize operation is complete, this value shows the total amount of data, in megabytes, on the cluster, which may be more or less than TotalResizeDataInMegaBytes (the estimated total amount of data before resize).',
          ),
        ),
      ]),
      ElapsedTimeInSeconds: v.intersect([
        LongOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of seconds that have elapsed since the resize operation began. After the resize operation completes, this value shows the total actual time, in seconds, for the resize operation.',
          ),
        ),
      ]),
      EstimatedTimeToCompletionInSeconds: v.intersect([
        LongOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The estimated time remaining, in seconds, until the resize operation is complete. This value is calculated based on the average resize rate and the estimated amount of data remaining to be processed. Once the resize operation is complete, this value will be 0.',
          ),
        ),
      ]),
      ResizeType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An enum with possible values of <code>ClassicResize</code> and <code>ElasticResize</code>. These values describe the type of resize operation being performed. ',
          ),
        ),
      ]),
      Message: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional string to provide additional details about the resize action.',
          ),
        ),
      ]),
      TargetEncryptionType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of encryption for the cluster after the resize is complete.</p> <p>Possible values are <code>KMS</code> and <code>None</code>. </p>',
          ),
        ),
      ]),
      DataTransferProgressPercent: v.intersect([
        DoubleOptionalSchema,
        v.pipe(
          v.any(),
          v.description('The percent of data transferred from source cluster to target cluster.'),
        ),
      ]),
    }),
  ),
  v.description('Describes the result of a cluster resize operation.'),
)

export type ResizeProgressMessageSchema = v.InferOutput<typeof ResizeProgressMessageSchema>

export const ResizeNotFoundFaultSchema = v.any()

export type ResizeNotFoundFaultSchema = v.InferOutput<typeof ResizeNotFoundFaultSchema>

export const CopyClusterSnapshotResultSchema = v.partial(v.object({ Snapshot: SnapshotSchema }))

export type CopyClusterSnapshotResultSchema = v.InferOutput<typeof CopyClusterSnapshotResultSchema>

export const ClusterSnapshotAlreadyExistsFaultSchema = v.any()

export type ClusterSnapshotAlreadyExistsFaultSchema = v.InferOutput<
  typeof ClusterSnapshotAlreadyExistsFaultSchema
>

export const ClusterSnapshotQuotaExceededFaultSchema = v.any()

export type ClusterSnapshotQuotaExceededFaultSchema = v.InferOutput<
  typeof ClusterSnapshotQuotaExceededFaultSchema
>

export const AuthenticationProfileNameStringSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9\-]+$/),
  v.maxCodePoints(63),
)

export type AuthenticationProfileNameStringSchema = v.InferOutput<
  typeof AuthenticationProfileNameStringSchema
>

export const CreateAuthenticationProfileResultSchema = v.partial(
  v.object({
    AuthenticationProfileName: v.intersect([
      AuthenticationProfileNameStringSchema,
      v.pipe(v.any(), v.description('The name of the authentication profile that was created.')),
    ]),
    AuthenticationProfileContent: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The content of the authentication profile in JSON format.')),
    ]),
  }),
)

export type CreateAuthenticationProfileResultSchema = v.InferOutput<
  typeof CreateAuthenticationProfileResultSchema
>

export const AuthenticationProfileAlreadyExistsFaultSchema = v.any()

export type AuthenticationProfileAlreadyExistsFaultSchema = v.InferOutput<
  typeof AuthenticationProfileAlreadyExistsFaultSchema
>

export const AuthenticationProfileQuotaExceededFaultSchema = v.any()

export type AuthenticationProfileQuotaExceededFaultSchema = v.InferOutput<
  typeof AuthenticationProfileQuotaExceededFaultSchema
>

export const InvalidAuthenticationProfileRequestFaultSchema = v.any()

export type InvalidAuthenticationProfileRequestFaultSchema = v.InferOutput<
  typeof InvalidAuthenticationProfileRequestFaultSchema
>

export const NetworkInterfaceSchema = v.pipe(
  v.partial(
    v.object({
      NetworkInterfaceId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The network interface identifier. ')),
      ]),
      SubnetId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The subnet identifier. ')),
      ]),
      PrivateIpAddress: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The IPv4 address of the network interface within the subnet. '),
        ),
      ]),
      AvailabilityZone: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Availability Zone. ')),
      ]),
    }),
  ),
  v.description('Describes a network interface. '),
)

export type NetworkInterfaceSchema = v.InferOutput<typeof NetworkInterfaceSchema>

export const NetworkInterfaceListSchema = v.array(v.intersect([NetworkInterfaceSchema, v.any()]))

export type NetworkInterfaceListSchema = v.InferOutput<typeof NetworkInterfaceListSchema>

export const VpcEndpointSchema = v.pipe(
  v.partial(
    v.object({
      VpcEndpointId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The connection endpoint ID for connecting an Amazon Redshift cluster through the proxy.',
          ),
        ),
      ]),
      VpcId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The VPC identifier that the endpoint is associated. ')),
      ]),
      NetworkInterfaces: v.intersect([
        NetworkInterfaceListSchema,
        v.pipe(
          v.any(),
          v.description(
            'One or more network interfaces of the endpoint. Also known as an interface endpoint. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The connection endpoint for connecting to an Amazon Redshift cluster through the proxy.',
  ),
)

export type VpcEndpointSchema = v.InferOutput<typeof VpcEndpointSchema>

export const VpcEndpointsListSchema = v.array(v.intersect([VpcEndpointSchema, v.any()]))

export type VpcEndpointsListSchema = v.InferOutput<typeof VpcEndpointsListSchema>

export const EndpointSchema = v.pipe(
  v.partial(
    v.object({
      Address: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The DNS address of the Cluster.')),
      ]),
      Port: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The port that the database engine is listening on.')),
      ]),
      VpcEndpoints: v.intersect([
        VpcEndpointsListSchema,
        v.pipe(v.any(), v.description('Describes a connection endpoint.')),
      ]),
    }),
  ),
  v.description('Describes a connection endpoint.'),
)

export type EndpointSchema = v.InferOutput<typeof EndpointSchema>

export const ClusterSecurityGroupMembershipSchema = v.pipe(
  v.partial(
    v.object({
      ClusterSecurityGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the cluster security group.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status of the cluster security group.')),
      ]),
    }),
  ),
  v.description('Describes a cluster security group.'),
)

export type ClusterSecurityGroupMembershipSchema = v.InferOutput<
  typeof ClusterSecurityGroupMembershipSchema
>

export const ClusterSecurityGroupMembershipListSchema = v.array(
  v.intersect([ClusterSecurityGroupMembershipSchema, v.any()]),
)

export type ClusterSecurityGroupMembershipListSchema = v.InferOutput<
  typeof ClusterSecurityGroupMembershipListSchema
>

export const VpcSecurityGroupMembershipSchema = v.pipe(
  v.partial(
    v.object({
      VpcSecurityGroupId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier of the VPC security group.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status of the VPC security group.')),
      ]),
    }),
  ),
  v.description('Describes the members of a VPC security group.'),
)

export type VpcSecurityGroupMembershipSchema = v.InferOutput<
  typeof VpcSecurityGroupMembershipSchema
>

export const VpcSecurityGroupMembershipListSchema = v.array(
  v.intersect([VpcSecurityGroupMembershipSchema, v.any()]),
)

export type VpcSecurityGroupMembershipListSchema = v.InferOutput<
  typeof VpcSecurityGroupMembershipListSchema
>

export const ClusterParameterStatusSchema = v.pipe(
  v.partial(
    v.object({
      ParameterName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the parameter.')),
      ]),
      ParameterApplyStatus: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the parameter that indicates whether the parameter is in sync with the database, waiting for a cluster reboot, or encountered an error when being applied.</p> <p>The following are possible statuses and descriptions.</p> <ul> <li> <p> <code>in-sync</code>: The parameter value is in sync with the database.</p> </li> <li> <p> <code>pending-reboot</code>: The parameter value will be applied after the cluster reboots.</p> </li> <li> <p> <code>applying</code>: The parameter value is being applied to the database.</p> </li> <li> <p> <code>invalid-parameter</code>: Cannot apply the parameter value because it has an invalid value or syntax.</p> </li> <li> <p> <code>apply-deferred</code>: The parameter contains static property changes. The changes are deferred until the cluster reboots.</p> </li> <li> <p> <code>apply-error</code>: Cannot connect to the cluster. The parameter change will be applied after the cluster reboots.</p> </li> <li> <p> <code>unknown-error</code>: Cannot apply the parameter change right now. The change will be applied after the cluster reboots.</p> </li> </ul>',
          ),
        ),
      ]),
      ParameterApplyErrorDescription: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The error that prevented the parameter from being applied to the database.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes the status of a parameter group.'),
)

export type ClusterParameterStatusSchema = v.InferOutput<typeof ClusterParameterStatusSchema>

export const ClusterParameterStatusListSchema = v.array(ClusterParameterStatusSchema)

export type ClusterParameterStatusListSchema = v.InferOutput<
  typeof ClusterParameterStatusListSchema
>

export const ClusterParameterGroupStatusSchema = v.pipe(
  v.partial(
    v.object({
      ParameterGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the cluster parameter group.')),
      ]),
      ParameterApplyStatus: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status of parameter updates.')),
      ]),
      ClusterParameterStatusList: v.intersect([
        ClusterParameterStatusListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The list of parameter statuses.</p> <p> For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes the status of a parameter group.'),
)

export type ClusterParameterGroupStatusSchema = v.InferOutput<
  typeof ClusterParameterGroupStatusSchema
>

export const ClusterParameterGroupStatusListSchema = v.array(
  v.intersect([ClusterParameterGroupStatusSchema, v.any()]),
)

export type ClusterParameterGroupStatusListSchema = v.InferOutput<
  typeof ClusterParameterGroupStatusListSchema
>

export const BooleanOptionalSchema = v.boolean()

export type BooleanOptionalSchema = v.InferOutput<typeof BooleanOptionalSchema>

export const PendingModifiedValuesSchema = v.pipe(
  v.partial(
    v.object({
      MasterUserPassword: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pending or in-progress change of the admin user password for the cluster.',
          ),
        ),
      ]),
      NodeType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description("The pending or in-progress change of the cluster's node type."),
        ),
      ]),
      NumberOfNodes: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description('The pending or in-progress change of the number of nodes in the cluster.'),
        ),
      ]),
      ClusterType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The pending or in-progress change of the cluster type.')),
      ]),
      ClusterVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The pending or in-progress change of the service version.')),
      ]),
      AutomatedSnapshotRetentionPeriod: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pending or in-progress change of the automated snapshot retention period.',
          ),
        ),
      ]),
      ClusterIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The pending or in-progress change of the new identifier for the cluster.'),
        ),
      ]),
      PubliclyAccessible: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The pending or in-progress change of the ability to connect to the cluster from the public network.',
          ),
        ),
      ]),
      EnhancedVpcRouting: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An option that specifies whether to create the cluster with enhanced VPC routing enabled. To create a cluster that uses enhanced VPC routing, the cluster must be in a VPC. For more information, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/enhanced-vpc-routing.html">Enhanced VPC Routing</a> in the Amazon Redshift Cluster Management Guide.</p> <p>If this option is <code>true</code>, enhanced VPC routing is enabled. </p> <p>Default: false</p>',
          ),
        ),
      ]),
      MaintenanceTrackName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the maintenance track that the cluster will change to during the next maintenance window.',
          ),
        ),
      ]),
      EncryptionType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The encryption type for a cluster. Possible values are: KMS and None. '),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes cluster attributes that are in a pending state. A change to one or more the attributes was requested and is in progress or will be applied.',
  ),
)

export type PendingModifiedValuesSchema = v.InferOutput<typeof PendingModifiedValuesSchema>

export const RestoreStatusSchema = v.pipe(
  v.partial(
    v.object({
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the restore action. Returns starting, restoring, completed, or failed.',
          ),
        ),
      ]),
      CurrentRestoreRateInMegaBytesPerSecond: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of megabytes per second being transferred from the backup storage. Returns the average rate for a completed backup. This field is only updated when you restore to DC2 and DS2 node types. ',
          ),
        ),
      ]),
      SnapshotSizeInMegaBytes: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The size of the set of snapshot data used to restore the cluster. This field is only updated when you restore to DC2 and DS2 node types. ',
          ),
        ),
      ]),
      ProgressInMegaBytes: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of megabytes that have been transferred from snapshot storage. This field is only updated when you restore to DC2 and DS2 node types. ',
          ),
        ),
      ]),
      ElapsedTimeInSeconds: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of time an in-progress restore has been running, or the amount of time it took a completed restore to finish. This field is only updated when you restore to DC2 and DS2 node types. ',
          ),
        ),
      ]),
      EstimatedTimeToCompletionInSeconds: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The estimate of the time remaining before the restore will complete. Returns 0 for a completed restore. This field is only updated when you restore to DC2 and DS2 node types. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes the status of a cluster restore action. Returns null if the cluster was not created by restoring a snapshot.',
  ),
)

export type RestoreStatusSchema = v.InferOutput<typeof RestoreStatusSchema>

export const DataTransferProgressSchema = v.pipe(
  v.partial(
    v.object({
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the status of the cluster. While the transfer is in progress the status is <code>transferringdata</code>.',
          ),
        ),
      ]),
      CurrentRateInMegaBytesPerSecond: v.intersect([
        DoubleOptionalSchema,
        v.pipe(v.any(), v.description("Describes the data transfer rate in MB's per second.")),
      ]),
      TotalDataInMegaBytes: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description('Describes the total amount of data to be transfered in megabytes.'),
        ),
      ]),
      DataTransferredInMegaBytes: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description("Describes the total amount of data that has been transfered in MB's."),
        ),
      ]),
      EstimatedTimeToCompletionInSeconds: v.intersect([
        LongOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the estimated number of seconds remaining to complete the transfer.',
          ),
        ),
      ]),
      ElapsedTimeInSeconds: v.intersect([
        LongOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes the number of seconds that have elapsed during the data transfer.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes the status of a cluster while it is in the process of resizing with an incremental resize.',
  ),
)

export type DataTransferProgressSchema = v.InferOutput<typeof DataTransferProgressSchema>

export const HsmStatusSchema = v.pipe(
  v.partial(
    v.object({
      HsmClientCertificateIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the name of the HSM client certificate the Amazon Redshift cluster uses to retrieve the data encryption keys stored in an HSM.',
          ),
        ),
      ]),
      HsmConfigurationIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the name of the HSM configuration that contains the information the Amazon Redshift cluster can use to retrieve and store keys in an HSM.',
          ),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Reports whether the Amazon Redshift cluster has finished applying any HSM settings changes specified in a modify cluster command.</p> <p>Values: active, applying</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes the status of changes to HSM settings.'),
)

export type HsmStatusSchema = v.InferOutput<typeof HsmStatusSchema>

export const ClusterSnapshotCopyStatusSchema = v.pipe(
  v.partial(
    v.object({
      DestinationRegion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The destination region that snapshots are automatically copied to when cross-region snapshot copy is enabled.',
          ),
        ),
      ]),
      RetentionPeriod: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of days that automated snapshots are retained in the destination region after they are copied from a source region.',
          ),
        ),
      ]),
      ManualSnapshotRetentionPeriod: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of days that automated snapshots are retained in the destination region after they are copied from a source region. If the value is -1, the manual snapshot is retained indefinitely. </p> <p>The value must be either -1 or an integer between 1 and 3,653.</p>',
          ),
        ),
      ]),
      SnapshotCopyGrantName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the snapshot copy grant.')),
      ]),
    }),
  ),
  v.description(
    'Returns the destination region and retention period that are configured for cross-region snapshot copy.',
  ),
)

export type ClusterSnapshotCopyStatusSchema = v.InferOutput<typeof ClusterSnapshotCopyStatusSchema>

export const ClusterNodeSchema = v.pipe(
  v.partial(
    v.object({
      NodeRole: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Whether the node is a leader node or a compute node.')),
      ]),
      PrivateIPAddress: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The private IP address of a node within a cluster.')),
      ]),
      PublicIPAddress: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The public IP address of a node within a cluster.')),
      ]),
    }),
  ),
  v.description('The identifier of a node in a cluster.'),
)

export type ClusterNodeSchema = v.InferOutput<typeof ClusterNodeSchema>

export const ClusterNodesListSchema = v.array(ClusterNodeSchema)

export type ClusterNodesListSchema = v.InferOutput<typeof ClusterNodesListSchema>

export const ElasticIpStatusSchema = v.pipe(
  v.partial(
    v.object({
      ElasticIp: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The elastic IP (EIP) address for the cluster.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status of the elastic IP (EIP) address.')),
      ]),
    }),
  ),
  v.description('Describes the status of the elastic IP (EIP) address.'),
)

export type ElasticIpStatusSchema = v.InferOutput<typeof ElasticIpStatusSchema>

export const ClusterIamRoleSchema = v.pipe(
  v.partial(
    v.object({
      IamRoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM role, for example, <code>arn:aws:iam::123456789012:role/RedshiftCopyUnload</code>. ',
          ),
        ),
      ]),
      ApplyStatus: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A value that describes the status of the IAM role's association with an Amazon Redshift cluster.</p> <p>The following are possible statuses and descriptions.</p> <ul> <li> <p> <code>in-sync</code>: The role is available for use by the cluster.</p> </li> <li> <p> <code>adding</code>: The role is in the process of being associated with the cluster.</p> </li> <li> <p> <code>removing</code>: The role is in the process of being disassociated with the cluster.</p> </li> </ul>",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'An Identity and Access Management (IAM) role that can be used by the associated Amazon Redshift cluster to access other Amazon Web Services services.',
  ),
)

export type ClusterIamRoleSchema = v.InferOutput<typeof ClusterIamRoleSchema>

export const ClusterIamRoleListSchema = v.array(v.intersect([ClusterIamRoleSchema, v.any()]))

export type ClusterIamRoleListSchema = v.InferOutput<typeof ClusterIamRoleListSchema>

export const PendingActionsListSchema = v.array(StringSchema)

export type PendingActionsListSchema = v.InferOutput<typeof PendingActionsListSchema>

export const DeferredMaintenanceWindowSchema = v.pipe(
  v.partial(
    v.object({
      DeferMaintenanceIdentifier: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A unique identifier for the maintenance window.')),
      ]),
      DeferMaintenanceStartTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A timestamp for the beginning of the time period when we defer maintenance.',
          ),
        ),
      ]),
      DeferMaintenanceEndTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(' A timestamp for the end of the time period when we defer maintenance.'),
        ),
      ]),
    }),
  ),
  v.description('Describes a deferred maintenance window'),
)

export type DeferredMaintenanceWindowSchema = v.InferOutput<typeof DeferredMaintenanceWindowSchema>

export const DeferredMaintenanceWindowsListSchema = v.array(
  v.intersect([DeferredMaintenanceWindowSchema, v.any()]),
)

export type DeferredMaintenanceWindowsListSchema = v.InferOutput<
  typeof DeferredMaintenanceWindowsListSchema
>

export const ScheduleStateSchema = v.picklist(['MODIFYING', 'ACTIVE', 'FAILED'])

export type ScheduleStateSchema = v.InferOutput<typeof ScheduleStateSchema>

export const ResizeInfoSchema = v.pipe(
  v.partial(
    v.object({
      ResizeType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Returns the value <code>ClassicResize</code>.')),
      ]),
      AllowCancelResize: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('A boolean value indicating if the resize operation can be cancelled.'),
        ),
      ]),
    }),
  ),
  v.description('Describes a resize operation.'),
)

export type ResizeInfoSchema = v.InferOutput<typeof ResizeInfoSchema>

export const AquaStatusSchema = v.picklist(['enabled', 'disabled', 'applying'])

export type AquaStatusSchema = v.InferOutput<typeof AquaStatusSchema>

export const AquaConfigurationStatusSchema = v.picklist(['enabled', 'disabled', 'auto'])

export type AquaConfigurationStatusSchema = v.InferOutput<typeof AquaConfigurationStatusSchema>

export const AquaConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      AquaStatus: v.intersect([
        AquaStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'This field is retired. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator).',
          ),
        ),
      ]),
      AquaConfigurationStatus: v.intersect([
        AquaConfigurationStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'This field is retired. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator).',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The operation that uses this structure is retired. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator).',
  ),
)

export type AquaConfigurationSchema = v.InferOutput<typeof AquaConfigurationSchema>

export const ReservedNodeExchangeStatusTypeSchema = v.picklist([
  'REQUESTED',
  'PENDING',
  'IN_PROGRESS',
  'RETRYING',
  'SUCCEEDED',
  'FAILED',
])

export type ReservedNodeExchangeStatusTypeSchema = v.InferOutput<
  typeof ReservedNodeExchangeStatusTypeSchema
>

export const ReservedNodeExchangeStatusSchema = v.pipe(
  v.partial(
    v.object({
      ReservedNodeExchangeRequestId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier of the reserved-node exchange request.')),
      ]),
      Status: v.intersect([
        ReservedNodeExchangeStatusTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the reserved-node exchange request. Statuses include in-progress and requested.',
          ),
        ),
      ]),
      RequestTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'A date and time that indicate when the reserved-node exchange was requested.',
          ),
        ),
      ]),
      SourceReservedNodeId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier of the source reserved node.')),
      ]),
      SourceReservedNodeType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The source reserved-node type, for example ds2.xlarge.')),
      ]),
      SourceReservedNodeCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The source reserved-node count in the cluster.')),
      ]),
      TargetReservedNodeOfferingId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier of the target reserved node offering.')),
      ]),
      TargetReservedNodeType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The node type of the target reserved node, for example ra3.4xlarge.'),
        ),
      ]),
      TargetReservedNodeCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The count of target reserved nodes in the cluster.')),
      ]),
    }),
  ),
  v.description(
    'Reserved-node status details, such as the source reserved-node identifier, the target reserved-node identifier, the node type, the node count, and other details.',
  ),
)

export type ReservedNodeExchangeStatusSchema = v.InferOutput<
  typeof ReservedNodeExchangeStatusSchema
>

export const ClusterSchema = v.pipe(
  v.partial(
    v.object({
      ClusterIdentifier: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique identifier of the cluster.')),
      ]),
      NodeType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The node type for the nodes in the cluster.')),
      ]),
      ClusterStatus: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The current state of the cluster. Possible values are the following:</p> <ul> <li> <p> <code>available</code> </p> </li> <li> <p> <code>available, prep-for-resize</code> </p> </li> <li> <p> <code>available, resize-cleanup</code> </p> </li> <li> <p> <code>cancelling-resize</code> </p> </li> <li> <p> <code>creating</code> </p> </li> <li> <p> <code>deleting</code> </p> </li> <li> <p> <code>final-snapshot</code> </p> </li> <li> <p> <code>hardware-failure</code> </p> </li> <li> <p> <code>incompatible-hsm</code> </p> </li> <li> <p> <code>incompatible-network</code> </p> </li> <li> <p> <code>incompatible-parameters</code> </p> </li> <li> <p> <code>incompatible-restore</code> </p> </li> <li> <p> <code>modifying</code> </p> </li> <li> <p> <code>paused</code> </p> </li> <li> <p> <code>rebooting</code> </p> </li> <li> <p> <code>renaming</code> </p> </li> <li> <p> <code>resizing</code> </p> </li> <li> <p> <code>rotating-keys</code> </p> </li> <li> <p> <code>storage-full</code> </p> </li> <li> <p> <code>updating-hsm</code> </p> </li> </ul>',
          ),
        ),
      ]),
      ClusterAvailabilityStatus: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The availability status of the cluster for queries. Possible values are the following:</p> <ul> <li> <p>Available - The cluster is available for queries. </p> </li> <li> <p>Unavailable - The cluster is not available for queries.</p> </li> <li> <p>Maintenance - The cluster is intermittently available for queries due to maintenance activities.</p> </li> <li> <p>Modifying - The cluster is intermittently available for queries due to changes that modify the cluster.</p> </li> <li> <p>Failed - The cluster failed and is not available for queries.</p> </li> </ul>',
          ),
        ),
      ]),
      ModifyStatus: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The status of a modify operation, if any, initiated for the cluster.'),
        ),
      ]),
      MasterUsername: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The admin user name for the cluster. This name is used to connect to the database that is specified in the <b>DBName</b> parameter. ',
          ),
        ),
      ]),
      DBName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the initial database that was created when the cluster was created. This same name is returned for the life of the cluster. If an initial database was not specified, a database named <code>dev</code>dev was created by default. ',
          ),
        ),
      ]),
      Endpoint: v.intersect([
        EndpointSchema,
        v.pipe(v.any(), v.description('The connection endpoint.')),
      ]),
      ClusterCreateTime: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The date and time that the cluster was created.')),
      ]),
      AutomatedSnapshotRetentionPeriod: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The number of days that automatic cluster snapshots are retained.'),
        ),
      ]),
      ManualSnapshotRetentionPeriod: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The default number of days to retain a manual snapshot. If the value is -1, the snapshot is retained indefinitely. This setting doesn't change the retention period of existing snapshots.</p> <p>The value must be either -1 or an integer between 1 and 3,653.</p>",
          ),
        ),
      ]),
      ClusterSecurityGroups: v.intersect([
        ClusterSecurityGroupMembershipListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of cluster security group that are associated with the cluster. Each security group is represented by an element that contains <code>ClusterSecurityGroup.Name</code> and <code>ClusterSecurityGroup.Status</code> subelements. </p> <p>Cluster security groups are used when the cluster is not created in an Amazon Virtual Private Cloud (VPC). Clusters that are created in a VPC use VPC security groups, which are listed by the <b>VpcSecurityGroups</b> parameter. </p>',
          ),
        ),
      ]),
      VpcSecurityGroups: v.intersect([
        VpcSecurityGroupMembershipListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of Amazon Virtual Private Cloud (Amazon VPC) security groups that are associated with the cluster. This parameter is returned only if the cluster is in a VPC.',
          ),
        ),
      ]),
      ClusterParameterGroups: v.intersect([
        ClusterParameterGroupStatusListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of cluster parameter groups that are associated with this cluster. Each parameter group in the list is returned with its status.',
          ),
        ),
      ]),
      ClusterSubnetGroupName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the subnet group that is associated with the cluster. This parameter is valid only when the cluster is in a VPC.',
          ),
        ),
      ]),
      VpcId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the VPC the cluster is in, if the cluster is in a VPC.'),
        ),
      ]),
      AvailabilityZone: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the Availability Zone in which the cluster is located.'),
        ),
      ]),
      PreferredMaintenanceWindow: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The weekly time range, in Universal Coordinated Time (UTC), during which system maintenance can occur.',
          ),
        ),
      ]),
      PendingModifiedValues: v.intersect([
        PendingModifiedValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that, if present, indicates that changes to the cluster are pending. Specific pending changes are identified by subelements.',
          ),
        ),
      ]),
      ClusterVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The version ID of the Amazon Redshift engine that is running on the cluster.',
          ),
        ),
      ]),
      AllowVersionUpgrade: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A boolean value that, if <code>true</code>, indicates that major version upgrades will be applied automatically to the cluster during the maintenance window. ',
          ),
        ),
      ]),
      NumberOfNodes: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of compute nodes in the cluster.')),
      ]),
      PubliclyAccessible: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A boolean value that, if <code>true</code>, indicates that the cluster can be accessed from a public network.',
          ),
        ),
      ]),
      Encrypted: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A boolean value that, if <code>true</code>, indicates that data in the cluster is encrypted at rest.',
          ),
        ),
      ]),
      RestoreStatus: v.intersect([
        RestoreStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that describes the status of a cluster restore action. This parameter returns null if the cluster was not created by restoring a snapshot.',
          ),
        ),
      ]),
      DataTransferProgress: v.intersect([
        DataTransferProgressSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
      HsmStatus: v.intersect([
        HsmStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that reports whether the Amazon Redshift cluster has finished applying any hardware security module (HSM) settings changes specified in a modify cluster command.</p> <p>Values: active, applying</p>',
          ),
        ),
      ]),
      ClusterSnapshotCopyStatus: v.intersect([
        ClusterSnapshotCopyStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that returns the destination region and retention period that are configured for cross-region snapshot copy.',
          ),
        ),
      ]),
      ClusterPublicKey: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The public key for the cluster.')),
      ]),
      ClusterNodes: v.intersect([
        ClusterNodesListSchema,
        v.pipe(v.any(), v.description('The nodes in the cluster.')),
      ]),
      ElasticIpStatus: v.intersect([
        ElasticIpStatusSchema,
        v.pipe(v.any(), v.description('The status of the elastic IP (EIP) address.')),
      ]),
      ClusterRevisionNumber: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The specific revision number of the database in the cluster.'),
        ),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The list of tags for the cluster.')),
      ]),
      KmsKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Key Management Service (KMS) key ID of the encryption key used to encrypt data in the cluster.',
          ),
        ),
      ]),
      EnhancedVpcRouting: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An option that specifies whether to create the cluster with enhanced VPC routing enabled. To create a cluster that uses enhanced VPC routing, the cluster must be in a VPC. For more information, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/enhanced-vpc-routing.html">Enhanced VPC Routing</a> in the Amazon Redshift Cluster Management Guide.</p> <p>If this option is <code>true</code>, enhanced VPC routing is enabled. </p> <p>Default: false</p>',
          ),
        ),
      ]),
      IamRoles: v.intersect([
        ClusterIamRoleListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of Identity and Access Management (IAM) roles that can be used by the cluster to access other Amazon Web Services services.',
          ),
        ),
      ]),
      PendingActions: v.intersect([
        PendingActionsListSchema,
        v.pipe(v.any(), v.description('Cluster operations that are waiting to be started.')),
      ]),
      MaintenanceTrackName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the maintenance track for the cluster.')),
      ]),
      ElasticResizeNumberOfNodeOptions: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of nodes that you can resize the cluster to with the elastic resize method. ',
          ),
        ),
      ]),
      DeferredMaintenanceWindows: v.intersect([
        DeferredMaintenanceWindowsListSchema,
        v.pipe(
          v.any(),
          v.description('Describes a group of <code>DeferredMaintenanceWindow</code> objects.'),
        ),
      ]),
      SnapshotScheduleIdentifier: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A unique identifier for the cluster snapshot schedule.')),
      ]),
      SnapshotScheduleState: v.intersect([
        ScheduleStateSchema,
        v.pipe(v.any(), v.description('The current state of the cluster snapshot schedule.')),
      ]),
      ExpectedNextSnapshotScheduleTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time when the next snapshot is expected to be taken for clusters with a valid snapshot schedule and backups enabled. ',
          ),
        ),
      ]),
      ExpectedNextSnapshotScheduleTimeStatus: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The status of next expected snapshot for clusters having a valid snapshot schedule and backups enabled. Possible values are the following:</p> <ul> <li> <p>OnTrack - The next snapshot is expected to be taken on time. </p> </li> <li> <p>Pending - The next snapshot is pending to be taken. </p> </li> </ul>',
          ),
        ),
      ]),
      NextMaintenanceWindowStartTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time in UTC when system maintenance can begin.'),
        ),
      ]),
      ResizeInfo: v.intersect([
        ResizeInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Returns the following:</p> <ul> <li> <p>AllowCancelResize: a boolean value indicating if the resize operation can be cancelled.</p> </li> <li> <p>ResizeType: Returns ClassicResize</p> </li> </ul>',
          ),
        ),
      ]),
      AvailabilityZoneRelocationStatus: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Describes the status of the Availability Zone relocation operation.'),
        ),
      ]),
      ClusterNamespaceArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The namespace Amazon Resource Name (ARN) of the cluster.')),
      ]),
      TotalStorageCapacityInMegaBytes: v.intersect([
        LongOptionalSchema,
        v.pipe(v.any(), v.description('The total storage capacity of the cluster in megabytes. ')),
      ]),
      AquaConfiguration: v.intersect([
        AquaConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'This field is retired. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator).',
          ),
        ),
      ]),
      DefaultIamRoleArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) for the IAM role set as default for the cluster.',
          ),
        ),
      ]),
      ReservedNodeExchangeStatus: v.intersect([
        ReservedNodeExchangeStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the reserved-node exchange request. Statuses include in-progress and requested.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a cluster.'),
)

export type ClusterSchema = v.InferOutput<typeof ClusterSchema>

export const CreateClusterResultSchema = v.partial(v.object({ Cluster: ClusterSchema }))

export type CreateClusterResultSchema = v.InferOutput<typeof CreateClusterResultSchema>

export const ClusterAlreadyExistsFaultSchema = v.any()

export type ClusterAlreadyExistsFaultSchema = v.InferOutput<typeof ClusterAlreadyExistsFaultSchema>

export const InsufficientClusterCapacityFaultSchema = v.any()

export type InsufficientClusterCapacityFaultSchema = v.InferOutput<
  typeof InsufficientClusterCapacityFaultSchema
>

export const ClusterParameterGroupNotFoundFaultSchema = v.any()

export type ClusterParameterGroupNotFoundFaultSchema = v.InferOutput<
  typeof ClusterParameterGroupNotFoundFaultSchema
>

export const ClusterQuotaExceededFaultSchema = v.any()

export type ClusterQuotaExceededFaultSchema = v.InferOutput<typeof ClusterQuotaExceededFaultSchema>

export const NumberOfNodesQuotaExceededFaultSchema = v.any()

export type NumberOfNodesQuotaExceededFaultSchema = v.InferOutput<
  typeof NumberOfNodesQuotaExceededFaultSchema
>

export const NumberOfNodesPerClusterLimitExceededFaultSchema = v.any()

export type NumberOfNodesPerClusterLimitExceededFaultSchema = v.InferOutput<
  typeof NumberOfNodesPerClusterLimitExceededFaultSchema
>

export const ClusterSubnetGroupNotFoundFaultSchema = v.any()

export type ClusterSubnetGroupNotFoundFaultSchema = v.InferOutput<
  typeof ClusterSubnetGroupNotFoundFaultSchema
>

export const InvalidVPCNetworkStateFaultSchema = v.any()

export type InvalidVPCNetworkStateFaultSchema = v.InferOutput<
  typeof InvalidVPCNetworkStateFaultSchema
>

export const InvalidClusterSubnetGroupStateFaultSchema = v.any()

export type InvalidClusterSubnetGroupStateFaultSchema = v.InferOutput<
  typeof InvalidClusterSubnetGroupStateFaultSchema
>

export const InvalidSubnetSchema = v.any()

export type InvalidSubnetSchema = v.InferOutput<typeof InvalidSubnetSchema>

export const UnauthorizedOperationSchema = v.any()

export type UnauthorizedOperationSchema = v.InferOutput<typeof UnauthorizedOperationSchema>

export const HsmClientCertificateNotFoundFaultSchema = v.any()

export type HsmClientCertificateNotFoundFaultSchema = v.InferOutput<
  typeof HsmClientCertificateNotFoundFaultSchema
>

export const HsmConfigurationNotFoundFaultSchema = v.any()

export type HsmConfigurationNotFoundFaultSchema = v.InferOutput<
  typeof HsmConfigurationNotFoundFaultSchema
>

export const InvalidElasticIpFaultSchema = v.any()

export type InvalidElasticIpFaultSchema = v.InferOutput<typeof InvalidElasticIpFaultSchema>

export const TagLimitExceededFaultSchema = v.any()

export type TagLimitExceededFaultSchema = v.InferOutput<typeof TagLimitExceededFaultSchema>

export const InvalidTagFaultSchema = v.any()

export type InvalidTagFaultSchema = v.InferOutput<typeof InvalidTagFaultSchema>

export const InvalidClusterTrackFaultSchema = v.any()

export type InvalidClusterTrackFaultSchema = v.InferOutput<typeof InvalidClusterTrackFaultSchema>

export const SnapshotScheduleNotFoundFaultSchema = v.any()

export type SnapshotScheduleNotFoundFaultSchema = v.InferOutput<
  typeof SnapshotScheduleNotFoundFaultSchema
>

export const ClusterParameterGroupSchema = v.pipe(
  v.partial(
    v.object({
      ParameterGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the cluster parameter group.')),
      ]),
      ParameterGroupFamily: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the cluster parameter group family that this cluster parameter group is compatible with.',
          ),
        ),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the parameter group.')),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The list of tags for the cluster parameter group.')),
      ]),
    }),
  ),
  v.description('Describes a parameter group.'),
)

export type ClusterParameterGroupSchema = v.InferOutput<typeof ClusterParameterGroupSchema>

export const CreateClusterParameterGroupResultSchema = v.partial(
  v.object({ ClusterParameterGroup: ClusterParameterGroupSchema }),
)

export type CreateClusterParameterGroupResultSchema = v.InferOutput<
  typeof CreateClusterParameterGroupResultSchema
>

export const ClusterParameterGroupQuotaExceededFaultSchema = v.any()

export type ClusterParameterGroupQuotaExceededFaultSchema = v.InferOutput<
  typeof ClusterParameterGroupQuotaExceededFaultSchema
>

export const ClusterParameterGroupAlreadyExistsFaultSchema = v.any()

export type ClusterParameterGroupAlreadyExistsFaultSchema = v.InferOutput<
  typeof ClusterParameterGroupAlreadyExistsFaultSchema
>

export const CreateClusterSecurityGroupResultSchema = v.partial(
  v.object({ ClusterSecurityGroup: ClusterSecurityGroupSchema }),
)

export type CreateClusterSecurityGroupResultSchema = v.InferOutput<
  typeof CreateClusterSecurityGroupResultSchema
>

export const ClusterSecurityGroupAlreadyExistsFaultSchema = v.any()

export type ClusterSecurityGroupAlreadyExistsFaultSchema = v.InferOutput<
  typeof ClusterSecurityGroupAlreadyExistsFaultSchema
>

export const ClusterSecurityGroupQuotaExceededFaultSchema = v.any()

export type ClusterSecurityGroupQuotaExceededFaultSchema = v.InferOutput<
  typeof ClusterSecurityGroupQuotaExceededFaultSchema
>

export const CreateClusterSnapshotResultSchema = v.partial(v.object({ Snapshot: SnapshotSchema }))

export type CreateClusterSnapshotResultSchema = v.InferOutput<
  typeof CreateClusterSnapshotResultSchema
>

export const SupportedPlatformSchema = v.pipe(
  v.partial(
    v.object({ Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('<p/>'))]) }),
  ),
  v.description('A list of supported platforms for orderable clusters.'),
)

export type SupportedPlatformSchema = v.InferOutput<typeof SupportedPlatformSchema>

export const SupportedPlatformsListSchema = v.array(v.intersect([SupportedPlatformSchema, v.any()]))

export type SupportedPlatformsListSchema = v.InferOutput<typeof SupportedPlatformsListSchema>

export const AvailabilityZoneSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the availability zone.')),
      ]),
      SupportedPlatforms: v.intersect([
        SupportedPlatformsListSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
    }),
  ),
  v.description('Describes an availability zone.'),
)

export type AvailabilityZoneSchema = v.InferOutput<typeof AvailabilityZoneSchema>

export const SubnetSchema = v.pipe(
  v.partial(
    v.object({
      SubnetIdentifier: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier of the subnet.')),
      ]),
      SubnetAvailabilityZone: v.intersect([
        AvailabilityZoneSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
      SubnetStatus: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status of the subnet.')),
      ]),
    }),
  ),
  v.description('Describes a subnet.'),
)

export type SubnetSchema = v.InferOutput<typeof SubnetSchema>

export const SubnetListSchema = v.array(v.intersect([SubnetSchema, v.any()]))

export type SubnetListSchema = v.InferOutput<typeof SubnetListSchema>

export const ClusterSubnetGroupSchema = v.pipe(
  v.partial(
    v.object({
      ClusterSubnetGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the cluster subnet group.')),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the cluster subnet group.')),
      ]),
      VpcId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The VPC ID of the cluster subnet group.')),
      ]),
      SubnetGroupStatus: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the cluster subnet group. Possible values are <code>Complete</code>, <code>Incomplete</code> and <code>Invalid</code>. ',
          ),
        ),
      ]),
      Subnets: v.intersect([
        SubnetListSchema,
        v.pipe(v.any(), v.description('A list of the VPC <a>Subnet</a> elements. ')),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The list of tags for the cluster subnet group.')),
      ]),
    }),
  ),
  v.description('Describes a subnet group.'),
)

export type ClusterSubnetGroupSchema = v.InferOutput<typeof ClusterSubnetGroupSchema>

export const CreateClusterSubnetGroupResultSchema = v.partial(
  v.object({ ClusterSubnetGroup: ClusterSubnetGroupSchema }),
)

export type CreateClusterSubnetGroupResultSchema = v.InferOutput<
  typeof CreateClusterSubnetGroupResultSchema
>

export const ClusterSubnetGroupAlreadyExistsFaultSchema = v.any()

export type ClusterSubnetGroupAlreadyExistsFaultSchema = v.InferOutput<
  typeof ClusterSubnetGroupAlreadyExistsFaultSchema
>

export const ClusterSubnetGroupQuotaExceededFaultSchema = v.any()

export type ClusterSubnetGroupQuotaExceededFaultSchema = v.InferOutput<
  typeof ClusterSubnetGroupQuotaExceededFaultSchema
>

export const ClusterSubnetQuotaExceededFaultSchema = v.any()

export type ClusterSubnetQuotaExceededFaultSchema = v.InferOutput<
  typeof ClusterSubnetQuotaExceededFaultSchema
>

export const EndpointAccessSchema = v.pipe(
  v.partial(
    v.object({
      ClusterIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The cluster identifier of the cluster associated with the endpoint.'),
        ),
      ]),
      ResourceOwner: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Web Services account ID of the owner of the cluster.'),
        ),
      ]),
      SubnetGroupName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The subnet group name where Amazon Redshift chooses to deploy the endpoint.',
          ),
        ),
      ]),
      EndpointStatus: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status of the endpoint.')),
      ]),
      EndpointName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the endpoint.')),
      ]),
      EndpointCreateTime: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The time (UTC) that the endpoint was created.')),
      ]),
      Port: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The port number on which the cluster accepts incoming connections.'),
        ),
      ]),
      Address: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The DNS address of the endpoint.')),
      ]),
      VpcSecurityGroups: v.intersect([
        VpcSecurityGroupMembershipListSchema,
        v.pipe(v.any(), v.description('The security groups associated with the endpoint.')),
      ]),
      VpcEndpoint: VpcEndpointSchema,
    }),
  ),
  v.description('Describes a Redshift-managed VPC endpoint.'),
)

export type EndpointAccessSchema = v.InferOutput<typeof EndpointAccessSchema>

export const AccessToClusterDeniedFaultSchema = v.any()

export type AccessToClusterDeniedFaultSchema = v.InferOutput<
  typeof AccessToClusterDeniedFaultSchema
>

export const EndpointsPerClusterLimitExceededFaultSchema = v.any()

export type EndpointsPerClusterLimitExceededFaultSchema = v.InferOutput<
  typeof EndpointsPerClusterLimitExceededFaultSchema
>

export const EndpointsPerAuthorizationLimitExceededFaultSchema = v.any()

export type EndpointsPerAuthorizationLimitExceededFaultSchema = v.InferOutput<
  typeof EndpointsPerAuthorizationLimitExceededFaultSchema
>

export const EndpointAlreadyExistsFaultSchema = v.any()

export type EndpointAlreadyExistsFaultSchema = v.InferOutput<
  typeof EndpointAlreadyExistsFaultSchema
>

export const SourceIdsListSchema = v.array(v.intersect([StringSchema, v.any()]))

export type SourceIdsListSchema = v.InferOutput<typeof SourceIdsListSchema>

export const EventCategoriesListSchema = v.array(v.intersect([StringSchema, v.any()]))

export type EventCategoriesListSchema = v.InferOutput<typeof EventCategoriesListSchema>

export const EventSubscriptionSchema = v.pipe(
  v.partial(
    v.object({
      CustomerAwsId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services account associated with the Amazon Redshift event notification subscription.',
          ),
        ),
      ]),
      CustSubscriptionId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the Amazon Redshift event notification subscription.'),
        ),
      ]),
      SnsTopicArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Amazon SNS topic used by the event notification subscription.',
          ),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the Amazon Redshift event notification subscription.</p> <p>Constraints:</p> <ul> <li> <p>Can be one of the following: active | no-permission | topic-not-exist</p> </li> <li> <p>The status "no-permission" indicates that Amazon Redshift no longer has permission to post to the Amazon SNS topic. The status "topic-not-exist" indicates that the topic was deleted after the subscription was created.</p> </li> </ul>',
          ),
        ),
      ]),
      SubscriptionCreationTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time the Amazon Redshift event notification subscription was created.',
          ),
        ),
      ]),
      SourceType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The source type of the events returned by the Amazon Redshift event notification, such as cluster, cluster-snapshot, cluster-parameter-group, cluster-security-group, or scheduled-action. ',
          ),
        ),
      ]),
      SourceIdsList: v.intersect([
        SourceIdsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the sources that publish events to the Amazon Redshift event notification subscription.',
          ),
        ),
      ]),
      EventCategoriesList: v.intersect([
        EventCategoriesListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The list of Amazon Redshift event categories specified in the event notification subscription.</p> <p>Values: Configuration, Management, Monitoring, Security, Pending</p>',
          ),
        ),
      ]),
      Severity: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The event severity specified in the Amazon Redshift event notification subscription.</p> <p>Values: ERROR, INFO</p>',
          ),
        ),
      ]),
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A boolean value indicating whether the subscription is enabled; <code>true</code> indicates that the subscription is enabled.',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The list of tags for the event subscription.')),
      ]),
    }),
  ),
  v.description('Describes event subscriptions.'),
)

export type EventSubscriptionSchema = v.InferOutput<typeof EventSubscriptionSchema>

export const CreateEventSubscriptionResultSchema = v.partial(
  v.object({ EventSubscription: EventSubscriptionSchema }),
)

export type CreateEventSubscriptionResultSchema = v.InferOutput<
  typeof CreateEventSubscriptionResultSchema
>

export const EventSubscriptionQuotaExceededFaultSchema = v.any()

export type EventSubscriptionQuotaExceededFaultSchema = v.InferOutput<
  typeof EventSubscriptionQuotaExceededFaultSchema
>

export const SubscriptionAlreadyExistFaultSchema = v.any()

export type SubscriptionAlreadyExistFaultSchema = v.InferOutput<
  typeof SubscriptionAlreadyExistFaultSchema
>

export const SNSInvalidTopicFaultSchema = v.any()

export type SNSInvalidTopicFaultSchema = v.InferOutput<typeof SNSInvalidTopicFaultSchema>

export const SNSNoAuthorizationFaultSchema = v.any()

export type SNSNoAuthorizationFaultSchema = v.InferOutput<typeof SNSNoAuthorizationFaultSchema>

export const SNSTopicArnNotFoundFaultSchema = v.any()

export type SNSTopicArnNotFoundFaultSchema = v.InferOutput<typeof SNSTopicArnNotFoundFaultSchema>

export const SubscriptionEventIdNotFoundFaultSchema = v.any()

export type SubscriptionEventIdNotFoundFaultSchema = v.InferOutput<
  typeof SubscriptionEventIdNotFoundFaultSchema
>

export const SubscriptionCategoryNotFoundFaultSchema = v.any()

export type SubscriptionCategoryNotFoundFaultSchema = v.InferOutput<
  typeof SubscriptionCategoryNotFoundFaultSchema
>

export const SubscriptionSeverityNotFoundFaultSchema = v.any()

export type SubscriptionSeverityNotFoundFaultSchema = v.InferOutput<
  typeof SubscriptionSeverityNotFoundFaultSchema
>

export const SourceNotFoundFaultSchema = v.any()

export type SourceNotFoundFaultSchema = v.InferOutput<typeof SourceNotFoundFaultSchema>

export const HsmClientCertificateSchema = v.pipe(
  v.partial(
    v.object({
      HsmClientCertificateIdentifier: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier of the HSM client certificate.')),
      ]),
      HsmClientCertificatePublicKey: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The public key that the Amazon Redshift cluster will use to connect to the HSM. You must register the public key in the HSM.',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The list of tags for the HSM client certificate.')),
      ]),
    }),
  ),
  v.description(
    'Returns information about an HSM client certificate. The certificate is stored in a secure Hardware Storage Module (HSM), and used by the Amazon Redshift cluster to encrypt data files.',
  ),
)

export type HsmClientCertificateSchema = v.InferOutput<typeof HsmClientCertificateSchema>

export const CreateHsmClientCertificateResultSchema = v.partial(
  v.object({ HsmClientCertificate: HsmClientCertificateSchema }),
)

export type CreateHsmClientCertificateResultSchema = v.InferOutput<
  typeof CreateHsmClientCertificateResultSchema
>

export const HsmClientCertificateAlreadyExistsFaultSchema = v.any()

export type HsmClientCertificateAlreadyExistsFaultSchema = v.InferOutput<
  typeof HsmClientCertificateAlreadyExistsFaultSchema
>

export const HsmClientCertificateQuotaExceededFaultSchema = v.any()

export type HsmClientCertificateQuotaExceededFaultSchema = v.InferOutput<
  typeof HsmClientCertificateQuotaExceededFaultSchema
>

export const HsmConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      HsmConfigurationIdentifier: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the Amazon Redshift HSM configuration.')),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A text description of the HSM configuration.')),
      ]),
      HsmIpAddress: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IP address that the Amazon Redshift cluster must use to access the HSM.',
          ),
        ),
      ]),
      HsmPartitionName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the partition in the HSM where the Amazon Redshift clusters will store their database encryption keys.',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The list of tags for the HSM configuration.')),
      ]),
    }),
  ),
  v.description(
    'Returns information about an HSM configuration, which is an object that describes to Amazon Redshift clusters the information they require to connect to an HSM where they can store database encryption keys.',
  ),
)

export type HsmConfigurationSchema = v.InferOutput<typeof HsmConfigurationSchema>

export const CreateHsmConfigurationResultSchema = v.partial(
  v.object({ HsmConfiguration: HsmConfigurationSchema }),
)

export type CreateHsmConfigurationResultSchema = v.InferOutput<
  typeof CreateHsmConfigurationResultSchema
>

export const HsmConfigurationAlreadyExistsFaultSchema = v.any()

export type HsmConfigurationAlreadyExistsFaultSchema = v.InferOutput<
  typeof HsmConfigurationAlreadyExistsFaultSchema
>

export const HsmConfigurationQuotaExceededFaultSchema = v.any()

export type HsmConfigurationQuotaExceededFaultSchema = v.InferOutput<
  typeof HsmConfigurationQuotaExceededFaultSchema
>

export const ResizeClusterMessageSchema = v.pipe(
  v.object({
    ClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The unique identifier for the cluster to resize.')),
    ]),
    ClusterType: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The new cluster type for the specified cluster.')),
      ]),
    ),
    NodeType: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The new node type for the nodes you are adding. If not specified, the cluster's current node type is used.",
          ),
        ),
      ]),
    ),
    NumberOfNodes: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "The new number of nodes for the cluster. If not specified, the cluster's current number of nodes is used.",
          ),
        ),
      ]),
    ),
    Classic: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "A boolean value indicating whether the resize operation is using the classic resize process. If you don't provide this parameter or set the value to <code>false</code>, the resize type is elastic. ",
          ),
        ),
      ]),
    ),
    ReservedNodeId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier of the reserved node.')),
      ]),
    ),
    TargetReservedNodeOfferingId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier of the target reserved node offering.')),
      ]),
    ),
  }),
  v.description(
    'Describes a resize cluster operation. For example, a scheduled action to run the <code>ResizeCluster</code> API operation. ',
  ),
)

export type ResizeClusterMessageSchema = v.InferOutput<typeof ResizeClusterMessageSchema>

export const PauseClusterMessageSchema = v.pipe(
  v.object({
    ClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The identifier of the cluster to be paused.')),
    ]),
  }),
  v.description(
    'Describes a pause cluster operation. For example, a scheduled action to run the <code>PauseCluster</code> API operation. ',
  ),
)

export type PauseClusterMessageSchema = v.InferOutput<typeof PauseClusterMessageSchema>

export const ResumeClusterMessageSchema = v.pipe(
  v.object({
    ClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The identifier of the cluster to be resumed.')),
    ]),
  }),
  v.description(
    'Describes a resume cluster operation. For example, a scheduled action to run the <code>ResumeCluster</code> API operation. ',
  ),
)

export type ResumeClusterMessageSchema = v.InferOutput<typeof ResumeClusterMessageSchema>

export const ScheduledActionTypeSchema = v.pipe(
  v.partial(
    v.object({
      ResizeCluster: v.intersect([
        ResizeClusterMessageSchema,
        v.pipe(
          v.any(),
          v.description('An action that runs a <code>ResizeCluster</code> API operation. '),
        ),
      ]),
      PauseCluster: v.intersect([
        PauseClusterMessageSchema,
        v.pipe(
          v.any(),
          v.description('An action that runs a <code>PauseCluster</code> API operation. '),
        ),
      ]),
      ResumeCluster: v.intersect([
        ResumeClusterMessageSchema,
        v.pipe(
          v.any(),
          v.description('An action that runs a <code>ResumeCluster</code> API operation. '),
        ),
      ]),
    }),
  ),
  v.description(
    'The action type that specifies an Amazon Redshift API operation that is supported by the Amazon Redshift scheduler. ',
  ),
)

export type ScheduledActionTypeSchema = v.InferOutput<typeof ScheduledActionTypeSchema>

export const ScheduledActionStateSchema = v.picklist(['ACTIVE', 'DISABLED'])

export type ScheduledActionStateSchema = v.InferOutput<typeof ScheduledActionStateSchema>

export const ScheduledActionTimeListSchema = v.array(v.intersect([TStampSchema, v.any()]))

export type ScheduledActionTimeListSchema = v.InferOutput<typeof ScheduledActionTimeListSchema>

export const ScheduledActionSchema = v.pipe(
  v.partial(
    v.object({
      ScheduledActionName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the scheduled action. ')),
      ]),
      TargetAction: v.intersect([
        ScheduledActionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A JSON format string of the Amazon Redshift API operation with input parameters. </p> <p>"<code>{\\"ResizeCluster\\":{\\"NodeType\\":\\"ds2.8xlarge\\",\\"ClusterIdentifier\\":\\"my-test-cluster\\",\\"NumberOfNodes\\":3}}</code>". </p>',
          ),
        ),
      ]),
      Schedule: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The schedule for a one-time (at format) or recurring (cron format) scheduled action. Schedule invocations must be separated by at least one hour.</p> <p>Format of at expressions is "<code>at(yyyy-mm-ddThh:mm:ss)</code>". For example, "<code>at(2016-03-04T17:27:00)</code>".</p> <p>Format of cron expressions is "<code>cron(Minutes Hours Day-of-month Month Day-of-week Year)</code>". For example, "<code>cron(0 10 ? * MON *)</code>". For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/events/ScheduledEvents.html#CronExpressions">Cron Expressions</a> in the <i>Amazon CloudWatch Events User Guide</i>.</p>',
          ),
        ),
      ]),
      IamRole: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IAM role to assume to run the scheduled action. This IAM role must have permission to run the Amazon Redshift API operation in the scheduled action. This IAM role must allow the Amazon Redshift scheduler (Principal scheduler.redshift.amazonaws.com) to assume permissions on your behalf. For more information about the IAM role to use with the Amazon Redshift scheduler, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/redshift-iam-access-control-identity-based.html">Using Identity-Based Policies for Amazon Redshift</a> in the <i>Amazon Redshift Cluster Management Guide</i>. ',
          ),
        ),
      ]),
      ScheduledActionDescription: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the scheduled action. ')),
      ]),
      State: v.intersect([
        ScheduledActionStateSchema,
        v.pipe(
          v.any(),
          v.description('The state of the scheduled action. For example, <code>DISABLED</code>. '),
        ),
      ]),
      NextInvocations: v.intersect([
        ScheduledActionTimeListSchema,
        v.pipe(v.any(), v.description('List of times when the scheduled action will run. ')),
      ]),
      StartTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The start time in UTC when the schedule is active. Before this time, the scheduled action does not trigger. ',
          ),
        ),
      ]),
      EndTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The end time in UTC when the schedule is no longer active. After this time, the scheduled action does not trigger. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes a scheduled action. You can use a scheduled action to trigger some Amazon Redshift API operations on a schedule. For information about which API operations can be scheduled, see <a>ScheduledActionType</a>. ',
  ),
)

export type ScheduledActionSchema = v.InferOutput<typeof ScheduledActionSchema>

export const ScheduledActionAlreadyExistsFaultSchema = v.any()

export type ScheduledActionAlreadyExistsFaultSchema = v.InferOutput<
  typeof ScheduledActionAlreadyExistsFaultSchema
>

export const ScheduledActionQuotaExceededFaultSchema = v.any()

export type ScheduledActionQuotaExceededFaultSchema = v.InferOutput<
  typeof ScheduledActionQuotaExceededFaultSchema
>

export const ScheduledActionTypeUnsupportedFaultSchema = v.any()

export type ScheduledActionTypeUnsupportedFaultSchema = v.InferOutput<
  typeof ScheduledActionTypeUnsupportedFaultSchema
>

export const InvalidScheduleFaultSchema = v.any()

export type InvalidScheduleFaultSchema = v.InferOutput<typeof InvalidScheduleFaultSchema>

export const InvalidScheduledActionFaultSchema = v.any()

export type InvalidScheduledActionFaultSchema = v.InferOutput<
  typeof InvalidScheduledActionFaultSchema
>

export const SnapshotCopyGrantSchema = v.pipe(
  v.partial(
    v.object({
      SnapshotCopyGrantName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the snapshot copy grant.')),
      ]),
      KmsKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier of the encrypted symmetric key in Amazon Web Services KMS to which Amazon Redshift is granted permission.',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('A list of tag instances.')),
      ]),
    }),
  ),
  v.description(
    '<p>The snapshot copy grant that grants Amazon Redshift permission to encrypt copied snapshots with the specified encrypted symmetric key from Amazon Web Services KMS in the destination region.</p> <p> For more information about managing snapshot copy grants, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-db-encryption.html">Amazon Redshift Database Encryption</a> in the <i>Amazon Redshift Cluster Management Guide</i>. </p>',
  ),
)

export type SnapshotCopyGrantSchema = v.InferOutput<typeof SnapshotCopyGrantSchema>

export const CreateSnapshotCopyGrantResultSchema = v.partial(
  v.object({ SnapshotCopyGrant: SnapshotCopyGrantSchema }),
)

export type CreateSnapshotCopyGrantResultSchema = v.InferOutput<
  typeof CreateSnapshotCopyGrantResultSchema
>

export const SnapshotCopyGrantAlreadyExistsFaultSchema = v.any()

export type SnapshotCopyGrantAlreadyExistsFaultSchema = v.InferOutput<
  typeof SnapshotCopyGrantAlreadyExistsFaultSchema
>

export const SnapshotCopyGrantQuotaExceededFaultSchema = v.any()

export type SnapshotCopyGrantQuotaExceededFaultSchema = v.InferOutput<
  typeof SnapshotCopyGrantQuotaExceededFaultSchema
>

export const ScheduleDefinitionListSchema = v.array(v.intersect([StringSchema, v.any()]))

export type ScheduleDefinitionListSchema = v.InferOutput<typeof ScheduleDefinitionListSchema>

export const ScheduledSnapshotTimeListSchema = v.array(v.intersect([TStampSchema, v.any()]))

export type ScheduledSnapshotTimeListSchema = v.InferOutput<typeof ScheduledSnapshotTimeListSchema>

export const ClusterAssociatedToScheduleSchema = v.pipe(
  v.partial(
    v.object({
      ClusterIdentifier: v.intersect([StringSchema, v.pipe(v.any(), v.description('<p/>'))]),
      ScheduleAssociationState: v.intersect([
        ScheduleStateSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type ClusterAssociatedToScheduleSchema = v.InferOutput<
  typeof ClusterAssociatedToScheduleSchema
>

export const AssociatedClusterListSchema = v.array(
  v.intersect([ClusterAssociatedToScheduleSchema, v.any()]),
)

export type AssociatedClusterListSchema = v.InferOutput<typeof AssociatedClusterListSchema>

export const SnapshotScheduleSchema = v.pipe(
  v.partial(
    v.object({
      ScheduleDefinitions: v.intersect([
        ScheduleDefinitionListSchema,
        v.pipe(v.any(), v.description('A list of ScheduleDefinitions.')),
      ]),
      ScheduleIdentifier: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A unique identifier for the schedule.')),
      ]),
      ScheduleDescription: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the schedule.')),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('An optional set of tags describing the schedule.')),
      ]),
      NextInvocations: v.intersect([
        ScheduledSnapshotTimeListSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
      AssociatedClusterCount: v.intersect([
        IntegerOptionalSchema,
        v.pipe(v.any(), v.description('The number of clusters associated with the schedule.')),
      ]),
      AssociatedClusters: v.intersect([
        AssociatedClusterListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of clusters associated with the schedule. A maximum of 100 clusters is returned.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes a snapshot schedule. You can set a regular interval for creating snapshots of a cluster. You can also schedule snapshots for specific dates. ',
  ),
)

export type SnapshotScheduleSchema = v.InferOutput<typeof SnapshotScheduleSchema>

export const SnapshotScheduleAlreadyExistsFaultSchema = v.any()

export type SnapshotScheduleAlreadyExistsFaultSchema = v.InferOutput<
  typeof SnapshotScheduleAlreadyExistsFaultSchema
>

export const SnapshotScheduleQuotaExceededFaultSchema = v.any()

export type SnapshotScheduleQuotaExceededFaultSchema = v.InferOutput<
  typeof SnapshotScheduleQuotaExceededFaultSchema
>

export const ScheduleDefinitionTypeUnsupportedFaultSchema = v.any()

export type ScheduleDefinitionTypeUnsupportedFaultSchema = v.InferOutput<
  typeof ScheduleDefinitionTypeUnsupportedFaultSchema
>

export const ResourceNotFoundFaultSchema = v.any()

export type ResourceNotFoundFaultSchema = v.InferOutput<typeof ResourceNotFoundFaultSchema>

export const UsageLimitFeatureTypeSchema = v.picklist([
  'spectrum',
  'concurrency-scaling',
  'cross-region-datasharing',
])

export type UsageLimitFeatureTypeSchema = v.InferOutput<typeof UsageLimitFeatureTypeSchema>

export const UsageLimitLimitTypeSchema = v.picklist(['time', 'data-scanned'])

export type UsageLimitLimitTypeSchema = v.InferOutput<typeof UsageLimitLimitTypeSchema>

export const UsageLimitPeriodSchema = v.picklist(['daily', 'weekly', 'monthly'])

export type UsageLimitPeriodSchema = v.InferOutput<typeof UsageLimitPeriodSchema>

export const UsageLimitBreachActionSchema = v.picklist(['log', 'emit-metric', 'disable'])

export type UsageLimitBreachActionSchema = v.InferOutput<typeof UsageLimitBreachActionSchema>

export const UsageLimitSchema = v.pipe(
  v.partial(
    v.object({
      UsageLimitId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier of the usage limit.')),
      ]),
      ClusterIdentifier: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier of the cluster with a usage limit.')),
      ]),
      FeatureType: v.intersect([
        UsageLimitFeatureTypeSchema,
        v.pipe(v.any(), v.description('The Amazon Redshift feature to which the limit applies.')),
      ]),
      LimitType: v.intersect([
        UsageLimitLimitTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of limit. Depending on the feature type, this can be based on a time duration or data size.',
          ),
        ),
      ]),
      Amount: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The limit amount. If time-based, this amount is in minutes. If data-based, this amount is in terabytes (TB).',
          ),
        ),
      ]),
      Period: v.intersect([
        UsageLimitPeriodSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time period that the amount applies to. A <code>weekly</code> period begins on Sunday. The default is <code>monthly</code>. ',
          ),
        ),
      ]),
      BreachAction: v.intersect([
        UsageLimitBreachActionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The action that Amazon Redshift takes when the limit is reached. Possible values are: </p> <ul> <li> <p> <b>log</b> - To log an event in a system table. The default is log.</p> </li> <li> <p> <b>emit-metric</b> - To emit CloudWatch metrics.</p> </li> <li> <p> <b>disable</b> - To disable the feature until the next usage period begins.</p> </li> </ul>',
          ),
        ),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('A list of tag instances.')),
      ]),
    }),
  ),
  v.description('Describes a usage limit object for a cluster. '),
)

export type UsageLimitSchema = v.InferOutput<typeof UsageLimitSchema>

export const UsageLimitAlreadyExistsFaultSchema = v.any()

export type UsageLimitAlreadyExistsFaultSchema = v.InferOutput<
  typeof UsageLimitAlreadyExistsFaultSchema
>

export const InvalidUsageLimitFaultSchema = v.any()

export type InvalidUsageLimitFaultSchema = v.InferOutput<typeof InvalidUsageLimitFaultSchema>

export const DeleteAuthenticationProfileResultSchema = v.partial(
  v.object({
    AuthenticationProfileName: v.intersect([
      AuthenticationProfileNameStringSchema,
      v.pipe(v.any(), v.description('The name of the authentication profile that was deleted.')),
    ]),
  }),
)

export type DeleteAuthenticationProfileResultSchema = v.InferOutput<
  typeof DeleteAuthenticationProfileResultSchema
>

export const AuthenticationProfileNotFoundFaultSchema = v.any()

export type AuthenticationProfileNotFoundFaultSchema = v.InferOutput<
  typeof AuthenticationProfileNotFoundFaultSchema
>

export const DeleteClusterResultSchema = v.partial(v.object({ Cluster: ClusterSchema }))

export type DeleteClusterResultSchema = v.InferOutput<typeof DeleteClusterResultSchema>

export const InvalidClusterParameterGroupStateFaultSchema = v.any()

export type InvalidClusterParameterGroupStateFaultSchema = v.InferOutput<
  typeof InvalidClusterParameterGroupStateFaultSchema
>

export const DeleteClusterSnapshotResultSchema = v.partial(v.object({ Snapshot: SnapshotSchema }))

export type DeleteClusterSnapshotResultSchema = v.InferOutput<
  typeof DeleteClusterSnapshotResultSchema
>

export const InvalidClusterSubnetStateFaultSchema = v.any()

export type InvalidClusterSubnetStateFaultSchema = v.InferOutput<
  typeof InvalidClusterSubnetStateFaultSchema
>

export const InvalidEndpointStateFaultSchema = v.any()

export type InvalidEndpointStateFaultSchema = v.InferOutput<typeof InvalidEndpointStateFaultSchema>

export const EndpointNotFoundFaultSchema = v.any()

export type EndpointNotFoundFaultSchema = v.InferOutput<typeof EndpointNotFoundFaultSchema>

export const SubscriptionNotFoundFaultSchema = v.any()

export type SubscriptionNotFoundFaultSchema = v.InferOutput<typeof SubscriptionNotFoundFaultSchema>

export const InvalidSubscriptionStateFaultSchema = v.any()

export type InvalidSubscriptionStateFaultSchema = v.InferOutput<
  typeof InvalidSubscriptionStateFaultSchema
>

export const InvalidHsmClientCertificateStateFaultSchema = v.any()

export type InvalidHsmClientCertificateStateFaultSchema = v.InferOutput<
  typeof InvalidHsmClientCertificateStateFaultSchema
>

export const InvalidHsmConfigurationStateFaultSchema = v.any()

export type InvalidHsmConfigurationStateFaultSchema = v.InferOutput<
  typeof InvalidHsmConfigurationStateFaultSchema
>

export const ScheduledActionNotFoundFaultSchema = v.any()

export type ScheduledActionNotFoundFaultSchema = v.InferOutput<
  typeof ScheduledActionNotFoundFaultSchema
>

export const InvalidSnapshotCopyGrantStateFaultSchema = v.any()

export type InvalidSnapshotCopyGrantStateFaultSchema = v.InferOutput<
  typeof InvalidSnapshotCopyGrantStateFaultSchema
>

export const SnapshotCopyGrantNotFoundFaultSchema = v.any()

export type SnapshotCopyGrantNotFoundFaultSchema = v.InferOutput<
  typeof SnapshotCopyGrantNotFoundFaultSchema
>

export const InvalidClusterSnapshotScheduleStateFaultSchema = v.any()

export type InvalidClusterSnapshotScheduleStateFaultSchema = v.InferOutput<
  typeof InvalidClusterSnapshotScheduleStateFaultSchema
>

export const UsageLimitNotFoundFaultSchema = v.any()

export type UsageLimitNotFoundFaultSchema = v.InferOutput<typeof UsageLimitNotFoundFaultSchema>

export const AttributeValueTargetSchema = v.pipe(
  v.partial(
    v.object({
      AttributeValue: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The value of the attribute.')),
      ]),
    }),
  ),
  v.description('Describes an attribute value.'),
)

export type AttributeValueTargetSchema = v.InferOutput<typeof AttributeValueTargetSchema>

export const AttributeValueListSchema = v.array(v.intersect([AttributeValueTargetSchema, v.any()]))

export type AttributeValueListSchema = v.InferOutput<typeof AttributeValueListSchema>

export const AccountAttributeSchema = v.pipe(
  v.partial(
    v.object({
      AttributeName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the attribute.')),
      ]),
      AttributeValues: v.intersect([
        AttributeValueListSchema,
        v.pipe(v.any(), v.description('A list of attribute values.')),
      ]),
    }),
  ),
  v.description('A name value pair that describes an aspect of an account. '),
)

export type AccountAttributeSchema = v.InferOutput<typeof AccountAttributeSchema>

export const AttributeListSchema = v.array(v.intersect([AccountAttributeSchema, v.any()]))

export type AttributeListSchema = v.InferOutput<typeof AttributeListSchema>

export const AccountAttributeListSchema = v.partial(
  v.object({
    AccountAttributes: v.intersect([
      AttributeListSchema,
      v.pipe(v.any(), v.description('A list of attributes assigned to an account.')),
    ]),
  }),
)

export type AccountAttributeListSchema = v.InferOutput<typeof AccountAttributeListSchema>

export const AuthenticationProfileSchema = v.pipe(
  v.partial(
    v.object({
      AuthenticationProfileName: v.intersect([
        AuthenticationProfileNameStringSchema,
        v.pipe(v.any(), v.description('The name of the authentication profile.')),
      ]),
      AuthenticationProfileContent: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The content of the authentication profile in JSON format. The maximum length of the JSON string is determined by a quota for your account.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes an authentication profile.'),
)

export type AuthenticationProfileSchema = v.InferOutput<typeof AuthenticationProfileSchema>

export const AuthenticationProfileListSchema = v.array(AuthenticationProfileSchema)

export type AuthenticationProfileListSchema = v.InferOutput<typeof AuthenticationProfileListSchema>

export const DescribeAuthenticationProfilesResultSchema = v.partial(
  v.object({
    AuthenticationProfiles: v.intersect([
      AuthenticationProfileListSchema,
      v.pipe(v.any(), v.description('The list of authentication profiles.')),
    ]),
  }),
)

export type DescribeAuthenticationProfilesResultSchema = v.InferOutput<
  typeof DescribeAuthenticationProfilesResultSchema
>

export const RevisionTargetSchema = v.pipe(
  v.partial(
    v.object({
      DatabaseRevision: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique string that identifies the version to update the cluster to. You can use this value in <a>ModifyClusterDbRevision</a>.',
          ),
        ),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string that describes the changes and features that will be applied to the cluster when it is updated to the corresponding <a>ClusterDbRevision</a>.',
          ),
        ),
      ]),
      DatabaseRevisionReleaseDate: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The date on which the database revision was released.')),
      ]),
    }),
  ),
  v.description('Describes a <code>RevisionTarget</code>.'),
)

export type RevisionTargetSchema = v.InferOutput<typeof RevisionTargetSchema>

export const RevisionTargetsListSchema = v.array(v.intersect([RevisionTargetSchema, v.any()]))

export type RevisionTargetsListSchema = v.InferOutput<typeof RevisionTargetsListSchema>

export const ClusterDbRevisionSchema = v.pipe(
  v.partial(
    v.object({
      ClusterIdentifier: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique identifier of the cluster.')),
      ]),
      CurrentDatabaseRevision: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A string representing the current cluster version.')),
      ]),
      DatabaseRevisionReleaseDate: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The date on which the database revision was released.')),
      ]),
      RevisionTargets: v.intersect([
        RevisionTargetsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <code>RevisionTarget</code> objects, where each object describes the database revision that a cluster can be updated to.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a <code>ClusterDbRevision</code>.'),
)

export type ClusterDbRevisionSchema = v.InferOutput<typeof ClusterDbRevisionSchema>

export const ClusterDbRevisionsListSchema = v.array(v.intersect([ClusterDbRevisionSchema, v.any()]))

export type ClusterDbRevisionsListSchema = v.InferOutput<typeof ClusterDbRevisionsListSchema>

export const ClusterDbRevisionsMessageSchema = v.partial(
  v.object({
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A string representing the starting point for the next set of revisions. If a value is returned in a response, you can retrieve the next set of revisions by providing the value in the <code>marker</code> parameter and retrying the command. If the <code>marker</code> field is empty, all revisions have already been returned.',
        ),
      ),
    ]),
    ClusterDbRevisions: v.intersect([
      ClusterDbRevisionsListSchema,
      v.pipe(v.any(), v.description('A list of revisions.')),
    ]),
  }),
)

export type ClusterDbRevisionsMessageSchema = v.InferOutput<typeof ClusterDbRevisionsMessageSchema>

export const ParameterGroupListSchema = v.array(v.intersect([ClusterParameterGroupSchema, v.any()]))

export type ParameterGroupListSchema = v.InferOutput<typeof ParameterGroupListSchema>

export const ClusterParameterGroupsMessageSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
          ),
        ),
      ]),
      ParameterGroups: v.intersect([
        ParameterGroupListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <a>ClusterParameterGroup</a> instances. Each instance describes one cluster parameter group. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the output from the <a>DescribeClusterParameterGroups</a> action. '),
)

export type ClusterParameterGroupsMessageSchema = v.InferOutput<
  typeof ClusterParameterGroupsMessageSchema
>

export const ParameterApplyTypeSchema = v.picklist(['static', 'dynamic'])

export type ParameterApplyTypeSchema = v.InferOutput<typeof ParameterApplyTypeSchema>

export const ParameterSchema = v.pipe(
  v.partial(
    v.object({
      ParameterName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the parameter.')),
      ]),
      ParameterValue: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of the parameter. If <code>ParameterName</code> is <code>wlm_json_configuration</code>, then the maximum size of <code>ParameterValue</code> is 8000 characters.',
          ),
        ),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A description of the parameter.')),
      ]),
      Source: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The source of the parameter value, such as "engine-default" or "user".'),
        ),
      ]),
      DataType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The data type of the parameter.')),
      ]),
      AllowedValues: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The valid range of values for the parameter.')),
      ]),
      ApplyType: v.intersect([
        ParameterApplyTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies how to apply the WLM configuration parameter. Some properties can be applied dynamically, while other properties require that any associated clusters be rebooted for the configuration changes to be applied. For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.',
          ),
        ),
      ]),
      IsModifiable: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>true</code>, the parameter can be modified. Some parameters have security or operational implications that prevent them from being changed. ',
          ),
        ),
      ]),
      MinimumEngineVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The earliest engine version to which the parameter can apply.'),
        ),
      ]),
    }),
  ),
  v.description('Describes a parameter in a cluster parameter group.'),
)

export type ParameterSchema = v.InferOutput<typeof ParameterSchema>

export const ParametersListSchema = v.array(v.intersect([ParameterSchema, v.any()]))

export type ParametersListSchema = v.InferOutput<typeof ParametersListSchema>

export const ClusterParameterGroupDetailsSchema = v.pipe(
  v.partial(
    v.object({
      Parameters: v.intersect([
        ParametersListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <a>Parameter</a> instances. Each instance lists the parameters of one cluster parameter group. ',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the output from the <a>DescribeClusterParameters</a> action. '),
)

export type ClusterParameterGroupDetailsSchema = v.InferOutput<
  typeof ClusterParameterGroupDetailsSchema
>

export const ClusterSecurityGroupsSchema = v.array(
  v.intersect([ClusterSecurityGroupSchema, v.any()]),
)

export type ClusterSecurityGroupsSchema = v.InferOutput<typeof ClusterSecurityGroupsSchema>

export const ClusterSecurityGroupMessageSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
          ),
        ),
      ]),
      ClusterSecurityGroups: v.intersect([
        ClusterSecurityGroupsSchema,
        v.pipe(v.any(), v.description('A list of <a>ClusterSecurityGroup</a> instances. ')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type ClusterSecurityGroupMessageSchema = v.InferOutput<
  typeof ClusterSecurityGroupMessageSchema
>

export const SnapshotListSchema = v.array(v.intersect([SnapshotSchema, v.any()]))

export type SnapshotListSchema = v.InferOutput<typeof SnapshotListSchema>

export const SnapshotMessageSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
          ),
        ),
      ]),
      Snapshots: v.intersect([
        SnapshotListSchema,
        v.pipe(v.any(), v.description('A list of <a>Snapshot</a> instances. ')),
      ]),
    }),
  ),
  v.description('Contains the output from the <a>DescribeClusterSnapshots</a> action. '),
)

export type SnapshotMessageSchema = v.InferOutput<typeof SnapshotMessageSchema>

export const SnapshotAttributeToSortBySchema = v.picklist([
  'SOURCE_TYPE',
  'TOTAL_SIZE',
  'CREATE_TIME',
])

export type SnapshotAttributeToSortBySchema = v.InferOutput<typeof SnapshotAttributeToSortBySchema>

export const SortByOrderSchema = v.picklist(['ASC', 'DESC'])

export type SortByOrderSchema = v.InferOutput<typeof SortByOrderSchema>

export const SnapshotSortingEntitySchema = v.pipe(
  v.object({
    Attribute: v.intersect([
      SnapshotAttributeToSortBySchema,
      v.pipe(v.any(), v.description('The category for sorting the snapshots.')),
    ]),
    SortOrder: v.optional(
      v.intersect([
        SortByOrderSchema,
        v.pipe(v.any(), v.description('The order for listing the attributes.')),
      ]),
    ),
  }),
  v.description('Describes a sorting entity'),
)

export type SnapshotSortingEntitySchema = v.InferOutput<typeof SnapshotSortingEntitySchema>

export const ClusterSubnetGroupsSchema = v.array(v.intersect([ClusterSubnetGroupSchema, v.any()]))

export type ClusterSubnetGroupsSchema = v.InferOutput<typeof ClusterSubnetGroupsSchema>

export const ClusterSubnetGroupMessageSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
          ),
        ),
      ]),
      ClusterSubnetGroups: v.intersect([
        ClusterSubnetGroupsSchema,
        v.pipe(v.any(), v.description('A list of <a>ClusterSubnetGroup</a> instances. ')),
      ]),
    }),
  ),
  v.description('Contains the output from the <a>DescribeClusterSubnetGroups</a> action. '),
)

export type ClusterSubnetGroupMessageSchema = v.InferOutput<typeof ClusterSubnetGroupMessageSchema>

export const SupportedOperationSchema = v.pipe(
  v.partial(
    v.object({
      OperationName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A list of the supported operations.')),
      ]),
    }),
  ),
  v.description('Describes the operations that are allowed on a maintenance track.'),
)

export type SupportedOperationSchema = v.InferOutput<typeof SupportedOperationSchema>

export const SupportedOperationListSchema = v.array(
  v.intersect([SupportedOperationSchema, v.any()]),
)

export type SupportedOperationListSchema = v.InferOutput<typeof SupportedOperationListSchema>

export const UpdateTargetSchema = v.pipe(
  v.partial(
    v.object({
      MaintenanceTrackName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the new maintenance track.')),
      ]),
      DatabaseVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The cluster version for the new maintenance track.')),
      ]),
      SupportedOperations: v.intersect([
        SupportedOperationListSchema,
        v.pipe(v.any(), v.description('A list of operations supported by the maintenance track.')),
      ]),
    }),
  ),
  v.description('A maintenance track that you can switch the current track to.'),
)

export type UpdateTargetSchema = v.InferOutput<typeof UpdateTargetSchema>

export const EligibleTracksToUpdateListSchema = v.array(v.intersect([UpdateTargetSchema, v.any()]))

export type EligibleTracksToUpdateListSchema = v.InferOutput<
  typeof EligibleTracksToUpdateListSchema
>

export const MaintenanceTrackSchema = v.pipe(
  v.partial(
    v.object({
      MaintenanceTrackName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the maintenance track. Possible values are <code>current</code> and <code>trailing</code>.',
          ),
        ),
      ]),
      DatabaseVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The version number for the cluster release.')),
      ]),
      UpdateTargets: v.intersect([
        EligibleTracksToUpdateListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of <a>UpdateTarget</a> objects to update with the maintenance track. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Defines a maintenance track that determines which Amazon Redshift version to apply during a maintenance window. If the value for <code>MaintenanceTrack</code> is <code>current</code>, the cluster is updated to the most recently certified maintenance release. If the value is <code>trailing</code>, the cluster is updated to the previously certified maintenance release. ',
  ),
)

export type MaintenanceTrackSchema = v.InferOutput<typeof MaintenanceTrackSchema>

export const TrackListSchema = v.array(v.intersect([MaintenanceTrackSchema, v.any()]))

export type TrackListSchema = v.InferOutput<typeof TrackListSchema>

export const TrackListMessageSchema = v.partial(
  v.object({
    MaintenanceTracks: v.intersect([
      TrackListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of maintenance tracks output by the <code>DescribeClusterTracks</code> operation. ',
        ),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The starting point to return a set of response tracklist records. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request.',
        ),
      ),
    ]),
  }),
)

export type TrackListMessageSchema = v.InferOutput<typeof TrackListMessageSchema>

export const ClusterVersionSchema = v.pipe(
  v.partial(
    v.object({
      ClusterVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The version number used by the cluster.')),
      ]),
      ClusterParameterGroupFamily: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the cluster parameter group family for the cluster.'),
        ),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of the cluster version.')),
      ]),
    }),
  ),
  v.description(
    'Describes a cluster version, including the parameter group family and description of the version.',
  ),
)

export type ClusterVersionSchema = v.InferOutput<typeof ClusterVersionSchema>

export const ClusterVersionListSchema = v.array(v.intersect([ClusterVersionSchema, v.any()]))

export type ClusterVersionListSchema = v.InferOutput<typeof ClusterVersionListSchema>

export const ClusterVersionsMessageSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
          ),
        ),
      ]),
      ClusterVersions: v.intersect([
        ClusterVersionListSchema,
        v.pipe(v.any(), v.description('A list of <code>Version</code> elements. ')),
      ]),
    }),
  ),
  v.description('Contains the output from the <a>DescribeClusterVersions</a> action. '),
)

export type ClusterVersionsMessageSchema = v.InferOutput<typeof ClusterVersionsMessageSchema>

export const ClusterListSchema = v.array(v.intersect([ClusterSchema, v.any()]))

export type ClusterListSchema = v.InferOutput<typeof ClusterListSchema>

export const ClustersMessageSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
          ),
        ),
      ]),
      Clusters: v.intersect([
        ClusterListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of <code>Cluster</code> objects, where each object describes one cluster. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the output from the <a>DescribeClusters</a> action. '),
)

export type ClustersMessageSchema = v.InferOutput<typeof ClustersMessageSchema>

export const DataShareListSchema = v.array(DataShareSchema)

export type DataShareListSchema = v.InferOutput<typeof DataShareListSchema>

export const DescribeDataSharesResultSchema = v.partial(
  v.object({
    DataShares: v.intersect([
      DataShareListSchema,
      v.pipe(v.any(), v.description('The results returned from describing datashares.')),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeDataShares</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        ),
      ),
    ]),
  }),
)

export type DescribeDataSharesResultSchema = v.InferOutput<typeof DescribeDataSharesResultSchema>

export const DescribeDataSharesForConsumerResultSchema = v.partial(
  v.object({
    DataShares: v.intersect([
      DataShareListSchema,
      v.pipe(v.any(), v.description('Shows the results of datashares available for consumers.')),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeDataSharesForConsumer</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        ),
      ),
    ]),
  }),
)

export type DescribeDataSharesForConsumerResultSchema = v.InferOutput<
  typeof DescribeDataSharesForConsumerResultSchema
>

export const DescribeDataSharesForProducerResultSchema = v.partial(
  v.object({
    DataShares: v.intersect([
      DataShareListSchema,
      v.pipe(v.any(), v.description('Shows the results of datashares available for producers.')),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeDataSharesForProducer</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        ),
      ),
    ]),
  }),
)

export type DescribeDataSharesForProducerResultSchema = v.InferOutput<
  typeof DescribeDataSharesForProducerResultSchema
>

export const DefaultClusterParametersSchema = v.pipe(
  v.partial(
    v.object({
      ParameterGroupFamily: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the cluster parameter group family to which the engine default parameters apply.',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
          ),
        ),
      ]),
      Parameters: v.intersect([
        ParametersListSchema,
        v.pipe(v.any(), v.description('The list of cluster default parameters.')),
      ]),
    }),
  ),
  v.description('Describes the default cluster parameters for a parameter group family.'),
)

export type DefaultClusterParametersSchema = v.InferOutput<typeof DefaultClusterParametersSchema>

export const DescribeDefaultClusterParametersResultSchema = v.partial(
  v.object({ DefaultClusterParameters: DefaultClusterParametersSchema }),
)

export type DescribeDefaultClusterParametersResultSchema = v.InferOutput<
  typeof DescribeDefaultClusterParametersResultSchema
>

export const EndpointAccessesSchema = v.array(EndpointAccessSchema)

export type EndpointAccessesSchema = v.InferOutput<typeof EndpointAccessesSchema>

export const EndpointAccessListSchema = v.partial(
  v.object({
    EndpointAccessList: v.intersect([
      EndpointAccessesSchema,
      v.pipe(v.any(), v.description('The list of endpoints with access to the cluster.')),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional pagination token provided by a previous <code>DescribeEndpointAccess</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by the <code>MaxRecords</code> parameter.',
        ),
      ),
    ]),
  }),
)

export type EndpointAccessListSchema = v.InferOutput<typeof EndpointAccessListSchema>

export const EndpointAuthorizationsSchema = v.array(EndpointAuthorizationSchema)

export type EndpointAuthorizationsSchema = v.InferOutput<typeof EndpointAuthorizationsSchema>

export const EndpointAuthorizationListSchema = v.partial(
  v.object({
    EndpointAuthorizationList: v.intersect([
      EndpointAuthorizationsSchema,
      v.pipe(v.any(), v.description('The authorizations to an endpoint.')),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional pagination token provided by a previous <code>DescribeEndpointAuthorization</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by the <code>MaxRecords</code> parameter.',
        ),
      ),
    ]),
  }),
)

export type EndpointAuthorizationListSchema = v.InferOutput<typeof EndpointAuthorizationListSchema>

export const EventInfoMapSchema = v.pipe(
  v.partial(
    v.object({
      EventId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier of an Amazon Redshift event.')),
      ]),
      EventCategories: v.intersect([
        EventCategoriesListSchema,
        v.pipe(v.any(), v.description('The category of an Amazon Redshift event.')),
      ]),
      EventDescription: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The description of an Amazon Redshift event.')),
      ]),
      Severity: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('<p>The severity of the event.</p> <p>Values: ERROR, INFO</p>'),
        ),
      ]),
    }),
  ),
  v.description('Describes event information.'),
)

export type EventInfoMapSchema = v.InferOutput<typeof EventInfoMapSchema>

export const EventInfoMapListSchema = v.array(v.intersect([EventInfoMapSchema, v.any()]))

export type EventInfoMapListSchema = v.InferOutput<typeof EventInfoMapListSchema>

export const EventCategoriesMapSchema = v.pipe(
  v.partial(
    v.object({
      SourceType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The source type, such as cluster or cluster-snapshot, that the returned categories belong to.',
          ),
        ),
      ]),
      Events: v.intersect([
        EventInfoMapListSchema,
        v.pipe(v.any(), v.description('The events in the event category.')),
      ]),
    }),
  ),
  v.description('Describes event categories.'),
)

export type EventCategoriesMapSchema = v.InferOutput<typeof EventCategoriesMapSchema>

export const EventCategoriesMapListSchema = v.array(
  v.intersect([EventCategoriesMapSchema, v.any()]),
)

export type EventCategoriesMapListSchema = v.InferOutput<typeof EventCategoriesMapListSchema>

export const EventCategoriesMessageSchema = v.pipe(
  v.partial(
    v.object({
      EventCategoriesMapList: v.intersect([
        EventCategoriesMapListSchema,
        v.pipe(v.any(), v.description('A list of event categories descriptions.')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type EventCategoriesMessageSchema = v.InferOutput<typeof EventCategoriesMessageSchema>

export const EventSubscriptionsListSchema = v.array(v.intersect([EventSubscriptionSchema, v.any()]))

export type EventSubscriptionsListSchema = v.InferOutput<typeof EventSubscriptionsListSchema>

export const EventSubscriptionsMessageSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
          ),
        ),
      ]),
      EventSubscriptionsList: v.intersect([
        EventSubscriptionsListSchema,
        v.pipe(v.any(), v.description('A list of event subscriptions.')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type EventSubscriptionsMessageSchema = v.InferOutput<typeof EventSubscriptionsMessageSchema>

export const SourceTypeSchema = v.picklist([
  'cluster',
  'cluster-parameter-group',
  'cluster-security-group',
  'cluster-snapshot',
  'scheduled-action',
])

export type SourceTypeSchema = v.InferOutput<typeof SourceTypeSchema>

export const EventSchema = v.pipe(
  v.partial(
    v.object({
      SourceIdentifier: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier for the source of the event.')),
      ]),
      SourceType: v.intersect([
        SourceTypeSchema,
        v.pipe(v.any(), v.description('The source type for this event.')),
      ]),
      Message: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The text of this event.')),
      ]),
      EventCategories: v.intersect([
        EventCategoriesListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of the event categories.</p> <p>Values: Configuration, Management, Monitoring, Security, Pending</p>',
          ),
        ),
      ]),
      Severity: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('<p>The severity of the event.</p> <p>Values: ERROR, INFO</p>'),
        ),
      ]),
      Date: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The date and time of the event.')),
      ]),
      EventId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier of the event.')),
      ]),
    }),
  ),
  v.description('Describes an event.'),
)

export type EventSchema = v.InferOutput<typeof EventSchema>

export const EventListSchema = v.array(v.intersect([EventSchema, v.any()]))

export type EventListSchema = v.InferOutput<typeof EventListSchema>

export const EventsMessageSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
          ),
        ),
      ]),
      Events: v.intersect([
        EventListSchema,
        v.pipe(v.any(), v.description('A list of <code>Event</code> instances. ')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type EventsMessageSchema = v.InferOutput<typeof EventsMessageSchema>

export const HsmClientCertificateListSchema = v.array(
  v.intersect([HsmClientCertificateSchema, v.any()]),
)

export type HsmClientCertificateListSchema = v.InferOutput<typeof HsmClientCertificateListSchema>

export const HsmClientCertificateMessageSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
          ),
        ),
      ]),
      HsmClientCertificates: v.intersect([
        HsmClientCertificateListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the identifiers for one or more HSM client certificates used by Amazon Redshift clusters to store and retrieve database encryption keys in an HSM.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type HsmClientCertificateMessageSchema = v.InferOutput<
  typeof HsmClientCertificateMessageSchema
>

export const HsmConfigurationListSchema = v.array(v.intersect([HsmConfigurationSchema, v.any()]))

export type HsmConfigurationListSchema = v.InferOutput<typeof HsmConfigurationListSchema>

export const HsmConfigurationMessageSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
          ),
        ),
      ]),
      HsmConfigurations: v.intersect([
        HsmConfigurationListSchema,
        v.pipe(v.any(), v.description('A list of <code>HsmConfiguration</code> objects.')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type HsmConfigurationMessageSchema = v.InferOutput<typeof HsmConfigurationMessageSchema>

export const LogDestinationTypeSchema = v.picklist(['s3', 'cloudwatch'])

export type LogDestinationTypeSchema = v.InferOutput<typeof LogDestinationTypeSchema>

export const LogTypeListSchema = v.array(StringSchema)

export type LogTypeListSchema = v.InferOutput<typeof LogTypeListSchema>

export const LoggingStatusSchema = v.pipe(
  v.partial(
    v.object({
      LoggingEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            ' <code>true</code> if logging is on, <code>false</code> if logging is off.',
          ),
        ),
      ]),
      BucketName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the S3 bucket where the log files are stored.')),
      ]),
      S3KeyPrefix: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The prefix applied to the log file names.')),
      ]),
      LastSuccessfulDeliveryTime: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The last time that logs were delivered.')),
      ]),
      LastFailureTime: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The last time when logs failed to be delivered.')),
      ]),
      LastFailureMessage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The message indicating that logs failed to be delivered.')),
      ]),
      LogDestinationType: v.intersect([
        LogDestinationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The log destination type. An enum with possible values of <code>s3</code> and <code>cloudwatch</code>.',
          ),
        ),
      ]),
      LogExports: v.intersect([
        LogTypeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The collection of exported log types. Possible values are <code>connectionlog</code>, <code>useractivitylog</code>, and <code>userlog</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes the status of logging for a cluster.'),
)

export type LoggingStatusSchema = v.InferOutput<typeof LoggingStatusSchema>

export const ModeSchema = v.picklist(['standard', 'high-performance'])

export type ModeSchema = v.InferOutput<typeof ModeSchema>

export const NodeConfigurationOptionSchema = v.pipe(
  v.partial(
    v.object({
      NodeType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The node type, such as, "ds2.8xlarge".')),
      ]),
      NumberOfNodes: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of nodes.')),
      ]),
      EstimatedDiskUtilizationPercent: v.intersect([
        DoubleOptionalSchema,
        v.pipe(v.any(), v.description('The estimated disk utilizaton percentage.')),
      ]),
      Mode: v.intersect([
        ModeSchema,
        v.pipe(v.any(), v.description('The category of the node configuration recommendation.')),
      ]),
    }),
  ),
  v.description('A list of node configurations.'),
)

export type NodeConfigurationOptionSchema = v.InferOutput<typeof NodeConfigurationOptionSchema>

export const NodeConfigurationOptionListSchema = v.array(
  v.intersect([NodeConfigurationOptionSchema, v.any()]),
)

export type NodeConfigurationOptionListSchema = v.InferOutput<
  typeof NodeConfigurationOptionListSchema
>

export const NodeConfigurationOptionsMessageSchema = v.partial(
  v.object({
    NodeConfigurationOptionList: v.intersect([
      NodeConfigurationOptionListSchema,
      v.pipe(v.any(), v.description('A list of valid node configurations.')),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
        ),
      ),
    ]),
  }),
)

export type NodeConfigurationOptionsMessageSchema = v.InferOutput<
  typeof NodeConfigurationOptionsMessageSchema
>

export const NodeConfigurationOptionsFilterNameSchema = v.picklist([
  'NodeType',
  'NumberOfNodes',
  'EstimatedDiskUtilizationPercent',
  'Mode',
])

export type NodeConfigurationOptionsFilterNameSchema = v.InferOutput<
  typeof NodeConfigurationOptionsFilterNameSchema
>

export const OperatorTypeSchema = v.picklist(['eq', 'lt', 'gt', 'le', 'ge', 'in', 'between'])

export type OperatorTypeSchema = v.InferOutput<typeof OperatorTypeSchema>

export const ValueStringListSchema = v.array(v.intersect([StringSchema, v.any()]))

export type ValueStringListSchema = v.InferOutput<typeof ValueStringListSchema>

export const NodeConfigurationOptionsFilterSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        NodeConfigurationOptionsFilterNameSchema,
        v.pipe(v.any(), v.description('The name of the element to filter.')),
      ]),
      Operator: v.intersect([
        OperatorTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The filter operator. If filter Name is NodeType only the 'in' operator is supported. Provide one value to evaluate for 'eq', 'lt', 'le', 'gt', and 'ge'. Provide two values to evaluate for 'between'. Provide a list of values for 'in'.",
          ),
        ),
      ]),
      Values: v.intersect([
        ValueStringListSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of values. Compare Name using Operator to Values. If filter Name is NumberOfNodes, then values can range from 0 to 200. If filter Name is EstimatedDiskUtilizationPercent, then values can range from 0 to 100. For example, filter NumberOfNodes (name) GT (operator) 3 (values).',
          ),
        ),
      ]),
    }),
  ),
  v.description('A set of elements to filter the returned node configurations.'),
)

export type NodeConfigurationOptionsFilterSchema = v.InferOutput<
  typeof NodeConfigurationOptionsFilterSchema
>

export const AccessToSnapshotDeniedFaultSchema = v.any()

export type AccessToSnapshotDeniedFaultSchema = v.InferOutput<
  typeof AccessToSnapshotDeniedFaultSchema
>

export const AvailabilityZoneListSchema = v.array(v.intersect([AvailabilityZoneSchema, v.any()]))

export type AvailabilityZoneListSchema = v.InferOutput<typeof AvailabilityZoneListSchema>

export const OrderableClusterOptionSchema = v.pipe(
  v.partial(
    v.object({
      ClusterVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The version of the orderable cluster.')),
      ]),
      ClusterType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The cluster type, for example <code>multi-node</code>. ')),
      ]),
      NodeType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The node type for the orderable cluster.')),
      ]),
      AvailabilityZones: v.intersect([
        AvailabilityZoneListSchema,
        v.pipe(v.any(), v.description('A list of availability zones for the orderable cluster.')),
      ]),
    }),
  ),
  v.description('Describes an orderable cluster option.'),
)

export type OrderableClusterOptionSchema = v.InferOutput<typeof OrderableClusterOptionSchema>

export const OrderableClusterOptionsListSchema = v.array(
  v.intersect([OrderableClusterOptionSchema, v.any()]),
)

export type OrderableClusterOptionsListSchema = v.InferOutput<
  typeof OrderableClusterOptionsListSchema
>

export const OrderableClusterOptionsMessageSchema = v.pipe(
  v.partial(
    v.object({
      OrderableClusterOptions: v.intersect([
        OrderableClusterOptionsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An <code>OrderableClusterOption</code> structure containing information about orderable options for the cluster.',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains the output from the <a>DescribeOrderableClusterOptions</a> action. '),
)

export type OrderableClusterOptionsMessageSchema = v.InferOutput<
  typeof OrderableClusterOptionsMessageSchema
>

export const PartnerIntegrationStatusSchema = v.picklist([
  'Active',
  'Inactive',
  'RuntimeFailure',
  'ConnectionFailure',
])

export type PartnerIntegrationStatusSchema = v.InferOutput<typeof PartnerIntegrationStatusSchema>

export const PartnerIntegrationStatusMessageSchema = v.pipe(
  v.string(),
  v.regex(/^[\x20-\x7E]+$/),
  v.maxCodePoints(262144),
)

export type PartnerIntegrationStatusMessageSchema = v.InferOutput<
  typeof PartnerIntegrationStatusMessageSchema
>

export const PartnerIntegrationInfoSchema = v.pipe(
  v.partial(
    v.object({
      DatabaseName: v.intersect([
        PartnerIntegrationDatabaseNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the database that receives data from a partner.'),
        ),
      ]),
      PartnerName: v.intersect([
        PartnerIntegrationPartnerNameSchema,
        v.pipe(v.any(), v.description('The name of the partner.')),
      ]),
      Status: v.intersect([
        PartnerIntegrationStatusSchema,
        v.pipe(v.any(), v.description('The partner integration status.')),
      ]),
      StatusMessage: v.intersect([
        PartnerIntegrationStatusMessageSchema,
        v.pipe(v.any(), v.description('The status message provided by the partner.')),
      ]),
      CreatedAt: v.intersect([
        TStampSchema,
        v.pipe(v.any(), v.description('The date (UTC) that the partner integration was created.')),
      ]),
      UpdatedAt: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date (UTC) that the partner integration status was last updated by the partner.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a partner integration.'),
)

export type PartnerIntegrationInfoSchema = v.InferOutput<typeof PartnerIntegrationInfoSchema>

export const PartnerIntegrationInfoListSchema = v.array(
  v.intersect([PartnerIntegrationInfoSchema, v.any()]),
)

export type PartnerIntegrationInfoListSchema = v.InferOutput<
  typeof PartnerIntegrationInfoListSchema
>

export const DescribePartnersOutputMessageSchema = v.partial(
  v.object({
    PartnerIntegrationInfoList: v.intersect([
      PartnerIntegrationInfoListSchema,
      v.pipe(v.any(), v.description('A list of partner integrations.')),
    ]),
  }),
)

export type DescribePartnersOutputMessageSchema = v.InferOutput<
  typeof DescribePartnersOutputMessageSchema
>

export const ReservedNodeExchangeStatusListSchema = v.array(
  v.intersect([ReservedNodeExchangeStatusSchema, v.any()]),
)

export type ReservedNodeExchangeStatusListSchema = v.InferOutput<
  typeof ReservedNodeExchangeStatusListSchema
>

export const DescribeReservedNodeExchangeStatusOutputMessageSchema = v.partial(
  v.object({
    ReservedNodeExchangeStatusDetails: v.intersect([
      ReservedNodeExchangeStatusListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The details of the reserved-node exchange request, including the status, request time, source reserved-node identifier, and additional details.',
        ),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A pagination token provided by a previous <code>DescribeReservedNodeExchangeStatus</code> request.',
        ),
      ),
    ]),
  }),
)

export type DescribeReservedNodeExchangeStatusOutputMessageSchema = v.InferOutput<
  typeof DescribeReservedNodeExchangeStatusOutputMessageSchema
>

export const ReservedNodeExchangeNotFoundFaultSchema = v.any()

export type ReservedNodeExchangeNotFoundFaultSchema = v.InferOutput<
  typeof ReservedNodeExchangeNotFoundFaultSchema
>

export const ReservedNodeOfferingSchema = v.pipe(
  v.partial(
    v.object({
      ReservedNodeOfferingId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The offering identifier.')),
      ]),
      NodeType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The node type offered by the reserved node offering.')),
      ]),
      Duration: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The duration, in seconds, for which the offering will reserve the node.'),
        ),
      ]),
      FixedPrice: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The upfront fixed charge you will pay to purchase the specific reserved node offering.',
          ),
        ),
      ]),
      UsagePrice: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The rate you are charged for each hour the cluster that is using the offering is running.',
          ),
        ),
      ]),
      CurrencyCode: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The currency code for the compute nodes offering.')),
      ]),
      OfferingType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The anticipated utilization of the reserved node, as defined in the reserved node offering.',
          ),
        ),
      ]),
      RecurringCharges: v.intersect([
        RecurringChargeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The charge to your account regardless of whether you are creating any clusters using the node offering. Recurring charges are only in effect for heavy-utilization reserved nodes.',
          ),
        ),
      ]),
      ReservedNodeOfferingType: v.intersect([
        ReservedNodeOfferingTypeSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
    }),
  ),
  v.description('Describes a reserved node offering.'),
)

export type ReservedNodeOfferingSchema = v.InferOutput<typeof ReservedNodeOfferingSchema>

export const ReservedNodeOfferingListSchema = v.array(
  v.intersect([ReservedNodeOfferingSchema, v.any()]),
)

export type ReservedNodeOfferingListSchema = v.InferOutput<typeof ReservedNodeOfferingListSchema>

export const ReservedNodeOfferingsMessageSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
          ),
        ),
      ]),
      ReservedNodeOfferings: v.intersect([
        ReservedNodeOfferingListSchema,
        v.pipe(v.any(), v.description('A list of <code>ReservedNodeOffering</code> objects.')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type ReservedNodeOfferingsMessageSchema = v.InferOutput<
  typeof ReservedNodeOfferingsMessageSchema
>

export const ReservedNodeListSchema = v.array(v.intersect([ReservedNodeSchema, v.any()]))

export type ReservedNodeListSchema = v.InferOutput<typeof ReservedNodeListSchema>

export const ReservedNodesMessageSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
          ),
        ),
      ]),
      ReservedNodes: v.intersect([
        ReservedNodeListSchema,
        v.pipe(v.any(), v.description('The list of <code>ReservedNode</code> objects.')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type ReservedNodesMessageSchema = v.InferOutput<typeof ReservedNodesMessageSchema>

export const ScheduledActionListSchema = v.array(v.intersect([ScheduledActionSchema, v.any()]))

export type ScheduledActionListSchema = v.InferOutput<typeof ScheduledActionListSchema>

export const ScheduledActionsMessageSchema = v.partial(
  v.object({
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeScheduledActions</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        ),
      ),
    ]),
    ScheduledActions: v.intersect([
      ScheduledActionListSchema,
      v.pipe(v.any(), v.description('List of retrieved scheduled actions. ')),
    ]),
  }),
)

export type ScheduledActionsMessageSchema = v.InferOutput<typeof ScheduledActionsMessageSchema>

export const ScheduledActionFilterNameSchema = v.picklist(['cluster-identifier', 'iam-role'])

export type ScheduledActionFilterNameSchema = v.InferOutput<typeof ScheduledActionFilterNameSchema>

export const ScheduledActionFilterSchema = v.pipe(
  v.object({
    Name: v.intersect([
      ScheduledActionFilterNameSchema,
      v.pipe(v.any(), v.description('The type of element to filter. ')),
    ]),
    Values: v.intersect([
      ValueStringListSchema,
      v.pipe(
        v.any(),
        v.description(
          'List of values. Compare if the value (of type defined by <code>Name</code>) equals an item in the list of scheduled actions. ',
        ),
      ),
    ]),
  }),
  v.description('A set of elements to filter the returned scheduled actions. '),
)

export type ScheduledActionFilterSchema = v.InferOutput<typeof ScheduledActionFilterSchema>

export const SnapshotCopyGrantListSchema = v.array(v.intersect([SnapshotCopyGrantSchema, v.any()]))

export type SnapshotCopyGrantListSchema = v.InferOutput<typeof SnapshotCopyGrantListSchema>

export const SnapshotCopyGrantMessageSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An optional parameter that specifies the starting point to return a set of response records. When the results of a <code>DescribeSnapshotCopyGrant</code> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. </p> <p>Constraints: You can specify either the <b>SnapshotCopyGrantName</b> parameter or the <b>Marker</b> parameter, but not both. </p>',
          ),
        ),
      ]),
      SnapshotCopyGrants: v.intersect([
        SnapshotCopyGrantListSchema,
        v.pipe(v.any(), v.description('The list of <code>SnapshotCopyGrant</code> objects.')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type SnapshotCopyGrantMessageSchema = v.InferOutput<typeof SnapshotCopyGrantMessageSchema>

export const SnapshotScheduleListSchema = v.array(v.intersect([SnapshotScheduleSchema, v.any()]))

export type SnapshotScheduleListSchema = v.InferOutput<typeof SnapshotScheduleListSchema>

export const DescribeSnapshotSchedulesOutputMessageSchema = v.partial(
  v.object({
    SnapshotSchedules: v.intersect([
      SnapshotScheduleListSchema,
      v.pipe(v.any(), v.description('A list of SnapshotSchedules.')),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>marker</code> parameter and retrying the command. If the <code>marker</code> field is empty, all response records have been retrieved for the request.',
        ),
      ),
    ]),
  }),
)

export type DescribeSnapshotSchedulesOutputMessageSchema = v.InferOutput<
  typeof DescribeSnapshotSchedulesOutputMessageSchema
>

export const CustomerStorageMessageSchema = v.partial(
  v.object({
    TotalBackupSizeInMegaBytes: v.intersect([
      DoubleSchema,
      v.pipe(v.any(), v.description('The total amount of storage currently used for snapshots.')),
    ]),
    TotalProvisionedStorageInMegaBytes: v.intersect([
      DoubleSchema,
      v.pipe(v.any(), v.description('The total amount of storage currently provisioned.')),
    ]),
  }),
)

export type CustomerStorageMessageSchema = v.InferOutput<typeof CustomerStorageMessageSchema>

export const TableRestoreStatusTypeSchema = v.picklist([
  'PENDING',
  'IN_PROGRESS',
  'SUCCEEDED',
  'FAILED',
  'CANCELED',
])

export type TableRestoreStatusTypeSchema = v.InferOutput<typeof TableRestoreStatusTypeSchema>

export const TableRestoreStatusSchema = v.pipe(
  v.partial(
    v.object({
      TableRestoreRequestId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique identifier for the table restore request.')),
      ]),
      Status: v.intersect([
        TableRestoreStatusTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that describes the current state of the table restore request.</p> <p>Valid Values: <code>SUCCEEDED</code>, <code>FAILED</code>, <code>CANCELED</code>, <code>PENDING</code>, <code>IN_PROGRESS</code> </p>',
          ),
        ),
      ]),
      Message: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description of the status of the table restore request. Status values include <code>SUCCEEDED</code>, <code>FAILED</code>, <code>CANCELED</code>, <code>PENDING</code>, <code>IN_PROGRESS</code>.',
          ),
        ),
      ]),
      RequestTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time that the table restore request was made, in Universal Coordinated Time (UTC).',
          ),
        ),
      ]),
      ProgressInMegaBytes: v.intersect([
        LongOptionalSchema,
        v.pipe(
          v.any(),
          v.description('The amount of data restored to the new table so far, in megabytes (MB).'),
        ),
      ]),
      TotalDataInMegaBytes: v.intersect([
        LongOptionalSchema,
        v.pipe(
          v.any(),
          v.description('The total amount of data to restore to the new table, in megabytes (MB).'),
        ),
      ]),
      ClusterIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the Amazon Redshift cluster that the table is being restored to.',
          ),
        ),
      ]),
      SnapshotIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the snapshot that the table is being restored from.'),
        ),
      ]),
      SourceDatabaseName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the source database that contains the table being restored.'),
        ),
      ]),
      SourceSchemaName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the source schema that contains the table being restored.'),
        ),
      ]),
      SourceTableName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the source table being restored.')),
      ]),
      TargetDatabaseName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the database to restore the table to.')),
      ]),
      TargetSchemaName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the schema to restore the table to.')),
      ]),
      NewTableName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the table to create as a result of the table restore request.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes the status of a <a>RestoreTableFromClusterSnapshot</a> operation.'),
)

export type TableRestoreStatusSchema = v.InferOutput<typeof TableRestoreStatusSchema>

export const TableRestoreStatusListSchema = v.array(
  v.intersect([TableRestoreStatusSchema, v.any()]),
)

export type TableRestoreStatusListSchema = v.InferOutput<typeof TableRestoreStatusListSchema>

export const TableRestoreStatusMessageSchema = v.pipe(
  v.partial(
    v.object({
      TableRestoreStatusDetails: v.intersect([
        TableRestoreStatusListSchema,
        v.pipe(
          v.any(),
          v.description('A list of status details for one or more table restore requests.'),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A pagination token that can be used in a subsequent <a>DescribeTableRestoreStatus</a> request.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type TableRestoreStatusMessageSchema = v.InferOutput<typeof TableRestoreStatusMessageSchema>

export const TableRestoreNotFoundFaultSchema = v.any()

export type TableRestoreNotFoundFaultSchema = v.InferOutput<typeof TableRestoreNotFoundFaultSchema>

export const TaggedResourceSchema = v.pipe(
  v.partial(
    v.object({
      Tag: v.intersect([TagSchema, v.pipe(v.any(), v.description('The tag for the resource.'))]),
      ResourceName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) with which the tag is associated, for example: <code>arn:aws:redshift:us-east-2:123456789:cluster:t1</code>.',
          ),
        ),
      ]),
      ResourceType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of resource with which the tag is associated. Valid resource types are: </p> <ul> <li> <p>Cluster</p> </li> <li> <p>CIDR/IP</p> </li> <li> <p>EC2 security group</p> </li> <li> <p>Snapshot</p> </li> <li> <p>Cluster security group</p> </li> <li> <p>Subnet group</p> </li> <li> <p>HSM connection</p> </li> <li> <p>HSM certificate</p> </li> <li> <p>Parameter group</p> </li> </ul> <p>For more information about Amazon Redshift resource types and constructing ARNs, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/redshift-iam-access-control-overview.html#redshift-iam-access-control-specify-actions">Constructing an Amazon Redshift Amazon Resource Name (ARN)</a> in the Amazon Redshift Cluster Management Guide. </p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('A tag and its associated resource.'),
)

export type TaggedResourceSchema = v.InferOutput<typeof TaggedResourceSchema>

export const TaggedResourceListSchema = v.array(v.intersect([TaggedResourceSchema, v.any()]))

export type TaggedResourceListSchema = v.InferOutput<typeof TaggedResourceListSchema>

export const TaggedResourceListMessageSchema = v.pipe(
  v.partial(
    v.object({
      TaggedResources: v.intersect([
        TaggedResourceListSchema,
        v.pipe(v.any(), v.description('A list of tags with their associated resources.')),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type TaggedResourceListMessageSchema = v.InferOutput<typeof TaggedResourceListMessageSchema>

export const UsageLimitsSchema = v.array(UsageLimitSchema)

export type UsageLimitsSchema = v.InferOutput<typeof UsageLimitsSchema>

export const UsageLimitListSchema = v.partial(
  v.object({
    UsageLimits: v.intersect([
      UsageLimitsSchema,
      v.pipe(
        v.any(),
        v.description('Contains the output from the <a>DescribeUsageLimits</a> action. '),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>Marker</code> parameter and retrying the command. If the <code>Marker</code> field is empty, all response records have been retrieved for the request. ',
        ),
      ),
    ]),
  }),
)

export type UsageLimitListSchema = v.InferOutput<typeof UsageLimitListSchema>

export const DisableSnapshotCopyResultSchema = v.partial(v.object({ Cluster: ClusterSchema }))

export type DisableSnapshotCopyResultSchema = v.InferOutput<typeof DisableSnapshotCopyResultSchema>

export const SnapshotCopyAlreadyDisabledFaultSchema = v.any()

export type SnapshotCopyAlreadyDisabledFaultSchema = v.InferOutput<
  typeof SnapshotCopyAlreadyDisabledFaultSchema
>

export const BucketNotFoundFaultSchema = v.any()

export type BucketNotFoundFaultSchema = v.InferOutput<typeof BucketNotFoundFaultSchema>

export const InsufficientS3BucketPolicyFaultSchema = v.any()

export type InsufficientS3BucketPolicyFaultSchema = v.InferOutput<
  typeof InsufficientS3BucketPolicyFaultSchema
>

export const InvalidS3KeyPrefixFaultSchema = v.any()

export type InvalidS3KeyPrefixFaultSchema = v.InferOutput<typeof InvalidS3KeyPrefixFaultSchema>

export const InvalidS3BucketNameFaultSchema = v.any()

export type InvalidS3BucketNameFaultSchema = v.InferOutput<typeof InvalidS3BucketNameFaultSchema>

export const EnableSnapshotCopyResultSchema = v.partial(v.object({ Cluster: ClusterSchema }))

export type EnableSnapshotCopyResultSchema = v.InferOutput<typeof EnableSnapshotCopyResultSchema>

export const IncompatibleOrderableOptionsSchema = v.any()

export type IncompatibleOrderableOptionsSchema = v.InferOutput<
  typeof IncompatibleOrderableOptionsSchema
>

export const CopyToRegionDisabledFaultSchema = v.any()

export type CopyToRegionDisabledFaultSchema = v.InferOutput<typeof CopyToRegionDisabledFaultSchema>

export const SnapshotCopyAlreadyEnabledFaultSchema = v.any()

export type SnapshotCopyAlreadyEnabledFaultSchema = v.InferOutput<
  typeof SnapshotCopyAlreadyEnabledFaultSchema
>

export const UnknownSnapshotCopyRegionFaultSchema = v.any()

export type UnknownSnapshotCopyRegionFaultSchema = v.InferOutput<
  typeof UnknownSnapshotCopyRegionFaultSchema
>

export const SensitiveStringSchema = v.string()

export type SensitiveStringSchema = v.InferOutput<typeof SensitiveStringSchema>

export const ClusterCredentialsSchema = v.pipe(
  v.partial(
    v.object({
      DbUser: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A database user name that is authorized to log on to the database <code>DbName</code> using the password <code>DbPassword</code>. If the specified DbUser exists in the database, the new user name has the same database permissions as the the user named in DbUser. By default, the user is added to PUBLIC. If the <code>DbGroups</code> parameter is specifed, <code>DbUser</code> is added to the listed groups for any sessions created using these credentials.',
          ),
        ),
      ]),
      DbPassword: v.intersect([
        SensitiveStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A temporary password that authorizes the user name returned by <code>DbUser</code> to log on to the database <code>DbName</code>. ',
          ),
        ),
      ]),
      Expiration: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time the password in <code>DbPassword</code> expires.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Temporary credentials with authorization to log on to an Amazon Redshift database. ',
  ),
)

export type ClusterCredentialsSchema = v.InferOutput<typeof ClusterCredentialsSchema>

export const ClusterExtendedCredentialsSchema = v.partial(
  v.object({
    DbUser: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A database user name that you provide when you connect to a database. The database user is mapped 1:1 to the source IAM identity. ',
        ),
      ),
    ]),
    DbPassword: v.intersect([
      SensitiveStringSchema,
      v.pipe(
        v.any(),
        v.description('A temporary password that you provide when you connect to a database.'),
      ),
    ]),
    Expiration: v.intersect([
      TStampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time (UTC) when the temporary password expires. After this timestamp, a log in with the temporary password fails.',
        ),
      ),
    ]),
    NextRefreshTime: v.intersect([
      TStampSchema,
      v.pipe(v.any(), v.description('Reserved for future use.')),
    ]),
  }),
)

export type ClusterExtendedCredentialsSchema = v.InferOutput<
  typeof ClusterExtendedCredentialsSchema
>

export const ReservedNodeConfigurationOptionSchema = v.pipe(
  v.partial(
    v.object({
      SourceReservedNode: ReservedNodeSchema,
      TargetReservedNodeCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The target reserved-node count.')),
      ]),
      TargetReservedNodeOffering: ReservedNodeOfferingSchema,
    }),
  ),
  v.description(
    "Details for a reserved-node exchange. Examples include the node type for a reserved node, the price for a node, the node's state, and other details.",
  ),
)

export type ReservedNodeConfigurationOptionSchema = v.InferOutput<
  typeof ReservedNodeConfigurationOptionSchema
>

export const ReservedNodeConfigurationOptionListSchema = v.array(
  v.intersect([ReservedNodeConfigurationOptionSchema, v.any()]),
)

export type ReservedNodeConfigurationOptionListSchema = v.InferOutput<
  typeof ReservedNodeConfigurationOptionListSchema
>

export const GetReservedNodeExchangeConfigurationOptionsOutputMessageSchema = v.partial(
  v.object({
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A pagination token provided by a previous <code>GetReservedNodeExchangeConfigurationOptions</code> request.',
        ),
      ),
    ]),
    ReservedNodeConfigurationOptionList: v.intersect([
      ReservedNodeConfigurationOptionListSchema,
      v.pipe(
        v.any(),
        v.description(
          'the configuration options for the reserved-node exchange. These options include information about the source reserved node and target reserved node. Details include the node type, the price, the node count, and the offering type.',
        ),
      ),
    ]),
  }),
)

export type GetReservedNodeExchangeConfigurationOptionsOutputMessageSchema = v.InferOutput<
  typeof GetReservedNodeExchangeConfigurationOptionsOutputMessageSchema
>

export const GetReservedNodeExchangeOfferingsOutputMessageSchema = v.partial(
  v.object({
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional parameter that specifies the starting point for returning a set of response records. When the results of a <code>GetReservedNodeExchangeOfferings</code> request exceed the value specified in MaxRecords, Amazon Redshift returns a value in the marker field of the response. You can retrieve the next set of response records by providing the returned marker value in the marker parameter and retrying the request. ',
        ),
      ),
    ]),
    ReservedNodeOfferings: v.intersect([
      ReservedNodeOfferingListSchema,
      v.pipe(v.any(), v.description('Returns an array of <a>ReservedNodeOffering</a> objects.')),
    ]),
  }),
)

export type GetReservedNodeExchangeOfferingsOutputMessageSchema = v.InferOutput<
  typeof GetReservedNodeExchangeOfferingsOutputMessageSchema
>

export const ModifyAquaOutputMessageSchema = v.partial(
  v.object({
    AquaConfiguration: v.intersect([
      AquaConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'This parameter is retired. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator). ',
        ),
      ),
    ]),
  }),
)

export type ModifyAquaOutputMessageSchema = v.InferOutput<typeof ModifyAquaOutputMessageSchema>

export const ModifyAuthenticationProfileResultSchema = v.partial(
  v.object({
    AuthenticationProfileName: v.intersect([
      AuthenticationProfileNameStringSchema,
      v.pipe(v.any(), v.description('The name of the authentication profile that was replaced.')),
    ]),
    AuthenticationProfileContent: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The updated content of the authentication profile in JSON format.'),
      ),
    ]),
  }),
)

export type ModifyAuthenticationProfileResultSchema = v.InferOutput<
  typeof ModifyAuthenticationProfileResultSchema
>

export const ModifyClusterResultSchema = v.partial(v.object({ Cluster: ClusterSchema }))

export type ModifyClusterResultSchema = v.InferOutput<typeof ModifyClusterResultSchema>

export const UnsupportedOptionFaultSchema = v.any()

export type UnsupportedOptionFaultSchema = v.InferOutput<typeof UnsupportedOptionFaultSchema>

export const TableLimitExceededFaultSchema = v.any()

export type TableLimitExceededFaultSchema = v.InferOutput<typeof TableLimitExceededFaultSchema>

export const ModifyClusterDbRevisionResultSchema = v.partial(v.object({ Cluster: ClusterSchema }))

export type ModifyClusterDbRevisionResultSchema = v.InferOutput<
  typeof ModifyClusterDbRevisionResultSchema
>

export const ClusterOnLatestRevisionFaultSchema = v.any()

export type ClusterOnLatestRevisionFaultSchema = v.InferOutput<
  typeof ClusterOnLatestRevisionFaultSchema
>

export const ModifyClusterIamRolesResultSchema = v.partial(v.object({ Cluster: ClusterSchema }))

export type ModifyClusterIamRolesResultSchema = v.InferOutput<
  typeof ModifyClusterIamRolesResultSchema
>

export const ModifyClusterMaintenanceResultSchema = v.partial(v.object({ Cluster: ClusterSchema }))

export type ModifyClusterMaintenanceResultSchema = v.InferOutput<
  typeof ModifyClusterMaintenanceResultSchema
>

export const ClusterParameterGroupNameMessageSchema = v.pipe(
  v.partial(
    v.object({
      ParameterGroupName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the cluster parameter group.')),
      ]),
      ParameterGroupStatus: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the parameter group. For example, if you made a change to a parameter group name-value pair, then the change could be pending a reboot of an associated cluster.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type ClusterParameterGroupNameMessageSchema = v.InferOutput<
  typeof ClusterParameterGroupNameMessageSchema
>

export const ModifyClusterSnapshotResultSchema = v.partial(v.object({ Snapshot: SnapshotSchema }))

export type ModifyClusterSnapshotResultSchema = v.InferOutput<
  typeof ModifyClusterSnapshotResultSchema
>

export const ModifyClusterSubnetGroupResultSchema = v.partial(
  v.object({ ClusterSubnetGroup: ClusterSubnetGroupSchema }),
)

export type ModifyClusterSubnetGroupResultSchema = v.InferOutput<
  typeof ModifyClusterSubnetGroupResultSchema
>

export const SubnetAlreadyInUseSchema = v.any()

export type SubnetAlreadyInUseSchema = v.InferOutput<typeof SubnetAlreadyInUseSchema>

export const ModifyEventSubscriptionResultSchema = v.partial(
  v.object({ EventSubscription: EventSubscriptionSchema }),
)

export type ModifyEventSubscriptionResultSchema = v.InferOutput<
  typeof ModifyEventSubscriptionResultSchema
>

export const ModifySnapshotCopyRetentionPeriodResultSchema = v.partial(
  v.object({ Cluster: ClusterSchema }),
)

export type ModifySnapshotCopyRetentionPeriodResultSchema = v.InferOutput<
  typeof ModifySnapshotCopyRetentionPeriodResultSchema
>

export const SnapshotCopyDisabledFaultSchema = v.any()

export type SnapshotCopyDisabledFaultSchema = v.InferOutput<typeof SnapshotCopyDisabledFaultSchema>

export const SnapshotScheduleUpdateInProgressFaultSchema = v.any()

export type SnapshotScheduleUpdateInProgressFaultSchema = v.InferOutput<
  typeof SnapshotScheduleUpdateInProgressFaultSchema
>

export const PauseClusterResultSchema = v.partial(v.object({ Cluster: ClusterSchema }))

export type PauseClusterResultSchema = v.InferOutput<typeof PauseClusterResultSchema>

export const PurchaseReservedNodeOfferingResultSchema = v.partial(
  v.object({ ReservedNode: ReservedNodeSchema }),
)

export type PurchaseReservedNodeOfferingResultSchema = v.InferOutput<
  typeof PurchaseReservedNodeOfferingResultSchema
>

export const ReservedNodeQuotaExceededFaultSchema = v.any()

export type ReservedNodeQuotaExceededFaultSchema = v.InferOutput<
  typeof ReservedNodeQuotaExceededFaultSchema
>

export const RebootClusterResultSchema = v.partial(v.object({ Cluster: ClusterSchema }))

export type RebootClusterResultSchema = v.InferOutput<typeof RebootClusterResultSchema>

export const ResizeClusterResultSchema = v.partial(v.object({ Cluster: ClusterSchema }))

export type ResizeClusterResultSchema = v.InferOutput<typeof ResizeClusterResultSchema>

export const RestoreFromClusterSnapshotResultSchema = v.partial(
  v.object({ Cluster: ClusterSchema }),
)

export type RestoreFromClusterSnapshotResultSchema = v.InferOutput<
  typeof RestoreFromClusterSnapshotResultSchema
>

export const InvalidRestoreFaultSchema = v.any()

export type InvalidRestoreFaultSchema = v.InferOutput<typeof InvalidRestoreFaultSchema>

export const RestoreTableFromClusterSnapshotResultSchema = v.partial(
  v.object({ TableRestoreStatus: TableRestoreStatusSchema }),
)

export type RestoreTableFromClusterSnapshotResultSchema = v.InferOutput<
  typeof RestoreTableFromClusterSnapshotResultSchema
>

export const InProgressTableRestoreQuotaExceededFaultSchema = v.any()

export type InProgressTableRestoreQuotaExceededFaultSchema = v.InferOutput<
  typeof InProgressTableRestoreQuotaExceededFaultSchema
>

export const InvalidTableRestoreArgumentFaultSchema = v.any()

export type InvalidTableRestoreArgumentFaultSchema = v.InferOutput<
  typeof InvalidTableRestoreArgumentFaultSchema
>

export const ResumeClusterResultSchema = v.partial(v.object({ Cluster: ClusterSchema }))

export type ResumeClusterResultSchema = v.InferOutput<typeof ResumeClusterResultSchema>

export const RevokeClusterSecurityGroupIngressResultSchema = v.partial(
  v.object({ ClusterSecurityGroup: ClusterSecurityGroupSchema }),
)

export type RevokeClusterSecurityGroupIngressResultSchema = v.InferOutput<
  typeof RevokeClusterSecurityGroupIngressResultSchema
>

export const AuthorizationNotFoundFaultSchema = v.any()

export type AuthorizationNotFoundFaultSchema = v.InferOutput<
  typeof AuthorizationNotFoundFaultSchema
>

export const EndpointAuthorizationNotFoundFaultSchema = v.any()

export type EndpointAuthorizationNotFoundFaultSchema = v.InferOutput<
  typeof EndpointAuthorizationNotFoundFaultSchema
>

export const RevokeSnapshotAccessResultSchema = v.partial(v.object({ Snapshot: SnapshotSchema }))

export type RevokeSnapshotAccessResultSchema = v.InferOutput<
  typeof RevokeSnapshotAccessResultSchema
>

export const RotateEncryptionKeyResultSchema = v.partial(v.object({ Cluster: ClusterSchema }))

export type RotateEncryptionKeyResultSchema = v.InferOutput<typeof RotateEncryptionKeyResultSchema>

export const AcceptReservedNodeExchangeInputMessageSchema = v.object({
  ReservedNodeId: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'A string representing the node identifier of the DC1 Reserved Node to be exchanged.',
      ),
    ),
  ]),
  TargetReservedNodeOfferingId: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The unique identifier of the DC2 Reserved Node offering to be used for the exchange. You can obtain the value for the parameter by calling <a>GetReservedNodeExchangeOfferings</a> ',
      ),
    ),
  ]),
})

export type AcceptReservedNodeExchangeInputMessageSchema = v.InferOutput<
  typeof AcceptReservedNodeExchangeInputMessageSchema
>

export const ActionTypeSchema = v.picklist([
  'restore-cluster',
  'recommend-node-config',
  'resize-cluster',
])

export type ActionTypeSchema = v.InferOutput<typeof ActionTypeSchema>

export const AssociateDataShareConsumerMessageSchema = v.object({
  DataShareArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the datashare that the consumer is to use with the account or the namespace.',
      ),
    ),
  ]),
  AssociateEntireAccount: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'A value that specifies whether the datashare is associated with the entire account.',
        ),
      ),
    ]),
  ),
  ConsumerArn: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the consumer that is associated with the datashare.',
        ),
      ),
    ]),
  ),
  ConsumerRegion: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'From a datashare consumer account, associates a datashare with all existing and future namespaces in the specified Amazon Web Services Region.',
        ),
      ),
    ]),
  ),
})

export type AssociateDataShareConsumerMessageSchema = v.InferOutput<
  typeof AssociateDataShareConsumerMessageSchema
>

export const AttributeNameListSchema = v.array(v.intersect([StringSchema, v.any()]))

export type AttributeNameListSchema = v.InferOutput<typeof AttributeNameListSchema>

export const AuthorizeClusterSecurityGroupIngressMessageSchema = v.pipe(
  v.object({
    ClusterSecurityGroupName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the security group to which the ingress rule is added.'),
      ),
    ]),
    CIDRIP: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The IP range to be added the Amazon Redshift security group.'),
        ),
      ]),
    ),
    EC2SecurityGroupName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The EC2 security group to be added the Amazon Redshift security group.'),
        ),
      ]),
    ),
    EC2SecurityGroupOwnerId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Web Services account number of the owner of the security group specified by the <i>EC2SecurityGroupName</i> parameter. The Amazon Web Services Access Key ID is not an acceptable value. </p> <p>Example: <code>111122223333</code> </p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type AuthorizeClusterSecurityGroupIngressMessageSchema = v.InferOutput<
  typeof AuthorizeClusterSecurityGroupIngressMessageSchema
>

export const AuthorizeDataShareMessageSchema = v.object({
  DataShareArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the datashare that producers are to authorize sharing for.',
      ),
    ),
  ]),
  ConsumerIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier of the data consumer that is authorized to access the datashare. This identifier is an Amazon Web Services account ID or a keyword, such as ADX.',
      ),
    ),
  ]),
})

export type AuthorizeDataShareMessageSchema = v.InferOutput<typeof AuthorizeDataShareMessageSchema>

export const AuthorizeEndpointAccessMessageSchema = v.object({
  ClusterIdentifier: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The cluster identifier of the cluster to grant access to.')),
    ]),
  ),
  Account: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The Amazon Web Services account ID to grant access to.')),
  ]),
  VpcIds: v.optional(
    v.intersect([
      VpcIdentifierListSchema,
      v.pipe(
        v.any(),
        v.description('The virtual private cloud (VPC) identifiers to grant access to.'),
      ),
    ]),
  ),
})

export type AuthorizeEndpointAccessMessageSchema = v.InferOutput<
  typeof AuthorizeEndpointAccessMessageSchema
>

export const AuthorizeSnapshotAccessMessageSchema = v.pipe(
  v.object({
    SnapshotIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the snapshot the account is authorized to restore.'),
        ),
      ]),
    ),
    SnapshotArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the snapshot to authorize access to.'),
        ),
      ]),
    ),
    SnapshotClusterIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the cluster the snapshot was created from. This parameter is required if your IAM user or role has a policy containing a snapshot resource element that specifies anything other than * for the cluster name.',
          ),
        ),
      ]),
    ),
    AccountWithRestoreAccess: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identifier of the Amazon Web Services account authorized to restore the specified snapshot.</p> <p>To share a snapshot with Amazon Web Services Support, specify amazon-redshift-support.</p>',
        ),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type AuthorizeSnapshotAccessMessageSchema = v.InferOutput<
  typeof AuthorizeSnapshotAccessMessageSchema
>

export const DeleteClusterSnapshotMessageListSchema = v.array(
  v.intersect([DeleteClusterSnapshotMessageSchema, v.any()]),
)

export type DeleteClusterSnapshotMessageListSchema = v.InferOutput<
  typeof DeleteClusterSnapshotMessageListSchema
>

export const BatchDeleteClusterSnapshotsRequestSchema = v.object({
  Identifiers: v.intersect([
    DeleteClusterSnapshotMessageListSchema,
    v.pipe(
      v.any(),
      v.description('A list of identifiers for the snapshots that you want to delete.'),
    ),
  ]),
})

export type BatchDeleteClusterSnapshotsRequestSchema = v.InferOutput<
  typeof BatchDeleteClusterSnapshotsRequestSchema
>

export const BatchModifyClusterSnapshotsMessageSchema = v.object({
  SnapshotIdentifierList: v.intersect([
    SnapshotIdentifierListSchema,
    v.pipe(v.any(), v.description('A list of snapshot identifiers you want to modify.')),
  ]),
  ManualSnapshotRetentionPeriod: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The number of days that a manual snapshot is retained. If you specify the value -1, the manual snapshot is retained indefinitely.</p> <p>The number must be either -1 or an integer between 1 and 3,653.</p> <p>If you decrease the manual snapshot retention period from its current value, existing manual snapshots that fall outside of the new retention period will return an error. If you want to suppress the errors and delete the snapshots, use the force option. </p>',
        ),
      ),
    ]),
  ),
  Force: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'A boolean value indicating whether to override an exception if the retention period has passed. ',
        ),
      ),
    ]),
  ),
})

export type BatchModifyClusterSnapshotsMessageSchema = v.InferOutput<
  typeof BatchModifyClusterSnapshotsMessageSchema
>

export const CancelResizeMessageSchema = v.object({
  ClusterIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The unique identifier for the cluster that you want to cancel a resize operation for.',
      ),
    ),
  ]),
})

export type CancelResizeMessageSchema = v.InferOutput<typeof CancelResizeMessageSchema>

export const ClusterSecurityGroupNameListSchema = v.array(v.intersect([StringSchema, v.any()]))

export type ClusterSecurityGroupNameListSchema = v.InferOutput<
  typeof ClusterSecurityGroupNameListSchema
>

export const CopyClusterSnapshotMessageSchema = v.pipe(
  v.object({
    SourceSnapshotIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identifier for the source snapshot.</p> <p>Constraints:</p> <ul> <li> <p>Must be the identifier for a valid automated snapshot whose state is <code>available</code>.</p> </li> </ul>',
        ),
      ),
    ]),
    SourceSnapshotClusterIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The identifier of the cluster the source snapshot was created from. This parameter is required if your IAM user or role has a policy containing a snapshot resource element that specifies anything other than * for the cluster name.</p> <p>Constraints:</p> <ul> <li> <p>Must be the identifier for a valid cluster.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    TargetSnapshotIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identifier given to the new manual snapshot.</p> <p>Constraints:</p> <ul> <li> <p>Cannot be null, empty, or blank.</p> </li> <li> <p>Must contain from 1 to 255 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> <li> <p>Must be unique for the Amazon Web Services account that is making the request.</p> </li> </ul>',
        ),
      ),
    ]),
    ManualSnapshotRetentionPeriod: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of days that a manual snapshot is retained. If the value is -1, the manual snapshot is retained indefinitely. </p> <p>The value must be either -1 or an integer between 1 and 3,653.</p> <p>The default value is -1.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type CopyClusterSnapshotMessageSchema = v.InferOutput<
  typeof CopyClusterSnapshotMessageSchema
>

export const CreateAuthenticationProfileMessageSchema = v.object({
  AuthenticationProfileName: v.intersect([
    AuthenticationProfileNameStringSchema,
    v.pipe(v.any(), v.description('The name of the authentication profile to be created.')),
  ]),
  AuthenticationProfileContent: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The content of the authentication profile in JSON format. The maximum length of the JSON string is determined by a quota for your account.',
      ),
    ),
  ]),
})

export type CreateAuthenticationProfileMessageSchema = v.InferOutput<
  typeof CreateAuthenticationProfileMessageSchema
>

export const VpcSecurityGroupIdListSchema = v.array(v.intersect([StringSchema, v.any()]))

export type VpcSecurityGroupIdListSchema = v.InferOutput<typeof VpcSecurityGroupIdListSchema>

export const IamRoleArnListSchema = v.array(v.intersect([StringSchema, v.any()]))

export type IamRoleArnListSchema = v.InferOutput<typeof IamRoleArnListSchema>

export const CreateClusterMessageSchema = v.pipe(
  v.object({
    DBName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the first database to be created when the cluster is created.</p> <p>To create additional databases after the cluster is created, connect to the cluster with a SQL client and use SQL commands to create a database. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/dg/t_creating_database.html">Create a Database</a> in the Amazon Redshift Database Developer Guide. </p> <p>Default: <code>dev</code> </p> <p>Constraints:</p> <ul> <li> <p>Must contain 1 to 64 alphanumeric characters.</p> </li> <li> <p>Must contain only lowercase letters.</p> </li> <li> <p>Cannot be a word that is reserved by the service. A list of reserved words can be found in <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_pg_keywords.html">Reserved Words</a> in the Amazon Redshift Database Developer Guide. </p> </li> </ul>',
          ),
        ),
      ]),
    ),
    ClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A unique identifier for the cluster. You use this identifier to refer to the cluster for any subsequent cluster operations such as deleting or modifying. The identifier also appears in the Amazon Redshift console.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 alphanumeric characters or hyphens.</p> </li> <li> <p>Alphabetic characters must be lowercase.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> <li> <p>Must be unique for all clusters within an Amazon Web Services account.</p> </li> </ul> <p>Example: <code>myexamplecluster</code> </p>',
        ),
      ),
    ]),
    ClusterType: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of the cluster. When cluster type is specified as</p> <ul> <li> <p> <code>single-node</code>, the <b>NumberOfNodes</b> parameter is not required.</p> </li> <li> <p> <code>multi-node</code>, the <b>NumberOfNodes</b> parameter is required.</p> </li> </ul> <p>Valid Values: <code>multi-node</code> | <code>single-node</code> </p> <p>Default: <code>multi-node</code> </p>',
          ),
        ),
      ]),
    ),
    NodeType: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The node type to be provisioned for the cluster. For information about node types, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html#how-many-nodes"> Working with Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>. </p> <p>Valid Values: <code>ds2.xlarge</code> | <code>ds2.8xlarge</code> | <code>dc1.large</code> | <code>dc1.8xlarge</code> | <code>dc2.large</code> | <code>dc2.8xlarge</code> | <code>ra3.xlplus</code> | <code>ra3.4xlarge</code> | <code>ra3.16xlarge</code> </p>',
        ),
      ),
    ]),
    MasterUsername: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The user name associated with the admin user for the cluster that is being created.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 - 128 alphanumeric characters or hyphens. The user name can\'t be <code>PUBLIC</code>.</p> </li> <li> <p>Must contain only lowercase letters, numbers, underscore, plus sign, period (dot), at symbol (@), or hyphen.</p> </li> <li> <p>The first character must be a letter.</p> </li> <li> <p>Must not contain a colon (:) or a slash (/).</p> </li> <li> <p>Cannot be a reserved word. A list of reserved words can be found in <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_pg_keywords.html">Reserved Words</a> in the Amazon Redshift Database Developer Guide. </p> </li> </ul>',
        ),
      ),
    ]),
    MasterUserPassword: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The password associated with the admin user for the cluster that is being created.</p> <p>Constraints:</p> <ul> <li> <p>Must be between 8 and 64 characters in length.</p> </li> <li> <p>Must contain at least one uppercase letter.</p> </li> <li> <p>Must contain at least one lowercase letter.</p> </li> <li> <p>Must contain one number.</p> </li> <li> <p>Can be any printable ASCII character (ASCII code 33-126) except <code>\'</code> (single quote), <code>"</code> (double quote), <code>\\</code>, <code>/</code>, or <code>@</code>.</p> </li> </ul>',
        ),
      ),
    ]),
    ClusterSecurityGroups: v.optional(
      v.intersect([
        ClusterSecurityGroupNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of security groups to be associated with this cluster.</p> <p>Default: The default cluster security group for Amazon Redshift.</p>',
          ),
        ),
      ]),
    ),
    VpcSecurityGroupIds: v.optional(
      v.intersect([
        VpcSecurityGroupIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of Virtual Private Cloud (VPC) security groups to be associated with the cluster.</p> <p>Default: The default VPC security group is associated with the cluster.</p>',
          ),
        ),
      ]),
    ),
    ClusterSubnetGroupName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of a cluster subnet group to be associated with this cluster.</p> <p>If this parameter is not provided the resulting cluster will be deployed outside virtual private cloud (VPC).</p>',
          ),
        ),
      ]),
    ),
    AvailabilityZone: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The EC2 Availability Zone (AZ) in which you want Amazon Redshift to provision the cluster. For example, if you have several EC2 instances running in a specific Availability Zone, then you might want the cluster to be provisioned in the same zone in order to decrease network latency.</p> <p>Default: A random, system-chosen Availability Zone in the region that is specified by the endpoint.</p> <p>Example: <code>us-east-2d</code> </p> <p>Constraint: The specified Availability Zone must be in the same region as the current endpoint.</p>',
          ),
        ),
      ]),
    ),
    PreferredMaintenanceWindow: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The weekly time range (in UTC) during which automated cluster maintenance can occur.</p> <p> Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p> Default: A 30-minute window selected at random from an 8-hour block of time per region, occurring on a random day of the week. For more information about the time blocks for each region, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html#rs-maintenance-windows">Maintenance Windows</a> in Amazon Redshift Cluster Management Guide.</p> <p>Valid Days: Mon | Tue | Wed | Thu | Fri | Sat | Sun</p> <p>Constraints: Minimum 30-minute window.</p>',
          ),
        ),
      ]),
    ),
    ClusterParameterGroupName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the parameter group to be associated with this cluster.</p> <p>Default: The default Amazon Redshift cluster parameter group. For information about the default parameter group, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Working with Amazon Redshift Parameter Groups</a> </p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    AutomatedSnapshotRetentionPeriod: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The number of days that automated snapshots are retained. If the value is 0, automated snapshots are disabled. Even if automated snapshots are disabled, you can still create manual snapshots when you want with <a>CreateClusterSnapshot</a>. </p> <p>You can't disable automated snapshots for RA3 node types. Set the automated retention period from 1-35 days.</p> <p>Default: <code>1</code> </p> <p>Constraints: Must be a value from 0 to 35.</p>",
          ),
        ),
      ]),
    ),
    ManualSnapshotRetentionPeriod: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The default number of days to retain a manual snapshot. If the value is -1, the snapshot is retained indefinitely. This setting doesn't change the retention period of existing snapshots.</p> <p>The value must be either -1 or an integer between 1 and 3,653.</p>",
          ),
        ),
      ]),
    ),
    Port: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The port number on which the cluster accepts incoming connections.</p> <p>The cluster is accessible only via the JDBC and ODBC connection strings. Part of the connection string requires the port on which the cluster will listen for incoming connections.</p> <p>Default: <code>5439</code> </p> <p>Valid Values: <code>1150-65535</code> </p>',
          ),
        ),
      ]),
    ),
    ClusterVersion: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The version of the Amazon Redshift engine software that you want to deploy on the cluster.</p> <p>The version selected runs on all the nodes in the cluster.</p> <p>Constraints: Only version 1.0 is currently available.</p> <p>Example: <code>1.0</code> </p>',
          ),
        ),
      ]),
    ),
    AllowVersionUpgrade: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If <code>true</code>, major version upgrades can be applied during the maintenance window to the Amazon Redshift engine that is running on the cluster.</p> <p>When a new major version of the Amazon Redshift engine is released, you can request that the service automatically apply upgrades during the maintenance window to the Amazon Redshift engine that is running on your cluster.</p> <p>Default: <code>true</code> </p>',
          ),
        ),
      ]),
    ),
    NumberOfNodes: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of compute nodes in the cluster. This parameter is required when the <b>ClusterType</b> parameter is specified as <code>multi-node</code>. </p> <p>For information about determining how many nodes you need, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html#how-many-nodes"> Working with Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>. </p> <p>If you don\'t specify this parameter, you get a single-node cluster. When requesting a multi-node cluster, you must specify the number of nodes that you want in the cluster.</p> <p>Default: <code>1</code> </p> <p>Constraints: Value must be at least 1 and no more than 100.</p>',
          ),
        ),
      ]),
    ),
    PubliclyAccessible: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>true</code>, the cluster can be accessed from a public network. ',
          ),
        ),
      ]),
    ),
    Encrypted: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If <code>true</code>, the data in the cluster is encrypted at rest. </p> <p>Default: false</p>',
          ),
        ),
      ]),
    ),
    HsmClientCertificateIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the name of the HSM client certificate the Amazon Redshift cluster uses to retrieve the data encryption keys stored in an HSM.',
          ),
        ),
      ]),
    ),
    HsmConfigurationIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the name of the HSM configuration that contains the information the Amazon Redshift cluster can use to retrieve and store keys in an HSM.',
          ),
        ),
      ]),
    ),
    ElasticIp: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Elastic IP (EIP) address for the cluster.</p> <p>Constraints: The cluster must be provisioned in EC2-VPC and publicly-accessible through an Internet gateway. Don\'t specify the Elastic IP address for a publicly accessible cluster with availability zone relocation turned on. For more information about provisioning clusters in EC2-VPC, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html#cluster-platforms">Supported Platforms to Launch Your Cluster</a> in the Amazon Redshift Cluster Management Guide.</p>',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([TagListSchema, v.pipe(v.any(), v.description('A list of tag instances.'))]),
    ),
    KmsKeyId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Key Management Service (KMS) key ID of the encryption key that you want to use to encrypt data in the cluster.',
          ),
        ),
      ]),
    ),
    EnhancedVpcRouting: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An option that specifies whether to create the cluster with enhanced VPC routing enabled. To create a cluster that uses enhanced VPC routing, the cluster must be in a VPC. For more information, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/enhanced-vpc-routing.html">Enhanced VPC Routing</a> in the Amazon Redshift Cluster Management Guide.</p> <p>If this option is <code>true</code>, enhanced VPC routing is enabled. </p> <p>Default: false</p>',
          ),
        ),
      ]),
    ),
    AdditionalInfo: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('Reserved.'))]),
    ),
    IamRoles: v.optional(
      v.intersect([
        IamRoleArnListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of Identity and Access Management (IAM) roles that can be used by the cluster to access other Amazon Web Services services. You must supply the IAM roles in their Amazon Resource Name (ARN) format. </p> <p>The maximum number of IAM roles that you can associate is subject to a quota. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/amazon-redshift-limits.html">Quotas and limits</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    MaintenanceTrackName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "An optional parameter for the name of the maintenance track for the cluster. If you don't provide a maintenance track name, the cluster is assigned to the <code>current</code> track.",
          ),
        ),
      ]),
    ),
    SnapshotScheduleIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A unique identifier for the snapshot schedule.')),
      ]),
    ),
    AvailabilityZoneRelocation: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The option to enable relocation for an Amazon Redshift cluster between Availability Zones after the cluster is created.',
          ),
        ),
      ]),
    ),
    AquaConfigurationStatus: v.optional(
      v.intersect([
        AquaConfigurationStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'This parameter is retired. It does not set the AQUA configuration status. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator).',
          ),
        ),
      ]),
    ),
    DefaultIamRoleArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) for the IAM role that was set as default for the cluster when the cluster was created. ',
          ),
        ),
      ]),
    ),
    LoadSampleData: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that specifies whether to load sample data once the cluster is created.',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type CreateClusterMessageSchema = v.InferOutput<typeof CreateClusterMessageSchema>

export const CreateClusterParameterGroupMessageSchema = v.pipe(
  v.object({
    ParameterGroupName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the cluster parameter group.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 alphanumeric characters or hyphens</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> <li> <p>Must be unique withing your Amazon Web Services account.</p> </li> </ul> <note> <p>This value is stored as a lower-case string.</p> </note>',
        ),
      ),
    ]),
    ParameterGroupFamily: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Redshift engine version to which the cluster parameter group applies. The cluster engine version determines the set of parameters.</p> <p>To get a list of valid parameter group family names, you can call <a>DescribeClusterParameterGroups</a>. By default, Amazon Redshift returns a list of all the parameter groups that are owned by your Amazon Web Services account, including the default parameter groups for each Amazon Redshift engine version. The parameter group family names associated with the default parameter groups provide you the valid values. For example, a valid family name is "redshift-1.0". </p>',
        ),
      ),
    ]),
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('A description of the parameter group.')),
    ]),
    Tags: v.optional(
      v.intersect([TagListSchema, v.pipe(v.any(), v.description('A list of tag instances.'))]),
    ),
  }),
  v.description('<p/>'),
)

export type CreateClusterParameterGroupMessageSchema = v.InferOutput<
  typeof CreateClusterParameterGroupMessageSchema
>

export const CreateClusterSecurityGroupMessageSchema = v.pipe(
  v.object({
    ClusterSecurityGroupName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name for the security group. Amazon Redshift stores the value as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain no more than 255 alphanumeric characters or hyphens.</p> </li> <li> <p>Must not be "Default".</p> </li> <li> <p>Must be unique for all security groups that are created by your Amazon Web Services account.</p> </li> </ul> <p>Example: <code>examplesecuritygroup</code> </p>',
        ),
      ),
    ]),
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('A description for the security group.')),
    ]),
    Tags: v.optional(
      v.intersect([TagListSchema, v.pipe(v.any(), v.description('A list of tag instances.'))]),
    ),
  }),
  v.description('<p/>'),
)

export type CreateClusterSecurityGroupMessageSchema = v.InferOutput<
  typeof CreateClusterSecurityGroupMessageSchema
>

export const CreateClusterSnapshotMessageSchema = v.pipe(
  v.object({
    SnapshotIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A unique identifier for the snapshot that you are requesting. This identifier must be unique for all snapshots within the Amazon Web Services account.</p> <p>Constraints:</p> <ul> <li> <p>Cannot be null, empty, or blank</p> </li> <li> <p>Must contain from 1 to 255 alphanumeric characters or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul> <p>Example: <code>my-snapshot-id</code> </p>',
        ),
      ),
    ]),
    ClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The cluster identifier for which you want a snapshot.')),
    ]),
    ManualSnapshotRetentionPeriod: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of days that a manual snapshot is retained. If the value is -1, the manual snapshot is retained indefinitely. </p> <p>The value must be either -1 or an integer between 1 and 3,653.</p> <p>The default value is -1.</p>',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([TagListSchema, v.pipe(v.any(), v.description('A list of tag instances.'))]),
    ),
  }),
  v.description('<p/>'),
)

export type CreateClusterSnapshotMessageSchema = v.InferOutput<
  typeof CreateClusterSnapshotMessageSchema
>

export const SubnetIdentifierListSchema = v.array(v.intersect([StringSchema, v.any()]))

export type SubnetIdentifierListSchema = v.InferOutput<typeof SubnetIdentifierListSchema>

export const CreateClusterSubnetGroupMessageSchema = v.pipe(
  v.object({
    ClusterSubnetGroupName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name for the subnet group. Amazon Redshift stores the value as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain no more than 255 alphanumeric characters or hyphens.</p> </li> <li> <p>Must not be "Default".</p> </li> <li> <p>Must be unique for all subnet groups that are created by your Amazon Web Services account.</p> </li> </ul> <p>Example: <code>examplesubnetgroup</code> </p>',
        ),
      ),
    ]),
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('A description for the subnet group.')),
    ]),
    SubnetIds: v.intersect([
      SubnetIdentifierListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of VPC subnet IDs. A maximum of 20 subnets can be modified in a single request.',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([TagListSchema, v.pipe(v.any(), v.description('A list of tag instances.'))]),
    ),
  }),
  v.description('<p/>'),
)

export type CreateClusterSubnetGroupMessageSchema = v.InferOutput<
  typeof CreateClusterSubnetGroupMessageSchema
>

export const CreateEndpointAccessMessageSchema = v.object({
  ClusterIdentifier: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The cluster identifier of the cluster to access.')),
    ]),
  ),
  ResourceOwner: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account ID of the owner of the cluster. This is only required if the cluster is in another Amazon Web Services account.',
        ),
      ),
    ]),
  ),
  EndpointName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The Redshift-managed VPC endpoint name.</p> <p>An endpoint name must contain 1-30 characters. Valid characters are A-Z, a-z, 0-9, and hyphen(-). The first character must be a letter. The name can't contain two consecutive hyphens or end with a hyphen.</p>",
      ),
    ),
  ]),
  SubnetGroupName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The subnet group from which Amazon Redshift chooses the subnet to deploy the endpoint.',
      ),
    ),
  ]),
  VpcSecurityGroupIds: v.optional(
    v.intersect([
      VpcSecurityGroupIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The security group that defines the ports, protocols, and sources for inbound traffic that you are authorizing into your endpoint.',
        ),
      ),
    ]),
  ),
})

export type CreateEndpointAccessMessageSchema = v.InferOutput<
  typeof CreateEndpointAccessMessageSchema
>

export const CreateEventSubscriptionMessageSchema = v.pipe(
  v.object({
    SubscriptionName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the event subscription to be created.</p> <p>Constraints:</p> <ul> <li> <p>Cannot be null, empty, or blank.</p> </li> <li> <p>Must contain from 1 to 255 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
        ),
      ),
    ]),
    SnsTopicArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the Amazon SNS topic used to transmit the event notifications. The ARN is created by Amazon SNS when you create a topic and subscribe to it.',
        ),
      ),
    ]),
    SourceType: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of source that will be generating the events. For example, if you want to be notified of events generated by a cluster, you would set this parameter to cluster. If this value is not specified, events are returned for all Amazon Redshift objects in your Amazon Web Services account. You must specify a source type in order to specify source IDs.</p> <p>Valid values: cluster, cluster-parameter-group, cluster-security-group, cluster-snapshot, and scheduled-action.</p>',
          ),
        ),
      ]),
    ),
    SourceIds: v.optional(
      v.intersect([
        SourceIdsListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of one or more identifiers of Amazon Redshift source objects. All of the objects must be of the same type as was specified in the source type parameter. The event subscription will return only events generated by the specified objects. If not specified, then events are returned for all objects within the source type specified.</p> <p>Example: my-cluster-1, my-cluster-2</p> <p>Example: my-snapshot-20131010</p>',
          ),
        ),
      ]),
    ),
    EventCategories: v.optional(
      v.intersect([
        EventCategoriesListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the Amazon Redshift event categories to be published by the event notification subscription.</p> <p>Values: configuration, management, monitoring, security, pending</p>',
          ),
        ),
      ]),
    ),
    Severity: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the Amazon Redshift event severity to be published by the event notification subscription.</p> <p>Values: ERROR, INFO</p>',
          ),
        ),
      ]),
    ),
    Enabled: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'A boolean value; set to <code>true</code> to activate the subscription, and set to <code>false</code> to create the subscription but not activate it. ',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([TagListSchema, v.pipe(v.any(), v.description('A list of tag instances.'))]),
    ),
  }),
  v.description('<p/>'),
)

export type CreateEventSubscriptionMessageSchema = v.InferOutput<
  typeof CreateEventSubscriptionMessageSchema
>

export const CreateHsmClientCertificateMessageSchema = v.pipe(
  v.object({
    HsmClientCertificateIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier to be assigned to the new HSM client certificate that the cluster will use to connect to the HSM to use the database encryption keys.',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([TagListSchema, v.pipe(v.any(), v.description('A list of tag instances.'))]),
    ),
  }),
  v.description('<p/>'),
)

export type CreateHsmClientCertificateMessageSchema = v.InferOutput<
  typeof CreateHsmClientCertificateMessageSchema
>

export const CreateHsmConfigurationMessageSchema = v.pipe(
  v.object({
    HsmConfigurationIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier to be assigned to the new Amazon Redshift HSM configuration.',
        ),
      ),
    ]),
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('A text description of the HSM configuration to be created.')),
    ]),
    HsmIpAddress: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The IP address that the Amazon Redshift cluster must use to access the HSM.',
        ),
      ),
    ]),
    HsmPartitionName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the partition in the HSM where the Amazon Redshift clusters will store their database encryption keys.',
        ),
      ),
    ]),
    HsmPartitionPassword: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The password required to access the HSM partition.')),
    ]),
    HsmServerPublicCertificate: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The HSMs public certificate file. When using Cloud HSM, the file name is server.pem.',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([TagListSchema, v.pipe(v.any(), v.description('A list of tag instances.'))]),
    ),
  }),
  v.description('<p/>'),
)

export type CreateHsmConfigurationMessageSchema = v.InferOutput<
  typeof CreateHsmConfigurationMessageSchema
>

export const CreateScheduledActionMessageSchema = v.object({
  ScheduledActionName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the scheduled action. The name must be unique within an account. For more information about this parameter, see <a>ScheduledAction</a>. ',
      ),
    ),
  ]),
  TargetAction: v.intersect([
    ScheduledActionTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'A JSON format string of the Amazon Redshift API operation with input parameters. For more information about this parameter, see <a>ScheduledAction</a>. ',
      ),
    ),
  ]),
  Schedule: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The schedule in <code>at( )</code> or <code>cron( )</code> format. For more information about this parameter, see <a>ScheduledAction</a>.',
      ),
    ),
  ]),
  IamRole: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The IAM role to assume to run the target action. For more information about this parameter, see <a>ScheduledAction</a>. ',
      ),
    ),
  ]),
  ScheduledActionDescription: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The description of the scheduled action. ')),
    ]),
  ),
  StartTime: v.optional(
    v.intersect([
      TStampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The start time in UTC of the scheduled action. Before this time, the scheduled action does not trigger. For more information about this parameter, see <a>ScheduledAction</a>.',
        ),
      ),
    ]),
  ),
  EndTime: v.optional(
    v.intersect([
      TStampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The end time in UTC of the scheduled action. After this time, the scheduled action does not trigger. For more information about this parameter, see <a>ScheduledAction</a>. ',
        ),
      ),
    ]),
  ),
  Enable: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'If true, the schedule is enabled. If false, the scheduled action does not trigger. For more information about <code>state</code> of the scheduled action, see <a>ScheduledAction</a>. ',
        ),
      ),
    ]),
  ),
})

export type CreateScheduledActionMessageSchema = v.InferOutput<
  typeof CreateScheduledActionMessageSchema
>

export const CreateSnapshotCopyGrantMessageSchema = v.pipe(
  v.object({
    SnapshotCopyGrantName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the snapshot copy grant. This name must be unique in the region for the Amazon Web Services account.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 alphanumeric characters or hyphens.</p> </li> <li> <p>Alphabetic characters must be lowercase.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> <li> <p>Must be unique for all clusters within an Amazon Web Services account.</p> </li> </ul>',
        ),
      ),
    ]),
    KmsKeyId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier of the encrypted symmetric key to which to grant Amazon Redshift permission. If no key is specified, the default key is used.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([TagListSchema, v.pipe(v.any(), v.description('A list of tag instances.'))]),
    ),
  }),
  v.description('The result of the <code>CreateSnapshotCopyGrant</code> action.'),
)

export type CreateSnapshotCopyGrantMessageSchema = v.InferOutput<
  typeof CreateSnapshotCopyGrantMessageSchema
>

export const CreateSnapshotScheduleMessageSchema = v.partial(
  v.object({
    ScheduleDefinitions: v.intersect([
      ScheduleDefinitionListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The definition of the snapshot schedule. The definition is made up of schedule expressions, for example "cron(30 12 *)" or "rate(12 hours)". ',
        ),
      ),
    ]),
    ScheduleIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for a snapshot schedule. Only alphanumeric characters are allowed for the identifier.',
        ),
      ),
    ]),
    ScheduleDescription: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The description of the snapshot schedule.')),
    ]),
    Tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description('An optional set of tags you can use to search for the schedule.'),
      ),
    ]),
    DryRun: v.intersect([BooleanOptionalSchema, v.pipe(v.any(), v.description('<p/>'))]),
    NextInvocations: v.intersect([IntegerOptionalSchema, v.pipe(v.any(), v.description('<p/>'))]),
  }),
)

export type CreateSnapshotScheduleMessageSchema = v.InferOutput<
  typeof CreateSnapshotScheduleMessageSchema
>

export const CreateTagsMessageSchema = v.pipe(
  v.object({
    ResourceName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) to which you want to add the tag or tags. For example, <code>arn:aws:redshift:us-east-2:123456789:cluster:t1</code>. ',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more name/value pairs to add as tags to the specified resource. Each tag name is passed in with the parameter <code>Key</code> and the corresponding value is passed in with the parameter <code>Value</code>. The <code>Key</code> and <code>Value</code> parameters are separated by a comma (,). Separate multiple tags with a space. For example, <code>--tags "Key"="owner","Value"="admin" "Key"="environment","Value"="test" "Key"="version","Value"="1.0"</code>. ',
        ),
      ),
    ]),
  }),
  v.description('Contains the output from the <code>CreateTags</code> action. '),
)

export type CreateTagsMessageSchema = v.InferOutput<typeof CreateTagsMessageSchema>

export const CreateUsageLimitMessageSchema = v.object({
  ClusterIdentifier: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The identifier of the cluster that you want to limit usage.')),
  ]),
  FeatureType: v.intersect([
    UsageLimitFeatureTypeSchema,
    v.pipe(v.any(), v.description('The Amazon Redshift feature that you want to limit.')),
  ]),
  LimitType: v.intersect([
    UsageLimitLimitTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The type of limit. Depending on the feature type, this can be based on a time duration or data size. If <code>FeatureType</code> is <code>spectrum</code>, then <code>LimitType</code> must be <code>data-scanned</code>. If <code>FeatureType</code> is <code>concurrency-scaling</code>, then <code>LimitType</code> must be <code>time</code>. If <code>FeatureType</code> is <code>cross-region-datasharing</code>, then <code>LimitType</code> must be <code>data-scanned</code>. ',
      ),
    ),
  ]),
  Amount: v.intersect([
    LongSchema,
    v.pipe(
      v.any(),
      v.description(
        'The limit amount. If time-based, this amount is in minutes. If data-based, this amount is in terabytes (TB). The value must be a positive number. ',
      ),
    ),
  ]),
  Period: v.optional(
    v.intersect([
      UsageLimitPeriodSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time period that the amount applies to. A <code>weekly</code> period begins on Sunday. The default is <code>monthly</code>. ',
        ),
      ),
    ]),
  ),
  BreachAction: v.optional(
    v.intersect([
      UsageLimitBreachActionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The action that Amazon Redshift takes when the limit is reached. The default is log. For more information about this parameter, see <a>UsageLimit</a>.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([TagListSchema, v.pipe(v.any(), v.description('A list of tag instances.'))]),
  ),
})

export type CreateUsageLimitMessageSchema = v.InferOutput<typeof CreateUsageLimitMessageSchema>

export const DataShareStatusForConsumerSchema = v.picklist(['ACTIVE', 'AVAILABLE'])

export type DataShareStatusForConsumerSchema = v.InferOutput<
  typeof DataShareStatusForConsumerSchema
>

export const DataShareStatusForProducerSchema = v.picklist([
  'ACTIVE',
  'AUTHORIZED',
  'PENDING_AUTHORIZATION',
  'DEAUTHORIZED',
  'REJECTED',
])

export type DataShareStatusForProducerSchema = v.InferOutput<
  typeof DataShareStatusForProducerSchema
>

export const DbGroupListSchema = v.array(v.intersect([StringSchema, v.any()]))

export type DbGroupListSchema = v.InferOutput<typeof DbGroupListSchema>

export const DeauthorizeDataShareMessageSchema = v.object({
  DataShareArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the datashare to remove authorization from.',
      ),
    ),
  ]),
  ConsumerIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier of the data consumer that is to have authorization removed from the datashare. This identifier is an Amazon Web Services account ID or a keyword, such as ADX.',
      ),
    ),
  ]),
})

export type DeauthorizeDataShareMessageSchema = v.InferOutput<
  typeof DeauthorizeDataShareMessageSchema
>

export const DeleteAuthenticationProfileMessageSchema = v.object({
  AuthenticationProfileName: v.intersect([
    AuthenticationProfileNameStringSchema,
    v.pipe(v.any(), v.description('The name of the authentication profile to delete.')),
  ]),
})

export type DeleteAuthenticationProfileMessageSchema = v.InferOutput<
  typeof DeleteAuthenticationProfileMessageSchema
>

export const DeleteClusterMessageSchema = v.pipe(
  v.object({
    ClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identifier of the cluster to be deleted.</p> <p>Constraints:</p> <ul> <li> <p>Must contain lowercase characters.</p> </li> <li> <p>Must contain from 1 to 63 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
        ),
      ),
    ]),
    SkipFinalClusterSnapshot: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Determines whether a final snapshot of the cluster is created before Amazon Redshift deletes the cluster. If <code>true</code>, a final cluster snapshot is not created. If <code>false</code>, a final cluster snapshot is created before the cluster is deleted. </p> <note> <p>The <i>FinalClusterSnapshotIdentifier</i> parameter must be specified if <i>SkipFinalClusterSnapshot</i> is <code>false</code>.</p> </note> <p>Default: <code>false</code> </p>',
          ),
        ),
      ]),
    ),
    FinalClusterSnapshotIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The identifier of the final snapshot that is to be created immediately before deleting the cluster. If this parameter is provided, <i>SkipFinalClusterSnapshot</i> must be <code>false</code>. </p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 alphanumeric characters.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    FinalClusterSnapshotRetentionPeriod: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of days that a manual snapshot is retained. If the value is -1, the manual snapshot is retained indefinitely.</p> <p>The value must be either -1 or an integer between 1 and 3,653.</p> <p>The default value is -1.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type DeleteClusterMessageSchema = v.InferOutput<typeof DeleteClusterMessageSchema>

export const DeleteClusterParameterGroupMessageSchema = v.pipe(
  v.object({
    ParameterGroupName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the parameter group to be deleted.</p> <p>Constraints:</p> <ul> <li> <p>Must be the name of an existing cluster parameter group.</p> </li> <li> <p>Cannot delete a default cluster parameter group.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type DeleteClusterParameterGroupMessageSchema = v.InferOutput<
  typeof DeleteClusterParameterGroupMessageSchema
>

export const DeleteClusterSecurityGroupMessageSchema = v.pipe(
  v.object({
    ClusterSecurityGroupName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the cluster security group to be deleted.')),
    ]),
  }),
  v.description('<p/>'),
)

export type DeleteClusterSecurityGroupMessageSchema = v.InferOutput<
  typeof DeleteClusterSecurityGroupMessageSchema
>

export const DeleteClusterSubnetGroupMessageSchema = v.pipe(
  v.object({
    ClusterSubnetGroupName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the cluster subnet group name to be deleted.')),
    ]),
  }),
  v.description('<p/>'),
)

export type DeleteClusterSubnetGroupMessageSchema = v.InferOutput<
  typeof DeleteClusterSubnetGroupMessageSchema
>

export const DeleteEndpointAccessMessageSchema = v.object({
  EndpointName: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The Redshift-managed VPC endpoint to delete.')),
  ]),
})

export type DeleteEndpointAccessMessageSchema = v.InferOutput<
  typeof DeleteEndpointAccessMessageSchema
>

export const DeleteEventSubscriptionMessageSchema = v.pipe(
  v.object({
    SubscriptionName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the Amazon Redshift event notification subscription to be deleted.',
        ),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type DeleteEventSubscriptionMessageSchema = v.InferOutput<
  typeof DeleteEventSubscriptionMessageSchema
>

export const DeleteHsmClientCertificateMessageSchema = v.pipe(
  v.object({
    HsmClientCertificateIdentifier: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The identifier of the HSM client certificate to be deleted.')),
    ]),
  }),
  v.description('<p/>'),
)

export type DeleteHsmClientCertificateMessageSchema = v.InferOutput<
  typeof DeleteHsmClientCertificateMessageSchema
>

export const DeleteHsmConfigurationMessageSchema = v.pipe(
  v.object({
    HsmConfigurationIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the Amazon Redshift HSM configuration to be deleted.'),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type DeleteHsmConfigurationMessageSchema = v.InferOutput<
  typeof DeleteHsmConfigurationMessageSchema
>

export const DeleteScheduledActionMessageSchema = v.object({
  ScheduledActionName: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The name of the scheduled action to delete. ')),
  ]),
})

export type DeleteScheduledActionMessageSchema = v.InferOutput<
  typeof DeleteScheduledActionMessageSchema
>

export const DeleteSnapshotCopyGrantMessageSchema = v.pipe(
  v.object({
    SnapshotCopyGrantName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the snapshot copy grant to delete.')),
    ]),
  }),
  v.description('The result of the <code>DeleteSnapshotCopyGrant</code> action.'),
)

export type DeleteSnapshotCopyGrantMessageSchema = v.InferOutput<
  typeof DeleteSnapshotCopyGrantMessageSchema
>

export const DeleteSnapshotScheduleMessageSchema = v.object({
  ScheduleIdentifier: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('A unique identifier of the snapshot schedule to delete.')),
  ]),
})

export type DeleteSnapshotScheduleMessageSchema = v.InferOutput<
  typeof DeleteSnapshotScheduleMessageSchema
>

export const TagKeyListSchema = v.array(v.intersect([StringSchema, v.any()]))

export type TagKeyListSchema = v.InferOutput<typeof TagKeyListSchema>

export const DeleteTagsMessageSchema = v.pipe(
  v.object({
    ResourceName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) from which you want to remove the tag or tags. For example, <code>arn:aws:redshift:us-east-2:123456789:cluster:t1</code>. ',
        ),
      ),
    ]),
    TagKeys: v.intersect([
      TagKeyListSchema,
      v.pipe(v.any(), v.description('The tag key that you want to delete.')),
    ]),
  }),
  v.description('Contains the output from the <code>DeleteTags</code> action. '),
)

export type DeleteTagsMessageSchema = v.InferOutput<typeof DeleteTagsMessageSchema>

export const DeleteUsageLimitMessageSchema = v.object({
  UsageLimitId: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The identifier of the usage limit to delete.')),
  ]),
})

export type DeleteUsageLimitMessageSchema = v.InferOutput<typeof DeleteUsageLimitMessageSchema>

export const DescribeAccountAttributesMessageSchema = v.partial(
  v.object({
    AttributeNames: v.intersect([
      AttributeNameListSchema,
      v.pipe(v.any(), v.description('A list of attribute names.')),
    ]),
  }),
)

export type DescribeAccountAttributesMessageSchema = v.InferOutput<
  typeof DescribeAccountAttributesMessageSchema
>

export const DescribeAuthenticationProfilesMessageSchema = v.partial(
  v.object({
    AuthenticationProfileName: v.intersect([
      AuthenticationProfileNameStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the authentication profile to describe. If not specified then all authentication profiles owned by the account are listed.',
        ),
      ),
    ]),
  }),
)

export type DescribeAuthenticationProfilesMessageSchema = v.InferOutput<
  typeof DescribeAuthenticationProfilesMessageSchema
>

export const DescribeClusterDbRevisionsMessageSchema = v.partial(
  v.object({
    ClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for a cluster whose <code>ClusterDbRevisions</code> you are requesting. This parameter is case sensitive. All clusters defined for an account are returned by default.',
        ),
      ),
    ]),
    MaxRecords: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified MaxRecords value, a value is returned in the <code>marker</code> field of the response. You can retrieve the next set of response records by providing the returned <code>marker</code> value in the <code>marker</code> parameter and retrying the request. </p> <p>Default: 100</p> <p>Constraints: minimum 20, maximum 100.</p>',
        ),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An optional parameter that specifies the starting point for returning a set of response records. When the results of a <code>DescribeClusterDbRevisions</code> request exceed the value specified in <code>MaxRecords</code>, Amazon Redshift returns a value in the <code>marker</code> field of the response. You can retrieve the next set of response records by providing the returned <code>marker</code> value in the <code>marker</code> parameter and retrying the request. </p> <p>Constraints: You can specify either the <code>ClusterIdentifier</code> parameter, or the <code>marker</code> parameter, but not both.</p>',
        ),
      ),
    ]),
  }),
)

export type DescribeClusterDbRevisionsMessageSchema = v.InferOutput<
  typeof DescribeClusterDbRevisionsMessageSchema
>

export const TagValueListSchema = v.array(v.intersect([StringSchema, v.any()]))

export type TagValueListSchema = v.InferOutput<typeof TagValueListSchema>

export const DescribeClusterParameterGroupsMessageSchema = v.pipe(
  v.partial(
    v.object({
      ParameterGroupName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of a specific parameter group for which to return details. By default, details about all parameter groups and the default parameter group are returned.',
          ),
        ),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeClusterParameterGroups</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
          ),
        ),
      ]),
      TagKeys: v.intersect([
        TagKeyListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A tag key or keys for which you want to return all matching cluster parameter groups that are associated with the specified key or keys. For example, suppose that you have parameter groups that are tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with the parameter groups that have either or both of these tag keys associated with them.',
          ),
        ),
      ]),
      TagValues: v.intersect([
        TagValueListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A tag value or values for which you want to return all matching cluster parameter groups that are associated with the specified tag value or values. For example, suppose that you have parameter groups that are tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with the parameter groups that have either or both of these tag values associated with them.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeClusterParameterGroupsMessageSchema = v.InferOutput<
  typeof DescribeClusterParameterGroupsMessageSchema
>

export const DescribeClusterParametersMessageSchema = v.pipe(
  v.object({
    ParameterGroupName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The name of a cluster parameter group for which to return details.'),
      ),
    ]),
    Source: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The parameter types to return. Specify <code>user</code> to show parameters that are different form the default. Similarly, specify <code>engine-default</code> to show parameters that are the same as the default parameter group. </p> <p>Default: All parameter types returned.</p> <p>Valid Values: <code>user</code> | <code>engine-default</code> </p>',
          ),
        ),
      ]),
    ),
    MaxRecords: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
    ),
    Marker: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeClusterParameters</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type DescribeClusterParametersMessageSchema = v.InferOutput<
  typeof DescribeClusterParametersMessageSchema
>

export const DescribeClusterSecurityGroupsMessageSchema = v.pipe(
  v.partial(
    v.object({
      ClusterSecurityGroupName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of a cluster security group for which you are requesting details. You must specify either the <b>Marker</b> parameter or a <b>ClusterSecurityGroupName</b> parameter, but not both. </p> <p> Example: <code>securitygroup1</code> </p>',
          ),
        ),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeClusterSecurityGroups</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. </p> <p>Constraints: You must specify either the <b>ClusterSecurityGroupName</b> parameter or the <b>Marker</b> parameter, but not both. </p>',
          ),
        ),
      ]),
      TagKeys: v.intersect([
        TagKeyListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A tag key or keys for which you want to return all matching cluster security groups that are associated with the specified key or keys. For example, suppose that you have security groups that are tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with the security groups that have either or both of these tag keys associated with them.',
          ),
        ),
      ]),
      TagValues: v.intersect([
        TagValueListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A tag value or values for which you want to return all matching cluster security groups that are associated with the specified tag value or values. For example, suppose that you have security groups that are tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with the security groups that have either or both of these tag values associated with them.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeClusterSecurityGroupsMessageSchema = v.InferOutput<
  typeof DescribeClusterSecurityGroupsMessageSchema
>

export const SnapshotSortingEntityListSchema = v.array(
  v.intersect([SnapshotSortingEntitySchema, v.any()]),
)

export type SnapshotSortingEntityListSchema = v.InferOutput<typeof SnapshotSortingEntityListSchema>

export const DescribeClusterSnapshotsMessageSchema = v.pipe(
  v.partial(
    v.object({
      ClusterIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the cluster which generated the requested snapshots.'),
        ),
      ]),
      SnapshotIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The snapshot identifier of the snapshot about which to return information.',
          ),
        ),
      ]),
      SnapshotArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the snapshot associated with the message to describe cluster snapshots.',
          ),
        ),
      ]),
      SnapshotType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of snapshots for which you are requesting information. By default, snapshots of all types are returned.</p> <p>Valid Values: <code>automated</code> | <code>manual</code> </p>',
          ),
        ),
      ]),
      StartTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that requests only snapshots created at or after the specified time. The time value is specified in ISO 8601 format. For more information about ISO 8601, go to the <a href="http://en.wikipedia.org/wiki/ISO_8601">ISO8601 Wikipedia page.</a> </p> <p>Example: <code>2012-07-16T18:00:00Z</code> </p>',
          ),
        ),
      ]),
      EndTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A time value that requests only snapshots created at or before the specified time. The time value is specified in ISO 8601 format. For more information about ISO 8601, go to the <a href="http://en.wikipedia.org/wiki/ISO_8601">ISO8601 Wikipedia page.</a> </p> <p>Example: <code>2012-07-16T18:00:00Z</code> </p>',
          ),
        ),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 500.</p>',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeClusterSnapshots</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
          ),
        ),
      ]),
      OwnerAccount: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services account used to create or copy the snapshot. Use this field to filter the results to snapshots owned by a particular account. To describe snapshots you own, either specify your Amazon Web Services account, or do not specify the parameter.',
          ),
        ),
      ]),
      TagKeys: v.intersect([
        TagKeyListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A tag key or keys for which you want to return all matching cluster snapshots that are associated with the specified key or keys. For example, suppose that you have snapshots that are tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with the snapshots that have either or both of these tag keys associated with them.',
          ),
        ),
      ]),
      TagValues: v.intersect([
        TagValueListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A tag value or values for which you want to return all matching cluster snapshots that are associated with the specified tag value or values. For example, suppose that you have snapshots that are tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with the snapshots that have either or both of these tag values associated with them.',
          ),
        ),
      ]),
      ClusterExists: v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A value that indicates whether to return snapshots only for an existing cluster. You can perform table-level restore only by using a snapshot of an existing cluster, that is, a cluster that has not been deleted. Values for this parameter work as follows: </p> <ul> <li> <p>If <code>ClusterExists</code> is set to <code>true</code>, <code>ClusterIdentifier</code> is required.</p> </li> <li> <p>If <code>ClusterExists</code> is set to <code>false</code> and <code>ClusterIdentifier</code> isn't specified, all snapshots associated with deleted clusters (orphaned snapshots) are returned. </p> </li> <li> <p>If <code>ClusterExists</code> is set to <code>false</code> and <code>ClusterIdentifier</code> is specified for a deleted cluster, snapshots associated with that cluster are returned.</p> </li> <li> <p>If <code>ClusterExists</code> is set to <code>false</code> and <code>ClusterIdentifier</code> is specified for an existing cluster, no snapshots are returned. </p> </li> </ul>",
          ),
        ),
      ]),
      SortingEntities: v.intersect([
        SnapshotSortingEntityListSchema,
        v.pipe(v.any(), v.description('<p/>')),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeClusterSnapshotsMessageSchema = v.InferOutput<
  typeof DescribeClusterSnapshotsMessageSchema
>

export const DescribeClusterSubnetGroupsMessageSchema = v.pipe(
  v.partial(
    v.object({
      ClusterSubnetGroupName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The name of the cluster subnet group for which information is requested.'),
        ),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeClusterSubnetGroups</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
          ),
        ),
      ]),
      TagKeys: v.intersect([
        TagKeyListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A tag key or keys for which you want to return all matching cluster subnet groups that are associated with the specified key or keys. For example, suppose that you have subnet groups that are tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with the subnet groups that have either or both of these tag keys associated with them.',
          ),
        ),
      ]),
      TagValues: v.intersect([
        TagValueListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A tag value or values for which you want to return all matching cluster subnet groups that are associated with the specified tag value or values. For example, suppose that you have subnet groups that are tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with the subnet groups that have either or both of these tag values associated with them.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeClusterSubnetGroupsMessageSchema = v.InferOutput<
  typeof DescribeClusterSubnetGroupsMessageSchema
>

export const DescribeClusterTracksMessageSchema = v.partial(
  v.object({
    MaintenanceTrackName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the maintenance track. ')),
    ]),
    MaxRecords: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description('An integer value for the maximum number of maintenance tracks to return.'),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional parameter that specifies the starting point to return a set of response records. When the results of a <code>DescribeClusterTracks</code> request exceed the value specified in <code>MaxRecords</code>, Amazon Redshift returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        ),
      ),
    ]),
  }),
)

export type DescribeClusterTracksMessageSchema = v.InferOutput<
  typeof DescribeClusterTracksMessageSchema
>

export const DescribeClusterVersionsMessageSchema = v.pipe(
  v.partial(
    v.object({
      ClusterVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The specific cluster version to return.</p> <p>Example: <code>1.0</code> </p>',
          ),
        ),
      ]),
      ClusterParameterGroupFamily: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of a specific cluster parameter group family to return details for.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 alphanumeric characters</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul>',
          ),
        ),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeClusterVersions</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeClusterVersionsMessageSchema = v.InferOutput<
  typeof DescribeClusterVersionsMessageSchema
>

export const DescribeClustersMessageSchema = v.pipe(
  v.partial(
    v.object({
      ClusterIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The unique identifier of a cluster whose properties you are requesting. This parameter is case sensitive.</p> <p>The default is that all clusters defined for an account are returned.</p>',
          ),
        ),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeClusters</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. </p> <p>Constraints: You can specify either the <b>ClusterIdentifier</b> parameter or the <b>Marker</b> parameter, but not both. </p>',
          ),
        ),
      ]),
      TagKeys: v.intersect([
        TagKeyListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A tag key or keys for which you want to return all matching clusters that are associated with the specified key or keys. For example, suppose that you have clusters that are tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with the clusters that have either or both of these tag keys associated with them.',
          ),
        ),
      ]),
      TagValues: v.intersect([
        TagValueListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A tag value or values for which you want to return all matching clusters that are associated with the specified tag value or values. For example, suppose that you have clusters that are tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with the clusters that have either or both of these tag values associated with them.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeClustersMessageSchema = v.InferOutput<typeof DescribeClustersMessageSchema>

export const DescribeDataSharesForConsumerMessageSchema = v.partial(
  v.object({
    ConsumerArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the consumer that returns in the list of datashares.',
        ),
      ),
    ]),
    Status: v.intersect([
      DataShareStatusForConsumerSchema,
      v.pipe(
        v.any(),
        v.description(
          'An identifier giving the status of a datashare in the consumer cluster. If this field is specified, Amazon Redshift returns the list of datashares that have the specified status.',
        ),
      ),
    ]),
    MaxRecords: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. ',
        ),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeDataSharesForConsumer</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        ),
      ),
    ]),
  }),
)

export type DescribeDataSharesForConsumerMessageSchema = v.InferOutput<
  typeof DescribeDataSharesForConsumerMessageSchema
>

export const DescribeDataSharesForProducerMessageSchema = v.partial(
  v.object({
    ProducerArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the producer that returns in the list of datashares.',
        ),
      ),
    ]),
    Status: v.intersect([
      DataShareStatusForProducerSchema,
      v.pipe(
        v.any(),
        v.description(
          'An identifier giving the status of a datashare in the producer. If this field is specified, Amazon Redshift returns the list of datashares that have the specified status.',
        ),
      ),
    ]),
    MaxRecords: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. ',
        ),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeDataSharesForProducer</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        ),
      ),
    ]),
  }),
)

export type DescribeDataSharesForProducerMessageSchema = v.InferOutput<
  typeof DescribeDataSharesForProducerMessageSchema
>

export const DescribeDataSharesMessageSchema = v.partial(
  v.object({
    DataShareArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The identifier of the datashare to describe details of.')),
    ]),
    MaxRecords: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. ',
        ),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeDataShares</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        ),
      ),
    ]),
  }),
)

export type DescribeDataSharesMessageSchema = v.InferOutput<typeof DescribeDataSharesMessageSchema>

export const DescribeDefaultClusterParametersMessageSchema = v.pipe(
  v.object({
    ParameterGroupFamily: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the cluster parameter group family.')),
    ]),
    MaxRecords: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
    ),
    Marker: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeDefaultClusterParameters</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type DescribeDefaultClusterParametersMessageSchema = v.InferOutput<
  typeof DescribeDefaultClusterParametersMessageSchema
>

export const DescribeEndpointAccessMessageSchema = v.partial(
  v.object({
    ClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The cluster identifier associated with the described endpoint.'),
      ),
    ]),
    ResourceOwner: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Web Services account ID of the owner of the cluster.'),
      ),
    ]),
    EndpointName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the endpoint to be described.')),
    ]),
    VpcId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The virtual private cloud (VPC) identifier with access to the cluster.'),
      ),
    ]),
    MaxRecords: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a <code>Marker</code> is included in the response so that the remaining results can be retrieved.',
        ),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional pagination token provided by a previous <code>DescribeEndpointAccess</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by the <code>MaxRecords</code> parameter.',
        ),
      ),
    ]),
  }),
)

export type DescribeEndpointAccessMessageSchema = v.InferOutput<
  typeof DescribeEndpointAccessMessageSchema
>

export const DescribeEndpointAuthorizationMessageSchema = v.partial(
  v.object({
    ClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The cluster identifier of the cluster to access.')),
    ]),
    Account: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account ID of either the cluster owner (grantor) or grantee. If <code>Grantee</code> parameter is true, then the <code>Account</code> value is of the grantor.',
        ),
      ),
    ]),
    Grantee: v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          "Indicates whether to check authorization from a grantor or grantee point of view. If true, Amazon Redshift returns endpoint authorizations that you've been granted. If false (default), checks authorization from a grantor point of view.",
        ),
      ),
    ]),
    MaxRecords: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a <code>Marker</code> is included in the response so that the remaining results can be retrieved.',
        ),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional pagination token provided by a previous <code>DescribeEndpointAuthorization</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by the <code>MaxRecords</code> parameter.',
        ),
      ),
    ]),
  }),
)

export type DescribeEndpointAuthorizationMessageSchema = v.InferOutput<
  typeof DescribeEndpointAuthorizationMessageSchema
>

export const DescribeEventCategoriesMessageSchema = v.pipe(
  v.partial(
    v.object({
      SourceType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The source type, such as cluster or parameter group, to which the described event categories apply.</p> <p>Valid values: cluster, cluster-snapshot, cluster-parameter-group, cluster-security-group, and scheduled-action.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeEventCategoriesMessageSchema = v.InferOutput<
  typeof DescribeEventCategoriesMessageSchema
>

export const DescribeEventSubscriptionsMessageSchema = v.pipe(
  v.partial(
    v.object({
      SubscriptionName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the Amazon Redshift event notification subscription to be described.',
          ),
        ),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a DescribeEventSubscriptions request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
          ),
        ),
      ]),
      TagKeys: v.intersect([
        TagKeyListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A tag key or keys for which you want to return all matching event notification subscriptions that are associated with the specified key or keys. For example, suppose that you have subscriptions that are tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with the subscriptions that have either or both of these tag keys associated with them.',
          ),
        ),
      ]),
      TagValues: v.intersect([
        TagValueListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A tag value or values for which you want to return all matching event notification subscriptions that are associated with the specified tag value or values. For example, suppose that you have subscriptions that are tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with the subscriptions that have either or both of these tag values associated with them.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeEventSubscriptionsMessageSchema = v.InferOutput<
  typeof DescribeEventSubscriptionsMessageSchema
>

export const DescribeEventsMessageSchema = v.pipe(
  v.partial(
    v.object({
      SourceIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The identifier of the event source for which events will be returned. If this parameter is not specified, then all sources are included in the response.</p> <p>Constraints:</p> <p>If <i>SourceIdentifier</i> is supplied, <i>SourceType</i> must also be provided.</p> <ul> <li> <p>Specify a cluster identifier when <i>SourceType</i> is <code>cluster</code>.</p> </li> <li> <p>Specify a cluster security group name when <i>SourceType</i> is <code>cluster-security-group</code>.</p> </li> <li> <p>Specify a cluster parameter group name when <i>SourceType</i> is <code>cluster-parameter-group</code>.</p> </li> <li> <p>Specify a cluster snapshot identifier when <i>SourceType</i> is <code>cluster-snapshot</code>.</p> </li> </ul>',
          ),
        ),
      ]),
      SourceType: v.intersect([
        SourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The event source to retrieve events for. If no value is specified, all events are returned.</p> <p>Constraints:</p> <p>If <i>SourceType</i> is supplied, <i>SourceIdentifier</i> must also be provided.</p> <ul> <li> <p>Specify <code>cluster</code> when <i>SourceIdentifier</i> is a cluster identifier.</p> </li> <li> <p>Specify <code>cluster-security-group</code> when <i>SourceIdentifier</i> is a cluster security group name.</p> </li> <li> <p>Specify <code>cluster-parameter-group</code> when <i>SourceIdentifier</i> is a cluster parameter group name.</p> </li> <li> <p>Specify <code>cluster-snapshot</code> when <i>SourceIdentifier</i> is a cluster snapshot identifier.</p> </li> </ul>',
          ),
        ),
      ]),
      StartTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The beginning of the time interval to retrieve events for, specified in ISO 8601 format. For more information about ISO 8601, go to the <a href="http://en.wikipedia.org/wiki/ISO_8601">ISO8601 Wikipedia page.</a> </p> <p>Example: <code>2009-07-08T18:00Z</code> </p>',
          ),
        ),
      ]),
      EndTime: v.intersect([
        TStampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The end of the time interval for which to retrieve events, specified in ISO 8601 format. For more information about ISO 8601, go to the <a href="http://en.wikipedia.org/wiki/ISO_8601">ISO8601 Wikipedia page.</a> </p> <p>Example: <code>2009-07-08T18:00Z</code> </p>',
          ),
        ),
      ]),
      Duration: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of minutes prior to the time of the request for which to retrieve events. For example, if the request is sent at 18:00 and you specify a duration of 60, then only events which have occurred after 17:00 will be returned.</p> <p>Default: <code>60</code> </p>',
          ),
        ),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeEvents</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeEventsMessageSchema = v.InferOutput<typeof DescribeEventsMessageSchema>

export const DescribeHsmClientCertificatesMessageSchema = v.pipe(
  v.partial(
    v.object({
      HsmClientCertificateIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of a specific HSM client certificate for which you want information. If no identifier is specified, information is returned for all HSM client certificates owned by your Amazon Web Services account.',
          ),
        ),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeHsmClientCertificates</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
          ),
        ),
      ]),
      TagKeys: v.intersect([
        TagKeyListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A tag key or keys for which you want to return all matching HSM client certificates that are associated with the specified key or keys. For example, suppose that you have HSM client certificates that are tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with the HSM client certificates that have either or both of these tag keys associated with them.',
          ),
        ),
      ]),
      TagValues: v.intersect([
        TagValueListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A tag value or values for which you want to return all matching HSM client certificates that are associated with the specified tag value or values. For example, suppose that you have HSM client certificates that are tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with the HSM client certificates that have either or both of these tag values associated with them.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeHsmClientCertificatesMessageSchema = v.InferOutput<
  typeof DescribeHsmClientCertificatesMessageSchema
>

export const DescribeHsmConfigurationsMessageSchema = v.pipe(
  v.partial(
    v.object({
      HsmConfigurationIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of a specific Amazon Redshift HSM configuration to be described. If no identifier is specified, information is returned for all HSM configurations owned by your Amazon Web Services account.',
          ),
        ),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeHsmConfigurations</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
          ),
        ),
      ]),
      TagKeys: v.intersect([
        TagKeyListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A tag key or keys for which you want to return all matching HSM configurations that are associated with the specified key or keys. For example, suppose that you have HSM configurations that are tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with the HSM configurations that have either or both of these tag keys associated with them.',
          ),
        ),
      ]),
      TagValues: v.intersect([
        TagValueListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A tag value or values for which you want to return all matching HSM configurations that are associated with the specified tag value or values. For example, suppose that you have HSM configurations that are tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with the HSM configurations that have either or both of these tag values associated with them.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeHsmConfigurationsMessageSchema = v.InferOutput<
  typeof DescribeHsmConfigurationsMessageSchema
>

export const DescribeLoggingStatusMessageSchema = v.pipe(
  v.object({
    ClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identifier of the cluster from which to get the logging status.</p> <p>Example: <code>examplecluster</code> </p>',
        ),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type DescribeLoggingStatusMessageSchema = v.InferOutput<
  typeof DescribeLoggingStatusMessageSchema
>

export const NodeConfigurationOptionsFilterListSchema = v.array(
  v.intersect([NodeConfigurationOptionsFilterSchema, v.any()]),
)

export type NodeConfigurationOptionsFilterListSchema = v.InferOutput<
  typeof NodeConfigurationOptionsFilterListSchema
>

export const DescribeNodeConfigurationOptionsMessageSchema = v.object({
  ActionType: v.intersect([
    ActionTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The action type to evaluate for possible node configurations. Specify "restore-cluster" to get configuration combinations based on an existing snapshot. Specify "recommend-node-config" to get configuration recommendations based on an existing cluster or snapshot. Specify "resize-cluster" to get configuration combinations for elastic resize based on an existing cluster. ',
      ),
    ),
  ]),
  ClusterIdentifier: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the cluster to evaluate for possible node configurations.',
        ),
      ),
    ]),
  ),
  SnapshotIdentifier: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the snapshot to evaluate for possible node configurations.',
        ),
      ),
    ]),
  ),
  SnapshotArn: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the snapshot associated with the message to describe node configuration.',
        ),
      ),
    ]),
  ),
  OwnerAccount: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services account used to create or copy the snapshot. Required if you are restoring a snapshot you do not own, optional if you own the snapshot.',
        ),
      ),
    ]),
  ),
  Filters: v.optional(
    v.intersect([
      NodeConfigurationOptionsFilterListSchema,
      v.pipe(
        v.any(),
        v.description('A set of name, operator, and value items to filter the results.'),
      ),
    ]),
  ),
  Marker: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeNodeConfigurationOptions</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        ),
      ),
    ]),
  ),
  MaxRecords: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>500</code> </p> <p>Constraints: minimum 100, maximum 500.</p>',
        ),
      ),
    ]),
  ),
})

export type DescribeNodeConfigurationOptionsMessageSchema = v.InferOutput<
  typeof DescribeNodeConfigurationOptionsMessageSchema
>

export const DescribeOrderableClusterOptionsMessageSchema = v.pipe(
  v.partial(
    v.object({
      ClusterVersion: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The version filter value. Specify this parameter to show only the available offerings matching the specified version.</p> <p>Default: All versions.</p> <p>Constraints: Must be one of the version returned from <a>DescribeClusterVersions</a>.</p>',
          ),
        ),
      ]),
      NodeType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The node type filter value. Specify this parameter to show only the available offerings matching the specified node type.',
          ),
        ),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeOrderableClusterOptions</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeOrderableClusterOptionsMessageSchema = v.InferOutput<
  typeof DescribeOrderableClusterOptionsMessageSchema
>

export const PartnerIntegrationAccountIdSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9]+$/),
  v.codePoints(12),
)

export type PartnerIntegrationAccountIdSchema = v.InferOutput<
  typeof PartnerIntegrationAccountIdSchema
>

export const PartnerIntegrationClusterIdentifierSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9\-]+$/),
  v.maxCodePoints(63),
)

export type PartnerIntegrationClusterIdentifierSchema = v.InferOutput<
  typeof PartnerIntegrationClusterIdentifierSchema
>

export const DescribePartnersInputMessageSchema = v.object({
  AccountId: v.intersect([
    PartnerIntegrationAccountIdSchema,
    v.pipe(v.any(), v.description('The Amazon Web Services account ID that owns the cluster.')),
  ]),
  ClusterIdentifier: v.intersect([
    PartnerIntegrationClusterIdentifierSchema,
    v.pipe(
      v.any(),
      v.description(
        'The cluster identifier of the cluster whose partner integration is being described.',
      ),
    ),
  ]),
  DatabaseName: v.optional(
    v.intersect([
      PartnerIntegrationDatabaseNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the database whose partner integration is being described. If database name is not specified, then all databases in the cluster are described.',
        ),
      ),
    ]),
  ),
  PartnerName: v.optional(
    v.intersect([
      PartnerIntegrationPartnerNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the partner that is being described. If partner name is not specified, then all partner integrations are described.',
        ),
      ),
    ]),
  ),
})

export type DescribePartnersInputMessageSchema = v.InferOutput<
  typeof DescribePartnersInputMessageSchema
>

export const DescribeReservedNodeExchangeStatusInputMessageSchema = v.partial(
  v.object({
    ReservedNodeId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the source reserved node in a reserved-node exchange request.',
        ),
      ),
    ]),
    ReservedNodeExchangeRequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The identifier of the reserved-node exchange request.')),
    ]),
    MaxRecords: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>Marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value.',
        ),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional pagination token provided by a previous <code>DescribeReservedNodeExchangeStatus</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by the <code>MaxRecords</code> parameter. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request.',
        ),
      ),
    ]),
  }),
)

export type DescribeReservedNodeExchangeStatusInputMessageSchema = v.InferOutput<
  typeof DescribeReservedNodeExchangeStatusInputMessageSchema
>

export const DescribeReservedNodeOfferingsMessageSchema = v.pipe(
  v.partial(
    v.object({
      ReservedNodeOfferingId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique identifier for the offering.')),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeReservedNodeOfferings</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeReservedNodeOfferingsMessageSchema = v.InferOutput<
  typeof DescribeReservedNodeOfferingsMessageSchema
>

export const DescribeReservedNodesMessageSchema = v.pipe(
  v.partial(
    v.object({
      ReservedNodeId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Identifier for the node reservation.')),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeReservedNodes</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeReservedNodesMessageSchema = v.InferOutput<
  typeof DescribeReservedNodesMessageSchema
>

export const DescribeResizeMessageSchema = v.pipe(
  v.object({
    ClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unique identifier of a cluster whose resize progress you are requesting. This parameter is case-sensitive.</p> <p>By default, resize operations for all clusters defined for an Amazon Web Services account are returned.</p>',
        ),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type DescribeResizeMessageSchema = v.InferOutput<typeof DescribeResizeMessageSchema>

export const ScheduledActionTypeValuesSchema = v.picklist([
  'ResizeCluster',
  'PauseCluster',
  'ResumeCluster',
])

export type ScheduledActionTypeValuesSchema = v.InferOutput<typeof ScheduledActionTypeValuesSchema>

export const ScheduledActionFilterListSchema = v.array(
  v.intersect([ScheduledActionFilterSchema, v.any()]),
)

export type ScheduledActionFilterListSchema = v.InferOutput<typeof ScheduledActionFilterListSchema>

export const DescribeScheduledActionsMessageSchema = v.partial(
  v.object({
    ScheduledActionName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the scheduled action to retrieve. ')),
    ]),
    TargetActionType: v.intersect([
      ScheduledActionTypeValuesSchema,
      v.pipe(v.any(), v.description('The type of the scheduled actions to retrieve. ')),
    ]),
    StartTime: v.intersect([
      TStampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The start time in UTC of the scheduled actions to retrieve. Only active scheduled actions that have invocations after this time are retrieved.',
        ),
      ),
    ]),
    EndTime: v.intersect([
      TStampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The end time in UTC of the scheduled action to retrieve. Only active scheduled actions that have invocations before this time are retrieved.',
        ),
      ),
    ]),
    Active: v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'If true, retrieve only active scheduled actions. If false, retrieve only disabled scheduled actions. ',
        ),
      ),
    ]),
    Filters: v.intersect([
      ScheduledActionFilterListSchema,
      v.pipe(v.any(), v.description('List of scheduled action filters. ')),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeScheduledActions</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        ),
      ),
    ]),
    MaxRecords: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
        ),
      ),
    ]),
  }),
)

export type DescribeScheduledActionsMessageSchema = v.InferOutput<
  typeof DescribeScheduledActionsMessageSchema
>

export const DescribeSnapshotCopyGrantsMessageSchema = v.pipe(
  v.partial(
    v.object({
      SnapshotCopyGrantName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the snapshot copy grant.')),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An optional parameter that specifies the starting point to return a set of response records. When the results of a <code>DescribeSnapshotCopyGrant</code> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. </p> <p>Constraints: You can specify either the <b>SnapshotCopyGrantName</b> parameter or the <b>Marker</b> parameter, but not both. </p>',
          ),
        ),
      ]),
      TagKeys: v.intersect([
        TagKeyListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A tag key or keys for which you want to return all matching resources that are associated with the specified key or keys. For example, suppose that you have resources tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with all resources that have either or both of these tag keys associated with them.',
          ),
        ),
      ]),
      TagValues: v.intersect([
        TagValueListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A tag value or values for which you want to return all matching resources that are associated with the specified value or values. For example, suppose that you have resources tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with all resources that have either or both of these tag values associated with them.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The result of the <code>DescribeSnapshotCopyGrants</code> action.'),
)

export type DescribeSnapshotCopyGrantsMessageSchema = v.InferOutput<
  typeof DescribeSnapshotCopyGrantsMessageSchema
>

export const DescribeSnapshotSchedulesMessageSchema = v.partial(
  v.object({
    ClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier for the cluster whose snapshot schedules you want to view.',
        ),
      ),
    ]),
    ScheduleIdentifier: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('A unique identifier for a snapshot schedule.')),
    ]),
    TagKeys: v.intersect([
      TagKeyListSchema,
      v.pipe(v.any(), v.description('The key value for a snapshot schedule tag.')),
    ]),
    TagValues: v.intersect([
      TagValueListSchema,
      v.pipe(
        v.any(),
        v.description('The value corresponding to the key of the snapshot schedule tag.'),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>marker</code> parameter and retrying the command. If the <code>marker</code> field is empty, all response records have been retrieved for the request.',
        ),
      ),
    ]),
    MaxRecords: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number or response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned <code>marker</code> value.',
        ),
      ),
    ]),
  }),
)

export type DescribeSnapshotSchedulesMessageSchema = v.InferOutput<
  typeof DescribeSnapshotSchedulesMessageSchema
>

export const DescribeTableRestoreStatusMessageSchema = v.pipe(
  v.partial(
    v.object({
      ClusterIdentifier: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Redshift cluster that the table is being restored to.'),
        ),
      ]),
      TableRestoreRequestId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The identifier of the table restore request to return status for. If you don't specify a <code>TableRestoreRequestId</code> value, then <code>DescribeTableRestoreStatus</code> returns the status of all in-progress table restore requests.",
          ),
        ),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of records to include in the response. If more records exist than the specified <code>MaxRecords</code> value, a pagination token called a marker is included in the response so that the remaining results can be retrieved.',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional pagination token provided by a previous <code>DescribeTableRestoreStatus</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by the <code>MaxRecords</code> parameter.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeTableRestoreStatusMessageSchema = v.InferOutput<
  typeof DescribeTableRestoreStatusMessageSchema
>

export const DescribeTagsMessageSchema = v.pipe(
  v.partial(
    v.object({
      ResourceName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) for which you want to describe the tag or tags. For example, <code>arn:aws:redshift:us-east-2:123456789:cluster:t1</code>. ',
          ),
        ),
      ]),
      ResourceType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of resource with which you want to view tags. Valid resource types are: </p> <ul> <li> <p>Cluster</p> </li> <li> <p>CIDR/IP</p> </li> <li> <p>EC2 security group</p> </li> <li> <p>Snapshot</p> </li> <li> <p>Cluster security group</p> </li> <li> <p>Subnet group</p> </li> <li> <p>HSM connection</p> </li> <li> <p>HSM certificate</p> </li> <li> <p>Parameter group</p> </li> <li> <p>Snapshot copy grant</p> </li> </ul> <p>For more information about Amazon Redshift resource types and constructing ARNs, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/redshift-iam-access-control-overview.html#redshift-iam-access-control-specify-actions">Specifying Policy Elements: Actions, Effects, Resources, and Principals</a> in the Amazon Redshift Cluster Management Guide. </p>',
          ),
        ),
      ]),
      MaxRecords: v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number or response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned <code>marker</code> value. ',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates the starting point for the next set of response records in a subsequent request. If a value is returned in a response, you can retrieve the next set of records by providing this returned marker value in the <code>marker</code> parameter and retrying the command. If the <code>marker</code> field is empty, all response records have been retrieved for the request. ',
          ),
        ),
      ]),
      TagKeys: v.intersect([
        TagKeyListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A tag key or keys for which you want to return all matching resources that are associated with the specified key or keys. For example, suppose that you have resources tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with all resources that have either or both of these tag keys associated with them.',
          ),
        ),
      ]),
      TagValues: v.intersect([
        TagValueListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A tag value or values for which you want to return all matching resources that are associated with the specified value or values. For example, suppose that you have resources tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with all resources that have either or both of these tag values associated with them.',
          ),
        ),
      ]),
    }),
  ),
  v.description('<p/>'),
)

export type DescribeTagsMessageSchema = v.InferOutput<typeof DescribeTagsMessageSchema>

export const DescribeUsageLimitsMessageSchema = v.partial(
  v.object({
    UsageLimitId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The identifier of the usage limit to describe.')),
    ]),
    ClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the cluster for which you want to describe usage limits.'),
      ),
    ]),
    FeatureType: v.intersect([
      UsageLimitFeatureTypeSchema,
      v.pipe(
        v.any(),
        v.description('The feature type for which you want to describe usage limits.'),
      ),
    ]),
    MaxRecords: v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value. </p> <p>Default: <code>100</code> </p> <p>Constraints: minimum 20, maximum 100.</p>',
        ),
      ),
    ]),
    Marker: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional parameter that specifies the starting point to return a set of response records. When the results of a <a>DescribeUsageLimits</a> request exceed the value specified in <code>MaxRecords</code>, Amazon Web Services returns a value in the <code>Marker</code> field of the response. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request. ',
        ),
      ),
    ]),
    TagKeys: v.intersect([
      TagKeyListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A tag key or keys for which you want to return all matching usage limit objects that are associated with the specified key or keys. For example, suppose that you have parameter groups that are tagged with keys called <code>owner</code> and <code>environment</code>. If you specify both of these tag keys in the request, Amazon Redshift returns a response with the usage limit objects have either or both of these tag keys associated with them.',
        ),
      ),
    ]),
    TagValues: v.intersect([
      TagValueListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A tag value or values for which you want to return all matching usage limit objects that are associated with the specified tag value or values. For example, suppose that you have parameter groups that are tagged with values called <code>admin</code> and <code>test</code>. If you specify both of these tag values in the request, Amazon Redshift returns a response with the usage limit objects that have either or both of these tag values associated with them.',
        ),
      ),
    ]),
  }),
)

export type DescribeUsageLimitsMessageSchema = v.InferOutput<
  typeof DescribeUsageLimitsMessageSchema
>

export const DisableLoggingMessageSchema = v.pipe(
  v.object({
    ClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identifier of the cluster on which logging is to be stopped.</p> <p>Example: <code>examplecluster</code> </p>',
        ),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type DisableLoggingMessageSchema = v.InferOutput<typeof DisableLoggingMessageSchema>

export const DisableSnapshotCopyMessageSchema = v.pipe(
  v.object({
    ClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unique identifier of the source cluster that you want to disable copying of snapshots to a destination region.</p> <p>Constraints: Must be the valid name of an existing cluster that has cross-region snapshot copy enabled.</p>',
        ),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type DisableSnapshotCopyMessageSchema = v.InferOutput<
  typeof DisableSnapshotCopyMessageSchema
>

export const DisassociateDataShareConsumerMessageSchema = v.object({
  DataShareArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the datashare to remove association for. '),
    ),
  ]),
  DisassociateEntireAccount: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'A value that specifies whether association for the datashare is removed from the entire account.',
        ),
      ),
    ]),
  ),
  ConsumerArn: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the consumer that association for the datashare is removed from.',
        ),
      ),
    ]),
  ),
  ConsumerRegion: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'From a datashare consumer account, removes association of a datashare from all the existing and future namespaces in the specified Amazon Web Services Region.',
        ),
      ),
    ]),
  ),
})

export type DisassociateDataShareConsumerMessageSchema = v.InferOutput<
  typeof DisassociateDataShareConsumerMessageSchema
>

export const EnableLoggingMessageSchema = v.pipe(
  v.object({
    ClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identifier of the cluster on which logging is to be started.</p> <p>Example: <code>examplecluster</code> </p>',
        ),
      ),
    ]),
    BucketName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of an existing S3 bucket where the log files are to be stored.</p> <p>Constraints:</p> <ul> <li> <p>Must be in the same region as the cluster</p> </li> <li> <p>The cluster must have read bucket and put object permissions</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    S3KeyPrefix: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The prefix applied to the log file names.</p> <p>Constraints:</p> <ul> <li> <p>Cannot exceed 512 characters</p> </li> <li> <p>Cannot contain spaces( ), double quotes ("), single quotes (\'), a backslash (\\), or control characters. The hexadecimal codes for invalid characters are: </p> <ul> <li> <p>x00 to x20</p> </li> <li> <p>x22</p> </li> <li> <p>x27</p> </li> <li> <p>x5c</p> </li> <li> <p>x7f or larger</p> </li> </ul> </li> </ul>',
          ),
        ),
      ]),
    ),
    LogDestinationType: v.optional(
      v.intersect([
        LogDestinationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The log destination type. An enum with possible values of <code>s3</code> and <code>cloudwatch</code>.',
          ),
        ),
      ]),
    ),
    LogExports: v.optional(
      v.intersect([
        LogTypeListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The collection of exported log types. Possible values are <code>connectionlog</code>, <code>useractivitylog</code>, and <code>userlog</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type EnableLoggingMessageSchema = v.InferOutput<typeof EnableLoggingMessageSchema>

export const EnableSnapshotCopyMessageSchema = v.pipe(
  v.object({
    ClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unique identifier of the source cluster to copy snapshots from.</p> <p>Constraints: Must be the valid name of an existing cluster that does not already have cross-region snapshot copy enabled.</p>',
        ),
      ),
    ]),
    DestinationRegion: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The destination Amazon Web Services Region that you want to copy snapshots to.</p> <p>Constraints: Must be the name of a valid Amazon Web Services Region. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/rande.html#redshift_region">Regions and Endpoints</a> in the Amazon Web Services General Reference. </p>',
        ),
      ),
    ]),
    RetentionPeriod: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of days to retain automated snapshots in the destination region after they are copied from the source region.</p> <p>Default: 7.</p> <p>Constraints: Must be at least 1 and no more than 35.</p>',
          ),
        ),
      ]),
    ),
    SnapshotCopyGrantName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the snapshot copy grant to use when snapshots of an Amazon Web Services KMS-encrypted cluster are copied to the destination region.',
          ),
        ),
      ]),
    ),
    ManualSnapshotRetentionPeriod: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of days to retain newly copied snapshots in the destination Amazon Web Services Region after they are copied from the source Amazon Web Services Region. If the value is -1, the manual snapshot is retained indefinitely. </p> <p>The value must be either -1 or an integer between 1 and 3,653.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type EnableSnapshotCopyMessageSchema = v.InferOutput<typeof EnableSnapshotCopyMessageSchema>

export const GetClusterCredentialsMessageSchema = v.pipe(
  v.object({
    DbUser: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of a database user. If a user name matching <code>DbUser</code> exists in the database, the temporary user credentials have the same permissions as the existing user. If <code>DbUser</code> doesn\'t exist in the database and <code>Autocreate</code> is <code>True</code>, a new user is created using the value for <code>DbUser</code> with PUBLIC permissions. If a database user matching the value for <code>DbUser</code> doesn\'t exist and <code>Autocreate</code> is <code>False</code>, then the command succeeds but the connection attempt will fail because the user doesn\'t exist in the database.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/redshift/latest/dg/r_CREATE_USER.html">CREATE USER</a> in the Amazon Redshift Database Developer Guide. </p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 64 alphanumeric characters or hyphens. The user name can\'t be <code>PUBLIC</code>.</p> </li> <li> <p>Must contain uppercase or lowercase letters, numbers, underscore, plus sign, period (dot), at symbol (@), or hyphen.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Must not contain a colon ( : ) or slash ( / ). </p> </li> <li> <p>Cannot be a reserved word. A list of reserved words can be found in <a href="http://docs.aws.amazon.com/redshift/latest/dg/r_pg_keywords.html">Reserved Words</a> in the Amazon Redshift Database Developer Guide.</p> </li> </ul>',
        ),
      ),
    ]),
    DbName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of a database that <code>DbUser</code> is authorized to log on to. If <code>DbName</code> is not specified, <code>DbUser</code> can log on to any existing database.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 64 alphanumeric characters or hyphens</p> </li> <li> <p>Must contain uppercase or lowercase letters, numbers, underscore, plus sign, period (dot), at symbol (@), or hyphen.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Must not contain a colon ( : ) or slash ( / ). </p> </li> <li> <p>Cannot be a reserved word. A list of reserved words can be found in <a href="http://docs.aws.amazon.com/redshift/latest/dg/r_pg_keywords.html">Reserved Words</a> in the Amazon Redshift Database Developer Guide.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    ClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of the cluster that contains the database for which you are requesting credentials. This parameter is case sensitive.',
        ),
      ),
    ]),
    DurationSeconds: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of seconds until the returned temporary password expires.</p> <p>Constraint: minimum 900, maximum 3600.</p> <p>Default: 900</p>',
          ),
        ),
      ]),
    ),
    AutoCreate: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Create a database user with the name specified for the user named in <code>DbUser</code> if one does not exist.',
          ),
        ),
      ]),
    ),
    DbGroups: v.optional(
      v.intersect([
        DbGroupListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of the names of existing database groups that the user named in <code>DbUser</code> will join for the current session, in addition to any group memberships for an existing user. If not specified, a new user is added only to PUBLIC.</p> <p>Database group name constraints</p> <ul> <li> <p>Must be 1 to 64 alphanumeric characters or hyphens</p> </li> <li> <p>Must contain only lowercase letters, numbers, underscore, plus sign, period (dot), at symbol (@), or hyphen.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Must not contain a colon ( : ) or slash ( / ). </p> </li> <li> <p>Cannot be a reserved word. A list of reserved words can be found in <a href="http://docs.aws.amazon.com/redshift/latest/dg/r_pg_keywords.html">Reserved Words</a> in the Amazon Redshift Database Developer Guide.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.description('The request parameters to get cluster credentials.'),
)

export type GetClusterCredentialsMessageSchema = v.InferOutput<
  typeof GetClusterCredentialsMessageSchema
>

export const GetClusterCredentialsWithIAMMessageSchema = v.object({
  DbName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the database for which you are requesting credentials. If the database name is specified, the IAM policy must allow access to the resource <code>dbname</code> for the specified database name. If the database name is not specified, access to all databases is allowed.',
        ),
      ),
    ]),
  ),
  ClusterIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The unique identifier of the cluster that contains the database for which you are requesting credentials. ',
      ),
    ),
  ]),
  DurationSeconds: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The number of seconds until the returned temporary password expires.</p> <p>Range: 900-3600. Default: 900.</p>',
        ),
      ),
    ]),
  ),
})

export type GetClusterCredentialsWithIAMMessageSchema = v.InferOutput<
  typeof GetClusterCredentialsWithIAMMessageSchema
>

export const ReservedNodeExchangeActionTypeSchema = v.picklist([
  'restore-cluster',
  'resize-cluster',
])

export type ReservedNodeExchangeActionTypeSchema = v.InferOutput<
  typeof ReservedNodeExchangeActionTypeSchema
>

export const GetReservedNodeExchangeConfigurationOptionsInputMessageSchema = v.object({
  ActionType: v.intersect([
    ReservedNodeExchangeActionTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The action type of the reserved-node configuration. The action type can be an exchange initiated from either a snapshot or a resize.',
      ),
    ),
  ]),
  ClusterIdentifier: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier for the cluster that is the source for a reserved-node exchange.',
        ),
      ),
    ]),
  ),
  SnapshotIdentifier: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier for the snapshot that is the source for the reserved-node exchange.',
        ),
      ),
    ]),
  ),
  MaxRecords: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of response records to return in each call. If the number of remaining response records exceeds the specified <code>MaxRecords</code> value, a value is returned in a <code>Marker</code> field of the response. You can retrieve the next set of records by retrying the command with the returned marker value.',
        ),
      ),
    ]),
  ),
  Marker: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An optional pagination token provided by a previous <code>GetReservedNodeExchangeConfigurationOptions</code> request. If this parameter is specified, the response includes only records beyond the marker, up to the value specified by the <code>MaxRecords</code> parameter. You can retrieve the next set of response records by providing the returned marker value in the <code>Marker</code> parameter and retrying the request.',
        ),
      ),
    ]),
  ),
})

export type GetReservedNodeExchangeConfigurationOptionsInputMessageSchema = v.InferOutput<
  typeof GetReservedNodeExchangeConfigurationOptionsInputMessageSchema
>

export const GetReservedNodeExchangeOfferingsInputMessageSchema = v.pipe(
  v.object({
    ReservedNodeId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A string representing the node identifier for the DC1 Reserved Node to be exchanged.',
        ),
      ),
    ]),
    MaxRecords: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'An integer setting the maximum number of ReservedNodeOfferings to retrieve.',
          ),
        ),
      ]),
    ),
    Marker: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates the starting point for the next set of ReservedNodeOfferings.',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type GetReservedNodeExchangeOfferingsInputMessageSchema = v.InferOutput<
  typeof GetReservedNodeExchangeOfferingsInputMessageSchema
>

export const ModifyAquaInputMessageSchema = v.object({
  ClusterIdentifier: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The identifier of the cluster to be modified.')),
  ]),
  AquaConfigurationStatus: v.optional(
    v.intersect([
      AquaConfigurationStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'This parameter is retired. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator).',
        ),
      ),
    ]),
  ),
})

export type ModifyAquaInputMessageSchema = v.InferOutput<typeof ModifyAquaInputMessageSchema>

export const ModifyAuthenticationProfileMessageSchema = v.object({
  AuthenticationProfileName: v.intersect([
    AuthenticationProfileNameStringSchema,
    v.pipe(v.any(), v.description('The name of the authentication profile to replace.')),
  ]),
  AuthenticationProfileContent: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The new content of the authentication profile in JSON format. The maximum length of the JSON string is determined by a quota for your account.',
      ),
    ),
  ]),
})

export type ModifyAuthenticationProfileMessageSchema = v.InferOutput<
  typeof ModifyAuthenticationProfileMessageSchema
>

export const ModifyClusterDbRevisionMessageSchema = v.object({
  ClusterIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The unique identifier of a cluster whose database revision you want to modify. </p> <p>Example: <code>examplecluster</code> </p>',
      ),
    ),
  ]),
  RevisionTarget: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier of the database revision. You can retrieve this value from the response to the <a>DescribeClusterDbRevisions</a> request.',
      ),
    ),
  ]),
})

export type ModifyClusterDbRevisionMessageSchema = v.InferOutput<
  typeof ModifyClusterDbRevisionMessageSchema
>

export const ModifyClusterIamRolesMessageSchema = v.pipe(
  v.object({
    ClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of the cluster for which you want to associate or disassociate IAM roles.',
        ),
      ),
    ]),
    AddIamRoles: v.optional(
      v.intersect([
        IamRoleArnListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Zero or more IAM roles to associate with the cluster. The roles must be in their Amazon Resource Name (ARN) format. ',
          ),
        ),
      ]),
    ),
    RemoveIamRoles: v.optional(
      v.intersect([
        IamRoleArnListSchema,
        v.pipe(
          v.any(),
          v.description('Zero or more IAM roles in ARN format to disassociate from the cluster. '),
        ),
      ]),
    ),
    DefaultIamRoleArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) for the IAM role that was set as default for the cluster when the cluster was last modified.',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type ModifyClusterIamRolesMessageSchema = v.InferOutput<
  typeof ModifyClusterIamRolesMessageSchema
>

export const ModifyClusterMaintenanceMessageSchema = v.object({
  ClusterIdentifier: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('A unique identifier for the cluster.')),
  ]),
  DeferMaintenance: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description('A boolean indicating whether to enable the deferred maintenance window. '),
      ),
    ]),
  ),
  DeferMaintenanceIdentifier: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('A unique identifier for the deferred maintenance window.')),
    ]),
  ),
  DeferMaintenanceStartTime: v.optional(
    v.intersect([
      TStampSchema,
      v.pipe(
        v.any(),
        v.description('A timestamp indicating the start time for the deferred maintenance window.'),
      ),
    ]),
  ),
  DeferMaintenanceEndTime: v.optional(
    v.intersect([
      TStampSchema,
      v.pipe(
        v.any(),
        v.description(
          "A timestamp indicating end time for the deferred maintenance window. If you specify an end time, you can't specify a duration.",
        ),
      ),
    ]),
  ),
  DeferMaintenanceDuration: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          "An integer indicating the duration of the maintenance window in days. If you specify a duration, you can't specify an end time. The duration must be 45 days or less.",
        ),
      ),
    ]),
  ),
})

export type ModifyClusterMaintenanceMessageSchema = v.InferOutput<
  typeof ModifyClusterMaintenanceMessageSchema
>

export const ModifyClusterMessageSchema = v.pipe(
  v.object({
    ClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unique identifier of the cluster to be modified.</p> <p>Example: <code>examplecluster</code> </p>',
        ),
      ),
    ]),
    ClusterType: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The new cluster type.</p> <p>When you submit your cluster resize request, your existing cluster goes into a read-only mode. After Amazon Redshift provisions a new cluster based on your resize requirements, there will be outage for a period while the old cluster is deleted and your connection is switched to the new cluster. You can use <a>DescribeResize</a> to track the progress of the resize request. </p> <p>Valid Values: <code> multi-node | single-node </code> </p>',
          ),
        ),
      ]),
    ),
    NodeType: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The new node type of the cluster. If you specify a new node type, you must also specify the number of nodes parameter.</p> <p> For more information about resizing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/rs-resize-tutorial.html">Resizing Clusters in Amazon Redshift</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p> <p>Valid Values: <code>ds2.xlarge</code> | <code>ds2.8xlarge</code> | <code>dc1.large</code> | <code>dc1.8xlarge</code> | <code>dc2.large</code> | <code>dc2.8xlarge</code> | <code>ra3.xlplus</code> | <code>ra3.4xlarge</code> | <code>ra3.16xlarge</code> </p>',
          ),
        ),
      ]),
    ),
    NumberOfNodes: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The new number of nodes of the cluster. If you specify a new number of nodes, you must also specify the node type parameter.</p> <p> For more information about resizing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/rs-resize-tutorial.html">Resizing Clusters in Amazon Redshift</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p> <p>Valid Values: Integer greater than <code>0</code>.</p>',
          ),
        ),
      ]),
    ),
    ClusterSecurityGroups: v.optional(
      v.intersect([
        ClusterSecurityGroupNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of cluster security groups to be authorized on this cluster. This change is asynchronously applied as soon as possible.</p> <p>Security groups currently associated with the cluster, and not in the list of groups to apply, will be revoked from the cluster.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 alphanumeric characters or hyphens</p> </li> <li> <p>First character must be a letter</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    VpcSecurityGroupIds: v.optional(
      v.intersect([
        VpcSecurityGroupIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of virtual private cloud (VPC) security groups to be associated with the cluster. This change is asynchronously applied as soon as possible.',
          ),
        ),
      ]),
    ),
    MasterUserPassword: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The new password for the cluster admin user. This change is asynchronously applied as soon as possible. Between the time of the request and the completion of the request, the <code>MasterUserPassword</code> element exists in the <code>PendingModifiedValues</code> element of the operation response. </p> <note> <p>Operations never return the password, so this operation provides a way to regain access to the admin user for a cluster if the password is lost.</p> </note> <p>Default: Uses existing setting.</p> <p>Constraints:</p> <ul> <li> <p>Must be between 8 and 64 characters in length.</p> </li> <li> <p>Must contain at least one uppercase letter.</p> </li> <li> <p>Must contain at least one lowercase letter.</p> </li> <li> <p>Must contain one number.</p> </li> <li> <p>Can be any printable ASCII character (ASCII code 33-126) except <code>\'</code> (single quote), <code>"</code> (double quote), <code>\\</code>, <code>/</code>, or <code>@</code>.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    ClusterParameterGroupName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the cluster parameter group to apply to this cluster. This change is applied only after the cluster is rebooted. To reboot a cluster use <a>RebootCluster</a>. </p> <p>Default: Uses existing setting.</p> <p>Constraints: The cluster parameter group must be in the same parameter group family that matches the cluster version.</p>',
          ),
        ),
      ]),
    ),
    AutomatedSnapshotRetentionPeriod: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The number of days that automated snapshots are retained. If the value is 0, automated snapshots are disabled. Even if automated snapshots are disabled, you can still create manual snapshots when you want with <a>CreateClusterSnapshot</a>. </p> <p>If you decrease the automated snapshot retention period from its current value, existing automated snapshots that fall outside of the new retention period will be immediately deleted.</p> <p>You can't disable automated snapshots for RA3 node types. Set the automated retention period from 1-35 days.</p> <p>Default: Uses existing setting.</p> <p>Constraints: Must be a value from 0 to 35.</p>",
          ),
        ),
      ]),
    ),
    ManualSnapshotRetentionPeriod: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The default for number of days that a newly created manual snapshot is retained. If the value is -1, the manual snapshot is retained indefinitely. This value doesn't retroactively change the retention periods of existing manual snapshots.</p> <p>The value must be either -1 or an integer between 1 and 3,653.</p> <p>The default value is -1.</p>",
          ),
        ),
      ]),
    ),
    PreferredMaintenanceWindow: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The weekly time range (in UTC) during which system maintenance can occur, if necessary. If system maintenance is necessary during the window, it may result in an outage.</p> <p>This maintenance window change is made immediately. If the new maintenance window indicates the current time, there must be at least 120 minutes between the current time and end of the window in order to ensure that pending changes are applied.</p> <p>Default: Uses existing setting.</p> <p>Format: ddd:hh24:mi-ddd:hh24:mi, for example <code>wed:07:30-wed:08:00</code>.</p> <p>Valid Days: Mon | Tue | Wed | Thu | Fri | Sat | Sun</p> <p>Constraints: Must be at least 30 minutes.</p>',
          ),
        ),
      ]),
    ),
    ClusterVersion: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The new version number of the Amazon Redshift engine to upgrade to.</p> <p>For major version upgrades, if a non-default cluster parameter group is currently in use, a new cluster parameter group in the cluster parameter group family for the new version must be specified. The new cluster parameter group can be the default for that cluster parameter group family. For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p> <p>Example: <code>1.0</code> </p>',
          ),
        ),
      ]),
    ),
    AllowVersionUpgrade: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If <code>true</code>, major version upgrades will be applied automatically to the cluster during the maintenance window. </p> <p>Default: <code>false</code> </p>',
          ),
        ),
      ]),
    ),
    HsmClientCertificateIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the name of the HSM client certificate the Amazon Redshift cluster uses to retrieve the data encryption keys stored in an HSM.',
          ),
        ),
      ]),
    ),
    HsmConfigurationIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the name of the HSM configuration that contains the information the Amazon Redshift cluster can use to retrieve and store keys in an HSM.',
          ),
        ),
      ]),
    ),
    NewClusterIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The new identifier for the cluster.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 alphanumeric characters or hyphens.</p> </li> <li> <p>Alphabetic characters must be lowercase.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> <li> <p>Must be unique for all clusters within an Amazon Web Services account.</p> </li> </ul> <p>Example: <code>examplecluster</code> </p>',
          ),
        ),
      ]),
    ),
    PubliclyAccessible: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>true</code>, the cluster can be accessed from a public network. Only clusters in VPCs can be set to be publicly available.',
          ),
        ),
      ]),
    ),
    ElasticIp: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Elastic IP (EIP) address for the cluster.</p> <p>Constraints: The cluster must be provisioned in EC2-VPC and publicly-accessible through an Internet gateway. For more information about provisioning clusters in EC2-VPC, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html#cluster-platforms">Supported Platforms to Launch Your Cluster</a> in the Amazon Redshift Cluster Management Guide.</p>',
          ),
        ),
      ]),
    ),
    EnhancedVpcRouting: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An option that specifies whether to create the cluster with enhanced VPC routing enabled. To create a cluster that uses enhanced VPC routing, the cluster must be in a VPC. For more information, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/enhanced-vpc-routing.html">Enhanced VPC Routing</a> in the Amazon Redshift Cluster Management Guide.</p> <p>If this option is <code>true</code>, enhanced VPC routing is enabled. </p> <p>Default: false</p>',
          ),
        ),
      ]),
    ),
    MaintenanceTrackName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name for the maintenance track that you want to assign for the cluster. This name change is asynchronous. The new track name stays in the <code>PendingModifiedValues</code> for the cluster until the next maintenance window. When the maintenance track changes, the cluster is switched to the latest cluster release available for the maintenance track. At this point, the maintenance track name is applied.',
          ),
        ),
      ]),
    ),
    Encrypted: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Indicates whether the cluster is encrypted. If the value is encrypted (true) and you provide a value for the <code>KmsKeyId</code> parameter, we encrypt the cluster with the provided <code>KmsKeyId</code>. If you don't provide a <code>KmsKeyId</code>, we encrypt with the default key. </p> <p>If the value is not encrypted (false), then the cluster is decrypted. </p>",
          ),
        ),
      ]),
    ),
    KmsKeyId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Key Management Service (KMS) key ID of the encryption key that you want to use to encrypt data in the cluster.',
          ),
        ),
      ]),
    ),
    AvailabilityZoneRelocation: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The option to enable relocation for an Amazon Redshift cluster between Availability Zones after the cluster modification is complete.',
          ),
        ),
      ]),
    ),
    AvailabilityZone: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The option to initiate relocation for an Amazon Redshift cluster to the target Availability Zone.',
          ),
        ),
      ]),
    ),
    Port: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description('The option to change the port of an Amazon Redshift cluster.'),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type ModifyClusterMessageSchema = v.InferOutput<typeof ModifyClusterMessageSchema>

export const ModifyClusterParameterGroupMessageSchema = v.pipe(
  v.object({
    ParameterGroupName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the parameter group to be modified.')),
    ]),
    Parameters: v.intersect([
      ParametersListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An array of parameters to be modified. A maximum of 20 parameters can be modified in a single request.</p> <p>For each parameter to be modified, you must supply at least the parameter name and parameter value; other name-value pairs of the parameter are optional.</p> <p>For the workload management (WLM) configuration, you must supply all the name-value pairs in the wlm_json_configuration parameter.</p>',
        ),
      ),
    ]),
  }),
  v.description('Describes a modify cluster parameter group operation. '),
)

export type ModifyClusterParameterGroupMessageSchema = v.InferOutput<
  typeof ModifyClusterParameterGroupMessageSchema
>

export const ModifyClusterSnapshotMessageSchema = v.object({
  SnapshotIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description('The identifier of the snapshot whose setting you want to modify.'),
    ),
  ]),
  ManualSnapshotRetentionPeriod: v.optional(
    v.intersect([
      IntegerOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The number of days that a manual snapshot is retained. If the value is -1, the manual snapshot is retained indefinitely.</p> <p>If the manual snapshot falls outside of the new retention period, you can specify the force option to immediately delete the snapshot.</p> <p>The value must be either -1 or an integer between 1 and 3,653.</p>',
        ),
      ),
    ]),
  ),
  Force: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'A Boolean option to override an exception if the retention period has already passed.',
        ),
      ),
    ]),
  ),
})

export type ModifyClusterSnapshotMessageSchema = v.InferOutput<
  typeof ModifyClusterSnapshotMessageSchema
>

export const ModifyClusterSnapshotScheduleMessageSchema = v.object({
  ClusterIdentifier: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the cluster whose snapshot schedule you want to modify. ',
      ),
    ),
  ]),
  ScheduleIdentifier: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique alphanumeric identifier for the schedule that you want to associate with the cluster.',
        ),
      ),
    ]),
  ),
  DisassociateSchedule: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'A boolean to indicate whether to remove the assoiciation between the cluster and the schedule.',
        ),
      ),
    ]),
  ),
})

export type ModifyClusterSnapshotScheduleMessageSchema = v.InferOutput<
  typeof ModifyClusterSnapshotScheduleMessageSchema
>

export const ModifyClusterSubnetGroupMessageSchema = v.pipe(
  v.object({
    ClusterSubnetGroupName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the subnet group to be modified.')),
    ]),
    Description: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A text description of the subnet group to be modified.')),
      ]),
    ),
    SubnetIds: v.intersect([
      SubnetIdentifierListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of VPC subnet IDs. A maximum of 20 subnets can be modified in a single request.',
        ),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type ModifyClusterSubnetGroupMessageSchema = v.InferOutput<
  typeof ModifyClusterSubnetGroupMessageSchema
>

export const ModifyEndpointAccessMessageSchema = v.object({
  EndpointName: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The endpoint to be modified.')),
  ]),
  VpcSecurityGroupIds: v.optional(
    v.intersect([
      VpcSecurityGroupIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The complete list of VPC security groups associated with the endpoint after the endpoint is modified.',
        ),
      ),
    ]),
  ),
})

export type ModifyEndpointAccessMessageSchema = v.InferOutput<
  typeof ModifyEndpointAccessMessageSchema
>

export const ModifyEventSubscriptionMessageSchema = v.pipe(
  v.object({
    SubscriptionName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the modified Amazon Redshift event notification subscription.'),
      ),
    ]),
    SnsTopicArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the SNS topic to be used by the event notification subscription.',
          ),
        ),
      ]),
    ),
    SourceType: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of source that will be generating the events. For example, if you want to be notified of events generated by a cluster, you would set this parameter to cluster. If this value is not specified, events are returned for all Amazon Redshift objects in your Amazon Web Services account. You must specify a source type in order to specify source IDs.</p> <p>Valid values: cluster, cluster-parameter-group, cluster-security-group, cluster-snapshot, and scheduled-action.</p>',
          ),
        ),
      ]),
    ),
    SourceIds: v.optional(
      v.intersect([
        SourceIdsListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of one or more identifiers of Amazon Redshift source objects. All of the objects must be of the same type as was specified in the source type parameter. The event subscription will return only events generated by the specified objects. If not specified, then events are returned for all objects within the source type specified.</p> <p>Example: my-cluster-1, my-cluster-2</p> <p>Example: my-snapshot-20131010</p>',
          ),
        ),
      ]),
    ),
    EventCategories: v.optional(
      v.intersect([
        EventCategoriesListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the Amazon Redshift event categories to be published by the event notification subscription.</p> <p>Values: configuration, management, monitoring, security, pending</p>',
          ),
        ),
      ]),
    ),
    Severity: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the Amazon Redshift event severity to be published by the event notification subscription.</p> <p>Values: ERROR, INFO</p>',
          ),
        ),
      ]),
    ),
    Enabled: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean value indicating if the subscription is enabled. <code>true</code> indicates the subscription is enabled ',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type ModifyEventSubscriptionMessageSchema = v.InferOutput<
  typeof ModifyEventSubscriptionMessageSchema
>

export const ModifyScheduledActionMessageSchema = v.object({
  ScheduledActionName: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The name of the scheduled action to modify. ')),
  ]),
  TargetAction: v.optional(
    v.intersect([
      ScheduledActionTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A modified JSON format of the scheduled action. For more information about this parameter, see <a>ScheduledAction</a>. ',
        ),
      ),
    ]),
  ),
  Schedule: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A modified schedule in either <code>at( )</code> or <code>cron( )</code> format. For more information about this parameter, see <a>ScheduledAction</a>.',
        ),
      ),
    ]),
  ),
  IamRole: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A different IAM role to assume to run the target action. For more information about this parameter, see <a>ScheduledAction</a>.',
        ),
      ),
    ]),
  ),
  ScheduledActionDescription: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('A modified description of the scheduled action. ')),
    ]),
  ),
  StartTime: v.optional(
    v.intersect([
      TStampSchema,
      v.pipe(
        v.any(),
        v.description(
          'A modified start time of the scheduled action. For more information about this parameter, see <a>ScheduledAction</a>. ',
        ),
      ),
    ]),
  ),
  EndTime: v.optional(
    v.intersect([
      TStampSchema,
      v.pipe(
        v.any(),
        v.description(
          'A modified end time of the scheduled action. For more information about this parameter, see <a>ScheduledAction</a>. ',
        ),
      ),
    ]),
  ),
  Enable: v.optional(
    v.intersect([
      BooleanOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'A modified enable flag of the scheduled action. If true, the scheduled action is active. If false, the scheduled action is disabled. ',
        ),
      ),
    ]),
  ),
})

export type ModifyScheduledActionMessageSchema = v.InferOutput<
  typeof ModifyScheduledActionMessageSchema
>

export const ModifySnapshotCopyRetentionPeriodMessageSchema = v.pipe(
  v.object({
    ClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unique identifier of the cluster for which you want to change the retention period for either automated or manual snapshots that are copied to a destination Amazon Web Services Region.</p> <p>Constraints: Must be the valid name of an existing cluster that has cross-region snapshot copy enabled.</p>',
        ),
      ),
    ]),
    RetentionPeriod: v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The number of days to retain automated snapshots in the destination Amazon Web Services Region after they are copied from the source Amazon Web Services Region.</p> <p>By default, this only changes the retention period of copied automated snapshots. </p> <p>If you decrease the retention period for automated snapshots that are copied to a destination Amazon Web Services Region, Amazon Redshift deletes any existing automated snapshots that were copied to the destination Amazon Web Services Region and that fall outside of the new retention period.</p> <p>Constraints: Must be at least 1 and no more than 35 for automated snapshots. </p> <p>If you specify the <code>manual</code> option, only newly copied manual snapshots will have the new retention period. </p> <p>If you specify the value of -1 newly copied manual snapshots are retained indefinitely.</p> <p>Constraints: The number of days must be either -1 or an integer between 1 and 3,653 for manual snapshots.</p>',
        ),
      ),
    ]),
    Manual: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether to apply the snapshot retention period to newly copied manual snapshots instead of automated snapshots.',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type ModifySnapshotCopyRetentionPeriodMessageSchema = v.InferOutput<
  typeof ModifySnapshotCopyRetentionPeriodMessageSchema
>

export const ModifySnapshotScheduleMessageSchema = v.object({
  ScheduleIdentifier: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('A unique alphanumeric identifier of the schedule to modify.')),
  ]),
  ScheduleDefinitions: v.intersect([
    ScheduleDefinitionListSchema,
    v.pipe(
      v.any(),
      v.description(
        'An updated list of schedule definitions. A schedule definition is made up of schedule expressions, for example, "cron(30 12 *)" or "rate(12 hours)".',
      ),
    ),
  ]),
})

export type ModifySnapshotScheduleMessageSchema = v.InferOutput<
  typeof ModifySnapshotScheduleMessageSchema
>

export const ModifyUsageLimitMessageSchema = v.object({
  UsageLimitId: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The identifier of the usage limit to modify.')),
  ]),
  Amount: v.optional(
    v.intersect([
      LongOptionalSchema,
      v.pipe(
        v.any(),
        v.description(
          'The new limit amount. For more information about this parameter, see <a>UsageLimit</a>. ',
        ),
      ),
    ]),
  ),
  BreachAction: v.optional(
    v.intersect([
      UsageLimitBreachActionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The new action that Amazon Redshift takes when the limit is reached. For more information about this parameter, see <a>UsageLimit</a>. ',
        ),
      ),
    ]),
  ),
})

export type ModifyUsageLimitMessageSchema = v.InferOutput<typeof ModifyUsageLimitMessageSchema>

export const PartnerIntegrationInputMessageSchema = v.object({
  AccountId: v.intersect([
    PartnerIntegrationAccountIdSchema,
    v.pipe(v.any(), v.description('The Amazon Web Services account ID that owns the cluster.')),
  ]),
  ClusterIdentifier: v.intersect([
    PartnerIntegrationClusterIdentifierSchema,
    v.pipe(
      v.any(),
      v.description('The cluster identifier of the cluster that receives data from the partner.'),
    ),
  ]),
  DatabaseName: v.intersect([
    PartnerIntegrationDatabaseNameSchema,
    v.pipe(v.any(), v.description('The name of the database that receives data from the partner.')),
  ]),
  PartnerName: v.intersect([
    PartnerIntegrationPartnerNameSchema,
    v.pipe(v.any(), v.description('The name of the partner that is authorized to send data.')),
  ]),
})

export type PartnerIntegrationInputMessageSchema = v.InferOutput<
  typeof PartnerIntegrationInputMessageSchema
>

export const PurchaseReservedNodeOfferingMessageSchema = v.pipe(
  v.object({
    ReservedNodeOfferingId: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The unique identifier of the reserved node offering you want to purchase.'),
      ),
    ]),
    NodeCount: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of reserved nodes that you want to purchase.</p> <p>Default: <code>1</code> </p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type PurchaseReservedNodeOfferingMessageSchema = v.InferOutput<
  typeof PurchaseReservedNodeOfferingMessageSchema
>

export const RebootClusterMessageSchema = v.pipe(
  v.object({
    ClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The cluster identifier.')),
    ]),
  }),
  v.description('<p/>'),
)

export type RebootClusterMessageSchema = v.InferOutput<typeof RebootClusterMessageSchema>

export const RejectDataShareMessageSchema = v.object({
  DataShareArn: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the datashare to reject.')),
  ]),
})

export type RejectDataShareMessageSchema = v.InferOutput<typeof RejectDataShareMessageSchema>

export const ResetClusterParameterGroupMessageSchema = v.pipe(
  v.object({
    ParameterGroupName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the cluster parameter group to be reset.')),
    ]),
    ResetAllParameters: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If <code>true</code>, all parameters in the specified parameter group will be reset to their default values. </p> <p>Default: <code>true</code> </p>',
          ),
        ),
      ]),
    ),
    Parameters: v.optional(
      v.intersect([
        ParametersListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of names of parameters to be reset. If <i>ResetAllParameters</i> option is not used, then at least one parameter name must be supplied. </p> <p>Constraints: A maximum of 20 parameters can be reset in a single request.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type ResetClusterParameterGroupMessageSchema = v.InferOutput<
  typeof ResetClusterParameterGroupMessageSchema
>

export const RestoreFromClusterSnapshotMessageSchema = v.pipe(
  v.object({
    ClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The identifier of the cluster that will be created from restoring the snapshot.</p> <p>Constraints:</p> <ul> <li> <p>Must contain from 1 to 63 alphanumeric characters or hyphens.</p> </li> <li> <p>Alphabetic characters must be lowercase.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> <li> <p>Must be unique for all clusters within an Amazon Web Services account.</p> </li> </ul>',
        ),
      ),
    ]),
    SnapshotIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The name of the snapshot from which to create the new cluster. This parameter isn't case sensitive. You must specify this parameter or <code>snapshotArn</code>, but not both.</p> <p>Example: <code>my-snapshot-id</code> </p>",
          ),
        ),
      ]),
    ),
    SnapshotArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the snapshot associated with the message to restore from a cluster. You must specify this parameter or <code>snapshotIdentifier</code>, but not both.',
          ),
        ),
      ]),
    ),
    SnapshotClusterIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the cluster the source snapshot was created from. This parameter is required if your IAM user or role has a policy containing a snapshot resource element that specifies anything other than * for the cluster name.',
          ),
        ),
      ]),
    ),
    Port: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The port number on which the cluster accepts connections.</p> <p>Default: The same port as the original cluster.</p> <p>Constraints: Must be between <code>1115</code> and <code>65535</code>.</p>',
          ),
        ),
      ]),
    ),
    AvailabilityZone: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon EC2 Availability Zone in which to restore the cluster.</p> <p>Default: A random, system-chosen Availability Zone.</p> <p>Example: <code>us-east-2a</code> </p>',
          ),
        ),
      ]),
    ),
    AllowVersionUpgrade: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If <code>true</code>, major version upgrades can be applied during the maintenance window to the Amazon Redshift engine that is running on the cluster. </p> <p>Default: <code>true</code> </p>',
          ),
        ),
      ]),
    ),
    ClusterSubnetGroupName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the subnet group where you want to cluster restored.</p> <p>A snapshot of cluster in VPC can be restored only in VPC. Therefore, you must provide subnet group name where you want the cluster restored.</p>',
          ),
        ),
      ]),
    ),
    PubliclyAccessible: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>true</code>, the cluster can be accessed from a public network. ',
          ),
        ),
      ]),
    ),
    OwnerAccount: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Web Services account used to create or copy the snapshot. Required if you are restoring a snapshot you do not own, optional if you own the snapshot.',
          ),
        ),
      ]),
    ),
    HsmClientCertificateIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the name of the HSM client certificate the Amazon Redshift cluster uses to retrieve the data encryption keys stored in an HSM.',
          ),
        ),
      ]),
    ),
    HsmConfigurationIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the name of the HSM configuration that contains the information the Amazon Redshift cluster can use to retrieve and store keys in an HSM.',
          ),
        ),
      ]),
    ),
    ElasticIp: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Elastic IP (EIP) address for the cluster. Don't specify the Elastic IP address for a publicly accessible cluster with availability zone relocation turned on.",
          ),
        ),
      ]),
    ),
    ClusterParameterGroupName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the parameter group to be associated with this cluster.</p> <p>Default: The default Amazon Redshift cluster parameter group. For information about the default parameter group, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Working with Amazon Redshift Parameter Groups</a>.</p> <p>Constraints:</p> <ul> <li> <p>Must be 1 to 255 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    ClusterSecurityGroups: v.optional(
      v.intersect([
        ClusterSecurityGroupNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of security groups to be associated with this cluster.</p> <p>Default: The default cluster security group for Amazon Redshift.</p> <p>Cluster security groups only apply to clusters outside of VPCs.</p>',
          ),
        ),
      ]),
    ),
    VpcSecurityGroupIds: v.optional(
      v.intersect([
        VpcSecurityGroupIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of Virtual Private Cloud (VPC) security groups to be associated with the cluster.</p> <p>Default: The default VPC security group is associated with the cluster.</p> <p>VPC security groups only apply to clusters in VPCs.</p>',
          ),
        ),
      ]),
    ),
    PreferredMaintenanceWindow: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The weekly time range (in UTC) during which automated cluster maintenance can occur.</p> <p> Format: <code>ddd:hh24:mi-ddd:hh24:mi</code> </p> <p> Default: The value selected for the cluster from which the snapshot was taken. For more information about the time blocks for each region, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html#rs-maintenance-windows">Maintenance Windows</a> in Amazon Redshift Cluster Management Guide. </p> <p>Valid Days: Mon | Tue | Wed | Thu | Fri | Sat | Sun</p> <p>Constraints: Minimum 30-minute window.</p>',
          ),
        ),
      ]),
    ),
    AutomatedSnapshotRetentionPeriod: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The number of days that automated snapshots are retained. If the value is 0, automated snapshots are disabled. Even if automated snapshots are disabled, you can still create manual snapshots when you want with <a>CreateClusterSnapshot</a>. </p> <p>You can't disable automated snapshots for RA3 node types. Set the automated retention period from 1-35 days.</p> <p>Default: The value selected for the cluster from which the snapshot was taken.</p> <p>Constraints: Must be a value from 0 to 35.</p>",
          ),
        ),
      ]),
    ),
    ManualSnapshotRetentionPeriod: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The default number of days to retain a manual snapshot. If the value is -1, the snapshot is retained indefinitely. This setting doesn't change the retention period of existing snapshots.</p> <p>The value must be either -1 or an integer between 1 and 3,653.</p>",
          ),
        ),
      ]),
    ),
    KmsKeyId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Key Management Service (KMS) key ID of the encryption key that encrypts data in the cluster restored from a shared snapshot. You can also provide the key ID when you restore from an unencrypted snapshot to an encrypted cluster in the same account. Additionally, you can specify a new KMS key ID when you restore from an encrypted snapshot in the same account in order to change it. In that case, the restored cluster is encrypted with the new KMS key ID.',
          ),
        ),
      ]),
    ),
    NodeType: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The node type that the restored cluster will be provisioned with.</p> <p>Default: The node type of the cluster from which the snapshot was taken. You can modify this if you are using any DS node type. In that case, you can choose to restore into another DS node type of the same size. For example, you can restore ds1.8xlarge into ds2.8xlarge, or ds1.xlarge into ds2.xlarge. If you have a DC instance type, you must restore into that same instance type and size. In other words, you can only restore a dc1.large instance type into another dc1.large instance type or dc2.large instance type. You can\'t restore dc1.8xlarge to dc2.8xlarge. First restore to a dc1.8xlarge cluster, then resize to a dc2.8large cluster. For more information about node types, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html#rs-about-clusters-and-nodes"> About Clusters and Nodes</a> in the <i>Amazon Redshift Cluster Management Guide</i>. </p>',
          ),
        ),
      ]),
    ),
    EnhancedVpcRouting: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An option that specifies whether to create the cluster with enhanced VPC routing enabled. To create a cluster that uses enhanced VPC routing, the cluster must be in a VPC. For more information, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/enhanced-vpc-routing.html">Enhanced VPC Routing</a> in the Amazon Redshift Cluster Management Guide.</p> <p>If this option is <code>true</code>, enhanced VPC routing is enabled. </p> <p>Default: false</p>',
          ),
        ),
      ]),
    ),
    AdditionalInfo: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('Reserved.'))]),
    ),
    IamRoles: v.optional(
      v.intersect([
        IamRoleArnListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of Identity and Access Management (IAM) roles that can be used by the cluster to access other Amazon Web Services services. You must supply the IAM roles in their Amazon Resource Name (ARN) format. </p> <p>The maximum number of IAM roles that you can associate is subject to a quota. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/amazon-redshift-limits.html">Quotas and limits</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    MaintenanceTrackName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the maintenance track for the restored cluster. When you take a snapshot, the snapshot inherits the <code>MaintenanceTrack</code> value from the cluster. The snapshot might be on a different track than the cluster that was the source for the snapshot. For example, suppose that you take a snapshot of a cluster that is on the current track and then change the cluster to be on the trailing track. In this case, the snapshot and the source cluster are on different tracks.',
          ),
        ),
      ]),
    ),
    SnapshotScheduleIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A unique identifier for the snapshot schedule.')),
      ]),
    ),
    NumberOfNodes: v.optional(
      v.intersect([
        IntegerOptionalSchema,
        v.pipe(
          v.any(),
          v.description('The number of nodes specified when provisioning the restored cluster.'),
        ),
      ]),
    ),
    AvailabilityZoneRelocation: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The option to enable relocation for an Amazon Redshift cluster between Availability Zones after the cluster is restored.',
          ),
        ),
      ]),
    ),
    AquaConfigurationStatus: v.optional(
      v.intersect([
        AquaConfigurationStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'This parameter is retired. It does not set the AQUA configuration status. Amazon Redshift automatically determines whether to use AQUA (Advanced Query Accelerator).',
          ),
        ),
      ]),
    ),
    DefaultIamRoleArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) for the IAM role that was set as default for the cluster when the cluster was last modified while it was restored from a snapshot.',
          ),
        ),
      ]),
    ),
    ReservedNodeId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier of the target reserved node offering.')),
      ]),
    ),
    TargetReservedNodeOfferingId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier of the target reserved node offering.')),
      ]),
    ),
    Encrypted: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Enables support for restoring an unencrypted snapshot to a cluster encrypted with Key Management Service (KMS) and a customer managed key.',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type RestoreFromClusterSnapshotMessageSchema = v.InferOutput<
  typeof RestoreFromClusterSnapshotMessageSchema
>

export const RestoreTableFromClusterSnapshotMessageSchema = v.pipe(
  v.object({
    ClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The identifier of the Amazon Redshift cluster to restore the table to.'),
      ),
    ]),
    SnapshotIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the snapshot to restore the table from. This snapshot must have been created from the Amazon Redshift cluster specified by the <code>ClusterIdentifier</code> parameter.',
        ),
      ),
    ]),
    SourceDatabaseName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the source database that contains the table to restore from.'),
      ),
    ]),
    SourceSchemaName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the source schema that contains the table to restore from. If you do not specify a <code>SourceSchemaName</code> value, the default is <code>public</code>.',
          ),
        ),
      ]),
    ),
    SourceTableName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the source table to restore from.')),
    ]),
    TargetDatabaseName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the database to restore the table to.')),
      ]),
    ),
    TargetSchemaName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the schema to restore the table to.')),
      ]),
    ),
    NewTableName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the table to create as a result of the current request.'),
      ),
    ]),
    EnableCaseSensitiveIdentifier: v.optional(
      v.intersect([
        BooleanOptionalSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether name identifiers for database, schema, and table are case sensitive. If <code>true</code>, the names are case sensitive. If <code>false</code> (default), the names are not case sensitive.',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type RestoreTableFromClusterSnapshotMessageSchema = v.InferOutput<
  typeof RestoreTableFromClusterSnapshotMessageSchema
>

export const RevokeClusterSecurityGroupIngressMessageSchema = v.pipe(
  v.object({
    ClusterSecurityGroupName: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The name of the security Group from which to revoke the ingress rule.'),
      ),
    ]),
    CIDRIP: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IP range for which to revoke access. This range must be a valid Classless Inter-Domain Routing (CIDR) block of IP addresses. If <code>CIDRIP</code> is specified, <code>EC2SecurityGroupName</code> and <code>EC2SecurityGroupOwnerId</code> cannot be provided. ',
          ),
        ),
      ]),
    ),
    EC2SecurityGroupName: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the EC2 Security Group whose access is to be revoked. If <code>EC2SecurityGroupName</code> is specified, <code>EC2SecurityGroupOwnerId</code> must also be provided and <code>CIDRIP</code> cannot be provided. ',
          ),
        ),
      ]),
    ),
    EC2SecurityGroupOwnerId: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Web Services account number of the owner of the security group specified in the <code>EC2SecurityGroupName</code> parameter. The Amazon Web Services access key ID is not an acceptable value. If <code>EC2SecurityGroupOwnerId</code> is specified, <code>EC2SecurityGroupName</code> must also be provided. and <code>CIDRIP</code> cannot be provided. </p> <p>Example: <code>111122223333</code> </p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('<p/>'),
)

export type RevokeClusterSecurityGroupIngressMessageSchema = v.InferOutput<
  typeof RevokeClusterSecurityGroupIngressMessageSchema
>

export const RevokeEndpointAccessMessageSchema = v.partial(
  v.object({
    ClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The cluster to revoke access from.')),
    ]),
    Account: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Web Services account ID whose access is to be revoked.'),
      ),
    ]),
    VpcIds: v.intersect([
      VpcIdentifierListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The virtual private cloud (VPC) identifiers for which access is to be revoked.',
        ),
      ),
    ]),
    Force: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether to force the revoke action. If true, the Redshift-managed VPC endpoints associated with the endpoint authorization are also deleted.',
        ),
      ),
    ]),
  }),
)

export type RevokeEndpointAccessMessageSchema = v.InferOutput<
  typeof RevokeEndpointAccessMessageSchema
>

export const RevokeSnapshotAccessMessageSchema = v.pipe(
  v.object({
    SnapshotIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the snapshot that the account can no longer access.'),
        ),
      ]),
    ),
    SnapshotArn: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the snapshot associated with the message to revoke access.',
          ),
        ),
      ]),
    ),
    SnapshotClusterIdentifier: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the cluster the snapshot was created from. This parameter is required if your IAM user or role has a policy containing a snapshot resource element that specifies anything other than * for the cluster name.',
          ),
        ),
      ]),
    ),
    AccountWithRestoreAccess: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier of the Amazon Web Services account that can no longer restore the specified snapshot.',
        ),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type RevokeSnapshotAccessMessageSchema = v.InferOutput<
  typeof RevokeSnapshotAccessMessageSchema
>

export const RotateEncryptionKeyMessageSchema = v.pipe(
  v.object({
    ClusterIdentifier: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The unique identifier of the cluster that you want to rotate the encryption keys for.</p> <p>Constraints: Must be the name of valid cluster that has encryption enabled.</p>',
        ),
      ),
    ]),
  }),
  v.description('<p/>'),
)

export type RotateEncryptionKeyMessageSchema = v.InferOutput<
  typeof RotateEncryptionKeyMessageSchema
>

export const UpdatePartnerStatusInputMessageSchema = v.object({
  AccountId: v.intersect([
    PartnerIntegrationAccountIdSchema,
    v.pipe(v.any(), v.description('The Amazon Web Services account ID that owns the cluster.')),
  ]),
  ClusterIdentifier: v.intersect([
    PartnerIntegrationClusterIdentifierSchema,
    v.pipe(
      v.any(),
      v.description(
        'The cluster identifier of the cluster whose partner integration status is being updated.',
      ),
    ),
  ]),
  DatabaseName: v.intersect([
    PartnerIntegrationDatabaseNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the database whose partner integration status is being updated.'),
    ),
  ]),
  PartnerName: v.intersect([
    PartnerIntegrationPartnerNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the partner whose integration status is being updated.'),
    ),
  ]),
  Status: v.intersect([
    PartnerIntegrationStatusSchema,
    v.pipe(v.any(), v.description('The value of the updated status.')),
  ]),
  StatusMessage: v.optional(
    v.intersect([
      PartnerIntegrationStatusMessageSchema,
      v.pipe(v.any(), v.description('The status message provided by the partner.')),
    ]),
  ),
})

export type UpdatePartnerStatusInputMessageSchema = v.InferOutput<
  typeof UpdatePartnerStatusInputMessageSchema
>
